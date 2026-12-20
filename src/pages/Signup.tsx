import { useRef, useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api, ApiError } from "../utils/api";
import { findCountry } from "../data/countries";
import { isEmail, passwordChecks, passwordValid, phoneError, resizeImage } from "../utils/validation";
import CountrySelect from "../components/CountrySelect";
import PasswordField from "../components/PasswordField";

type Errors = Record<string, string>;

interface FormState {
  fullName: string; dateOfBirth: string; profilePicture: string | null;
  country: string; callingCode: string; phone: string; email: string;
  password: string; confirmPassword: string;
  displayLanguage: "" | "en" | "ja";
  acceptedTerms: boolean; acceptedPrivacy: boolean;
}

const INITIAL: FormState = {
  fullName: "", dateOfBirth: "", profilePicture: null,
  country: "", callingCode: "", phone: "", email: "",
  password: "", confirmPassword: "",
  displayLanguage: "", // nothing is selected by default
  acceptedTerms: false, acceptedPrivacy: false,
};

const STAGES = ["Personal", "Contact", "Security", "Language", "Finish"];
const today = new Date().toISOString().slice(0, 10);

export default function Signup({ intent }: { intent: "student" | "teacher" }) {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [stage, setStage] = useState(0);
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  if (user) return <Navigate to={user.learning.onboardingComplete ? "/dashboard" : "/onboarding"} replace />;

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: "" }));
  };

  function validate(s: number): Errors {
    const e: Errors = {};
    if (s === 0) {
      if (form.fullName.trim().length < 2) e.fullName = "Enter your full name.";
      if (!form.dateOfBirth) e.dateOfBirth = "Select your date of birth.";
      else if (form.dateOfBirth > today || form.dateOfBirth < "1900-01-01") e.dateOfBirth = "Enter a valid date of birth.";
    }
    if (s === 1) {
      if (!form.country) e.country = "Select your country from the list.";
      if (!form.phone.trim()) e.phone = "Enter your phone number.";
      else { const m = phoneError(form.country, form.phone); if (m) e.phone = m; }
      if (!isEmail(form.email.trim())) e.email = "Enter a valid email address.";
    }
    if (s === 2) {
      if (!passwordValid(form.password)) e.password = "Your password does not meet all the requirements yet.";
      if (!form.confirmPassword) e.confirmPassword = "Confirm your password.";
      else if (form.confirmPassword !== form.password) e.confirmPassword = "Passwords do not match.";
    }
    if (s === 3 && !form.displayLanguage) e.displayLanguage = "Choose a display language to continue.";
    if (s === 4) {
      if (!form.acceptedTerms) e.acceptedTerms = "You must accept the Terms and Conditions.";
      if (!form.acceptedPrivacy) e.acceptedPrivacy = "You must accept the Privacy Policy.";
    }
    return e;
  }

  async function next() {
    const e = validate(stage);
    setErrors(e);
    if (Object.keys(e).length) return;
    if (stage === 1) {
      // Ask the server whether this email is already taken.
      setBusy(true);
      try {
        const { available } = await api.checkEmail(form.email.trim().toLowerCase());
        if (!available) { setErrors({ email: "An account with this email already exists. Try logging in." }); return; }
      } catch (err) {
        setServerError(err instanceof ApiError ? err.message : "Could not check the email.");
        return;
      } finally { setBusy(false); }
    }
    setServerError("");
    setStage((s) => s + 1);
    window.scrollTo(0, 0);
  }

  async function submit(ev: FormEvent) {
    ev.preventDefault();
    if (stage < STAGES.length - 1) { void next(); return; }
    const e = validate(4);
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setServerError("");
    try {
      const { user: created } = await api.signup({
        ...form,
        email: form.email.trim().toLowerCase(),
        fullName: form.fullName.trim(),
        phone: form.phone.replace(/\D/g, ""),
        displayLanguage: form.displayLanguage as "en" | "ja",
      });
      setUser(created);
      navigate(intent === "teacher" ? "/teacher/apply" : "/onboarding", { replace: true });
    } catch (err) {
      if (err instanceof ApiError) {
        setServerError(err.message);
        setErrors(err.fields);
        // Jump back to the stage that contains the first server-reported problem.
        const order: [number, string[]][] = [[0, ["fullName", "dateOfBirth", "profilePicture"]], [1, ["country", "callingCode", "phone", "email"]], [2, ["password", "confirmPassword"]], [3, ["displayLanguage"]]];
        const hit = order.find(([, keys]) => keys.some((k) => err.fields[k]));
        if (hit) setStage(hit[0]);
      } else setServerError("Could not create your account.");
    } finally { setBusy(false); }
  }

  async function pickPhoto(file: File | undefined) {
    if (!file) return;
    try { set("profilePicture", await resizeImage(file)); }
    catch (err) { setErrors((e) => ({ ...e, profilePicture: err instanceof Error ? err.message : "Could not use that image." })); }
    if (fileRef.current) fileRef.current.value = "";
  }

  const checks = passwordChecks(form.password);
  const score = checks.filter((c) => c.ok).length;
  const err = (k: string) => (errors[k] ? <p className="error" role="alert">{errors[k]}</p> : null);
  const cls = (k: string) => `field${errors[k] ? " has-error" : ""}`;

  return (
    <div className="container page">
      <form className="card accent form-card" onSubmit={submit} noValidate>
        <h1 style={{ fontSize: "2rem" }}>{intent === "teacher" ? "Create your teacher account" : "Create your student account"}</h1>
        <p className="muted">{intent === "teacher" ? "Step one: your account. After this you will send your teacher application." : "It takes about two minutes."}</p>

        <ol className="stepper" aria-label="Sign-up progress">
          {STAGES.map((s, i) => (
            <li key={s} className={i < stage ? "done" : i === stage ? "current" : ""} aria-current={i === stage ? "step" : undefined}>{s}</li>
          ))}
        </ol>

        {serverError && <div className="alert error-box" role="alert">{serverError}</div>}

        {stage === 0 && (
          <section aria-labelledby="s1">
            <h2 id="s1">Personal information</h2>
            <div className={cls("fullName")}>
              <label htmlFor="fullName">Full name <span className="req">*</span></label>
              <input id="fullName" type="text" autoComplete="name" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} />
              {err("fullName")}
            </div>
            <div className={cls("dateOfBirth")}>
              <label htmlFor="dateOfBirth">Date of birth <span className="req">*</span></label>
              <input id="dateOfBirth" type="date" max={today} min="1900-01-01" autoComplete="bday" value={form.dateOfBirth} onChange={(e) => set("dateOfBirth", e.target.value)} />
              {err("dateOfBirth")}
            </div>
            <div className="field">
              <span className="label">Profile picture <span className="muted">(optional)</span></span>
              <div className="avatar-box">
                {form.profilePicture
                  ? <img className="avatar-preview" src={form.profilePicture} alt="Your profile preview" />
                  : <span className="avatar-preview" aria-hidden="true">{form.fullName.trim().charAt(0).toUpperCase() || "日"}</span>}
                <div className="btn-row">
                  <input ref={fileRef} id="photo" type="file" accept="image/*" className="sr-only" onChange={(e) => void pickPhoto(e.target.files?.[0])} />
                  <label htmlFor="photo" className="btn btn-ghost btn-sm">{form.profilePicture ? "Change photo" : "Upload photo"}</label>
                  {form.profilePicture && <button type="button" className="btn btn-ghost btn-sm" onClick={() => set("profilePicture", null)}>Remove</button>}
                  {!form.profilePicture && <button type="button" className="btn btn-ghost btn-sm" onClick={() => void next()}>Skip</button>}
                </div>
              </div>
              {err("profilePicture")}
            </div>
          </section>
        )}

        {stage === 1 && (
          <section aria-labelledby="s2">
            <h2 id="s2">Contact information</h2>
            <CountrySelect
              value={form.country} error={errors.country}
              onChange={(name) => { setForm((f) => ({ ...f, country: name, callingCode: findCountry(name)?.dial ?? "" })); setErrors((e) => ({ ...e, country: "", phone: "" })); }}
            />
            <div className={cls("phone")}>
              <label htmlFor="phone">Phone number <span className="req">*</span></label>
              <div className="code-phone">
                <input type="text" aria-label="Country calling code" value={form.callingCode} readOnly placeholder="+__" />
                <input id="phone" type="tel" autoComplete="tel-national" inputMode="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </div>
              <p className="hint">The calling code fills in when you choose a country.</p>
              {err("phone")}
            </div>
            <div className={cls("email")}>
              <label htmlFor="email">Email address <span className="req">*</span></label>
              <input id="email" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
              {err("email")}
            </div>
          </section>
        )}

        {stage === 2 && (
          <section aria-labelledby="s3">
            <h2 id="s3">Account security</h2>
            <PasswordField id="password" label="Password" value={form.password} onChange={(v) => set("password", v)} error={errors.password} autoComplete="new-password">
              <div className="strength" aria-hidden="true"><div style={{ width: `${(score / 5) * 100}%`, background: score === 5 ? "var(--matcha)" : "var(--shu)" }} /></div>
              <ul className="checks" aria-live="polite">
                {checks.map((c) => <li key={c.key} className={c.ok ? "ok" : ""}>{c.label}</li>)}
              </ul>
            </PasswordField>
            <PasswordField id="confirmPassword" label="Confirm password" value={form.confirmPassword} onChange={(v) => set("confirmPassword", v)} error={errors.confirmPassword} autoComplete="new-password" />
          </section>
        )}

        {stage === 3 && (
          <section aria-labelledby="s4">
            <h2 id="s4">Display language</h2>
            <p className="muted">Choose the language for menus and buttons. You can change this later in Settings.</p>
            <div className="choices" role="radiogroup" aria-label="Display language">
              {([["en", "English", "Menus and buttons in English"], ["ja", "日本語", "Japanese (日本語)"]] as const).map(([val, name, hint]) => (
                <button key={val} type="button" role="radio" aria-checked={form.displayLanguage === val} className="choice" onClick={() => set("displayLanguage", val)}>
                  <span className="jp">{name}</span><small>{hint}</small>
                </button>
              ))}
            </div>
            {err("displayLanguage")}
          </section>
        )}

        {stage === 4 && (
          <section aria-labelledby="s5">
            <h2 id="s5">Almost done</h2>
            <div className="check-row">
              <input id="terms" type="checkbox" checked={form.acceptedTerms} onChange={(e) => set("acceptedTerms", e.target.checked)} />
              <label htmlFor="terms">I accept the <Link to="/terms" target="_blank">Terms and Conditions</Link></label>
            </div>
            {err("acceptedTerms")}
            <div className="check-row">
              <input id="privacy" type="checkbox" checked={form.acceptedPrivacy} onChange={(e) => set("acceptedPrivacy", e.target.checked)} />
              <label htmlFor="privacy">I accept the <Link to="/privacy" target="_blank">Privacy Policy</Link></label>
            </div>
            {err("acceptedPrivacy")}
          </section>
        )}

        <div className="btn-row" style={{ marginTop: "1.4rem" }}>
          {stage > 0 && <button type="button" className="btn btn-ghost" onClick={() => { setStage(stage - 1); setErrors({}); }}>Back</button>}
          {stage < STAGES.length - 1
            ? <button type="button" className="btn btn-primary" onClick={() => void next()} disabled={busy}>{busy ? "Checking…" : "Continue"}</button>
            : <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? "Creating…" : "Create Account"}</button>}
        </div>
        <p className="muted" style={{ marginTop: "1.2rem" }}>Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
