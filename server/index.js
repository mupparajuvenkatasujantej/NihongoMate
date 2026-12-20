import express from "express";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { db, getSecret } from "./db.js";
import {
  GOALS, INTERESTS, LEVELS, TEACHER_LANGUAGES, TEACHER_QUALIFICATIONS,
  isEmail, validateSignup,
} from "./validate.js";

const PORT = Number(process.env.PORT) || 4000;
const SECRET = getSecret();
const COOKIE = "nm_session";
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "600kb" }));
app.use(cookieParser());

// ---------- helpers ----------
const bad = (res, error, fields = {}, status = 400) => res.status(status).json({ error, fields });

// Never send the password hash or verification token to the browser.
function publicUser(u) {
  const { passwordHash, verificationToken, ...safe } = u;
  return safe;
}

function startSession(res, user) {
  const token = jwt.sign({ sub: user.id }, SECRET, { expiresIn: "7d" });
  res.cookie(COOKIE, token, {
    httpOnly: true, // JavaScript in the browser cannot read this cookie
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function requireAuth(req, res, next) {
  try {
    const payload = jwt.verify(req.cookies[COOKIE] || "", SECRET);
    const user = db.users.find((u) => u.id === payload.sub);
    if (!user) throw new Error("no user");
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: "Please log in." });
  }
}

// Very small login rate limiter: 5 wrong tries per 15 minutes for each address + email.
const fails = new Map();
const WINDOW = 15 * 60 * 1000;
const limited = (k) => { const e = fails.get(k); return !!e && e.count >= 5 && Date.now() - e.first < WINDOW; };
const noteFail = (k) => {
  const e = fails.get(k);
  if (!e || Date.now() - e.first >= WINDOW) fails.set(k, { count: 1, first: Date.now() });
  else e.count += 1;
};

const touch = (u) => { u.progress.lastActivity = new Date().toISOString(); };

// ---------- auth ----------
app.get("/api/auth/check-email", (req, res) => {
  const email = String(req.query.email ?? "").trim().toLowerCase();
  if (!isEmail(email)) return bad(res, "Enter a valid email address.");
  res.json({ available: !db.users.some((u) => u.email === email) });
});

app.post("/api/auth/signup", async (req, res) => {
  const b = req.body || {};
  const errors = validateSignup(b);
  const email = String(b.email ?? "").trim().toLowerCase();
  if (!errors.email && db.users.some((u) => u.email === email)) errors.email = "An account with this email already exists.";
  if (Object.keys(errors).length) return bad(res, "Please fix the highlighted fields.", errors);

  const user = {
    id: crypto.randomUUID(),
    role: "learner", // always set by the server - the browser cannot choose a role
    fullName: String(b.fullName).trim(),
    dateOfBirth: b.dateOfBirth,
    profilePicture: b.profilePicture || null,
    country: String(b.country).trim(),
    callingCode: b.callingCode,
    phone: b.phone,
    email,
    passwordHash: await bcrypt.hash(b.password, 12),
    displayLanguage: b.displayLanguage,
    accountStatus: "pending_verification",
    emailVerified: false,
    verificationToken: crypto.randomBytes(24).toString("hex"),
    createdAt: new Date().toISOString(),
    learning: {
      currentLevel: null, goals: [], interests: [],
      placementStatus: "not_taken", placementResult: null,
      recommendedLevel: null, onboardingComplete: false,
    },
    progress: { completedLessons: {}, lastActivity: null },
    teacherApplication: null,
  };
  db.users.push(user);
  db.save();
  // No email service is connected yet, so the verification link is printed here.
  console.log(`[verify] ${email}: http://localhost:${PORT}/api/auth/verify?token=${user.verificationToken}`);
  startSession(res, user);
  res.status(201).json({ user: publicUser(user) });
});

app.post("/api/auth/login", async (req, res) => {
  const email = String(req.body?.email ?? "").trim().toLowerCase();
  const password = String(req.body?.password ?? "");
  const key = `${req.ip}|${email}`;
  if (limited(key)) return bad(res, "Too many attempts. Please wait 15 minutes and try again.", {}, 429);

  const user = db.users.find((u) => u.email === email);
  const ok = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);
  if (!user || !ok) {
    noteFail(key);
    return bad(res, "Incorrect email or password.", {}, 401);
  }
  fails.delete(key);
  startSession(res, user);
  res.json({ user: publicUser(user) });
});

app.post("/api/auth/logout", (_req, res) => {
  res.clearCookie(COOKIE);
  res.json({ ok: true });
});

app.get("/api/auth/verify", (req, res) => {
  const user = db.users.find((u) => u.verificationToken && u.verificationToken === req.query.token);
  if (!user) return res.status(400).send("This verification link is not valid.");
  user.emailVerified = true;
  user.accountStatus = "active";
  user.verificationToken = null;
  db.save();
  res.send("Email verified. You can close this tab and return to NihongoMate.");
});

// ---------- current user ----------
app.get("/api/me", requireAuth, (req, res) => res.json({ user: publicUser(req.user) }));

app.patch("/api/me/learning", requireAuth, (req, res) => {
  const b = req.body || {};
  const l = req.user.learning;
  const list = (v, allowed) => Array.isArray(v) && v.every((x) => allowed.includes(x));

  if ("currentLevel" in b) {
    if (!LEVELS.includes(b.currentLevel)) return bad(res, "Invalid level.");
    l.currentLevel = b.currentLevel;
  }
  if ("goals" in b) {
    if (!list(b.goals, GOALS)) return bad(res, "Invalid learning goals.");
    l.goals = [...new Set(b.goals)];
  }
  if ("interests" in b) {
    if (!list(b.interests, INTERESTS)) return bad(res, "Invalid learning interests.");
    l.interests = [...new Set(b.interests)];
  }
  if ("placementStatus" in b) {
    if (!["not_taken", "skipped", "completed"].includes(b.placementStatus)) return bad(res, "Invalid placement status.");
    l.placementStatus = b.placementStatus;
  }
  if ("recommendedLevel" in b) {
    if (!LEVELS.includes(b.recommendedLevel)) return bad(res, "Invalid level.");
    l.recommendedLevel = b.recommendedLevel;
  }
  if ("placementResult" in b) {
    const r = b.placementResult || {};
    const valid = Number.isInteger(r.score) && Number.isInteger(r.total) && r.total > 0 &&
      r.score >= 0 && r.score <= r.total && LEVELS.includes(r.recommended);
    if (!valid) return bad(res, "Invalid placement result.");
    l.placementResult = { score: r.score, total: r.total, recommended: r.recommended, takenAt: new Date().toISOString() };
  }
  if ("onboardingComplete" in b) {
    if (b.onboardingComplete === true && !l.currentLevel) return bad(res, "Choose your Japanese level first.");
    l.onboardingComplete = b.onboardingComplete === true;
  }
  touch(req.user);
  db.save();
  res.json({ user: publicUser(req.user) });
});

app.patch("/api/me/settings", requireAuth, (req, res) => {
  if (!["en", "ja"].includes(req.body?.displayLanguage)) return bad(res, "Choose English or Japanese.");
  req.user.displayLanguage = req.body.displayLanguage;
  db.save();
  res.json({ user: publicUser(req.user) });
});

app.post("/api/me/lessons/:id", requireAuth, (req, res) => {
  const id = String(req.params.id);
  if (!/^[a-z0-9-]{1,60}$/.test(id)) return bad(res, "Invalid lesson.");
  const done = req.user.progress.completedLessons;
  if (req.body?.completed === false) delete done[id];
  else done[id] = new Date().toISOString();
  touch(req.user);
  db.save();
  res.json({ user: publicUser(req.user) });
});

// ---------- teacher application ----------
app.post("/api/teacher/application", requireAuth, (req, res) => {
  const b = req.body || {};
  const current = req.user.teacherApplication;
  if (current && current.status !== "rejected") return bad(res, "You have already applied.", {}, 409);

  const e = {};
  if (!TEACHER_QUALIFICATIONS.includes(b.qualification)) e.qualification = "Teachers need JLPT N1 or N2.";
  const years = Number(b.experienceYears);
  if (!Number.isFinite(years) || years < 0 || years > 60) e.experienceYears = "Enter your years of experience.";
  const details = String(b.experienceDetails ?? "").trim();
  if (details.length < 20 || details.length > 1000) e.experienceDetails = "Describe your teaching experience (20-1000 characters).";
  const proof = String(b.proofReference ?? "").trim();
  if (proof.length < 5 || proof.length > 300) e.proofReference = "Enter your certificate number or a link to your proof.";
  if (!Array.isArray(b.languages) || b.languages.length === 0 || !b.languages.every((l) => TEACHER_LANGUAGES.includes(l)))
    e.languages = "Choose Japanese and/or English.";
  if (Object.keys(e).length) return bad(res, "Please fix the highlighted fields.", e);

  req.user.teacherApplication = {
    qualification: b.qualification, experienceYears: years, experienceDetails: details,
    proofReference: proof, languages: [...new Set(b.languages)],
    status: "pending", submittedAt: new Date().toISOString(),
  };
  db.save();
  res.status(201).json({ user: publicUser(req.user) });
});

app.use("/api", (_req, res) => res.status(404).json({ error: "Not found." }));

app.listen(PORT, () => console.log(`NihongoMate API running on http://localhost:${PORT}`));
