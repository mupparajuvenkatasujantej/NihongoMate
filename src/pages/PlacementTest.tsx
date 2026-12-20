import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api, ApiError } from "../utils/api";
import { PASS_RATIO, PLACEMENT_QUESTIONS, TEST_MINUTES } from "../data/placementQuestions";
import { LEVEL_ORDER, levelLabel } from "../data/options";
import type { Level, PlacementResult } from "../types";

interface Shuffled { id: string; level: Exclude<Level, "Beginner">; question: string; options: string[]; answer: number }

// Mix up the answer positions on every attempt, so the right answer is not always first.
function buildAttempt(): Shuffled[] {
  return PLACEMENT_QUESTIONS.map((q) => {
    const order = q.options.map((_, i) => i).sort(() => Math.random() - 0.5);
    return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
  });
}

function score(questions: Shuffled[], picks: (number | null)[]) {
  const levels = LEVEL_ORDER.filter((l): l is Exclude<Level, "Beginner"> => l !== "Beginner");
  const perLevel = levels.map((level) => {
    const qs = questions.map((q, i) => ({ q, i })).filter(({ q }) => q.level === level);
    const correct = qs.filter(({ q, i }) => picks[i] === q.answer).length;
    return { level, correct, total: qs.length };
  });
  let recommended: Level = "Beginner";
  for (const r of perLevel) { if (r.total && r.correct / r.total >= PASS_RATIO) recommended = r.level; else break; }
  const totalCorrect = perLevel.reduce((s, r) => s + r.correct, 0);
  return { perLevel, recommended, totalCorrect, total: questions.length };
}

type Phase = "intro" | "running" | "result";

export default function PlacementTest() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("intro");
  const [questions, setQuestions] = useState<Shuffled[]>([]);
  const [picks, setPicks] = useState<(number | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(TEST_MINUTES * 60);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const finished = useRef(false);

  const result = useMemo(() => (phase === "result" ? score(questions, picks) : null), [phase, questions, picks]);

  function start() {
    const q = buildAttempt();
    setQuestions(q); setPicks(q.map(() => null)); setIndex(0);
    setSecondsLeft(TEST_MINUTES * 60); finished.current = false; setError("");
    setPhase("running");
  }

  async function finish(finalPicks: (number | null)[], qs: Shuffled[]) {
    if (finished.current) return;
    finished.current = true;
    const r = score(qs, finalPicks);
    setPhase("result");
    const payload: Omit<PlacementResult, "takenAt"> = { score: r.totalCorrect, total: r.total, recommended: r.recommended };
    try {
      const { user: u } = await api.updateLearning({ placementStatus: "completed", placementResult: payload, recommendedLevel: r.recommended });
      setUser(u);
    } catch (e) { setError(e instanceof ApiError ? e.message : "Your result could not be saved."); }
  }

  // Countdown timer
  useEffect(() => {
    if (phase !== "running") return;
    const id = window.setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);
  useEffect(() => {
    if (phase === "running" && secondsLeft <= 0) void finish(picks, questions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  async function useRecommended() {
    if (!result) return;
    setBusy(true);
    try {
      const { user: u } = await api.updateLearning({ currentLevel: result.recommended });
      setUser(u);
      navigate("/dashboard");
    } catch (e) { setError(e instanceof ApiError ? e.message : "Could not update your level."); }
    finally { setBusy(false); }
  }

  const mm = String(Math.max(0, Math.floor(secondsLeft / 60))).padStart(2, "0");
  const ss = String(Math.max(0, secondsLeft % 60)).padStart(2, "0");

  return (
    <div className="container page">
      <div className="card accent form-card">
        {phase === "intro" && (
          <>
            <h1 style={{ fontSize: "2rem" }}>Placement test</h1>
            <p>{PLACEMENT_QUESTIONS.length} questions from N5 to N1. You have {TEST_MINUTES} minutes. Answer what you can; it is fine to not know the harder ones.</p>
            <p className="muted">Your level now: <strong>{user?.learning.currentLevel ? levelLabel(user.learning.currentLevel) : "not set"}</strong></p>
            <div className="btn-row">
              <button className="btn btn-primary" onClick={start}>Start test</button>
              <Link className="btn btn-ghost" to="/dashboard">Not now</Link>
            </div>
          </>
        )}

        {phase === "running" && questions[index] && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="badge">Question {index + 1} of {questions.length}</span>
              <span className={`timer${secondsLeft < 60 ? " low" : ""}`} role="timer" aria-label="Time left">{mm}:{ss}</span>
            </div>
            <p className="q-text" style={{ marginTop: "1rem" }}>{questions[index].question}</p>
            <div className="choices" role="radiogroup" aria-label="Answers" style={{ gridTemplateColumns: "1fr" }}>
              {questions[index].options.map((o, i) => (
                <button key={i} type="button" role="radio" aria-checked={picks[index] === i} className="choice"
                  onClick={() => setPicks((p) => p.map((v, k) => (k === index ? i : v)))}>{o}</button>
              ))}
            </div>
            <div className="btn-row" style={{ marginTop: "1.2rem" }}>
              <button className="btn btn-ghost" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
              {index < questions.length - 1
                ? <button className="btn btn-ink" onClick={() => setIndex(index + 1)}>Next</button>
                : <button className="btn btn-primary" onClick={() => void finish(picks, questions)}>Finish test</button>}
            </div>
            <p className="hint">Unanswered questions count as incorrect.</p>
          </>
        )}

        {phase === "result" && result && (
          <>
            <h1 style={{ fontSize: "2rem" }}>Your result</h1>
            {error && <div className="alert error-box" role="alert">{error}</div>}
            <p className="muted">You answered {result.totalCorrect} of {result.total} correctly.</p>
            <div className="card indigo" style={{ margin: "1rem 0" }}>
              <p style={{ margin: 0 }}>Recommended level</p>
              <p className="big-num" style={{ margin: ".2rem 0 0" }}>{levelLabel(result.recommended)}</p>
            </div>
            <div style={{ marginBottom: "1rem" }}>
              {result.perLevel.map((r) => (
                <div className="level-score" key={r.level}>
                  <span>JLPT {r.level}</span>
                  <span>{r.correct} / {r.total} {r.correct / r.total >= PASS_RATIO ? <span className="badge matcha">passed</span> : <span className="badge shu">not yet</span>}</span>
                </div>
              ))}
            </div>
            <div className="btn-row">
              <button className="btn btn-primary" disabled={busy} onClick={() => void useRecommended()}>Use {levelLabel(result.recommended)} as my level</button>
              <button className="btn btn-ghost" onClick={start}>Retake test</button>
              <Link className="btn btn-ghost" to="/dashboard">Keep my level</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
