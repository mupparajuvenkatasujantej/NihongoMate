import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api, ApiError } from "../utils/api";
import { GOALS, INTERESTS, LEVELS } from "../data/options";
import type { Level } from "../types";

const STEPS = ["Your level", "Learning goals", "Interests", "Placement test"];

export default function Onboarding() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  // Pre-filled from the saved profile, so returning here never loses what you chose before.
  const [level, setLevel] = useState<Level | null>(user?.learning.currentLevel ?? null);
  const [goals, setGoals] = useState<string[]>(user?.learning.goals ?? []);
  const [interests, setInterests] = useState<string[]>(user?.learning.interests ?? []);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  function next() {
    if (step === 0 && !level) return setError("Choose your Japanese level to continue.");
    if (step === 1 && goals.length === 0) return setError("Choose at least one goal.");
    if (step === 2 && interests.length === 0) return setError("Choose at least one interest.");
    setError("");
    setStep(step + 1);
  }

  async function finish(takeTest: boolean) {
    if (!level) return;
    setBusy(true);
    setError("");
    try {
      const { user: updated } = await api.updateLearning({
        currentLevel: level, goals, interests,
        placementStatus: takeTest ? "not_taken" : "skipped",
        onboardingComplete: true,
      });
      setUser(updated);
      navigate(takeTest ? "/placement-test" : "/dashboard", { replace: true });
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Could not save your choices.");
    } finally { setBusy(false); }
  }

  return (
    <div className="container page">
      <div className="card accent form-card">
        <h1 style={{ fontSize: "2rem" }}>ようこそ、{user?.fullName.split(" ")[0]}さん</h1>
        <p className="muted">Four quick steps so we can set up your learning.</p>
        <ol className="stepper" aria-label="Onboarding progress">
          {STEPS.map((s, i) => <li key={s} className={i < step ? "done" : i === step ? "current" : ""} aria-current={i === step ? "step" : undefined}>{s}</li>)}
        </ol>

        {error && <div className="alert error-box" role="alert">{error}</div>}

        {step === 0 && (
          <section>
            <h2>What is your Japanese level?</h2>
            <div className="choices" role="radiogroup" aria-label="Japanese level">
              {LEVELS.map((l) => (
                <button key={l.value} type="button" role="radio" aria-checked={level === l.value} className="choice" onClick={() => { setLevel(l.value); setError(""); }}>
                  <strong>{l.label}</strong><small>{l.hint}</small>
                </button>
              ))}
            </div>
          </section>
        )}
        {step === 1 && (
          <section>
            <h2>Why are you learning Japanese?</h2>
            <p className="muted">Choose all that apply.</p>
            <div className="choices">
              {GOALS.map((g) => <button key={g} type="button" className="choice" aria-pressed={goals.includes(g)} onClick={() => { setGoals(toggle(goals, g)); setError(""); }}>{g}</button>)}
            </div>
          </section>
        )}
        {step === 2 && (
          <section>
            <h2>What do you want to practise?</h2>
            <p className="muted">Choose all that apply.</p>
            <div className="choices">
              {INTERESTS.map((g) => <button key={g} type="button" className="choice" aria-pressed={interests.includes(g)} onClick={() => { setInterests(toggle(interests, g)); setError(""); }}>{g}</button>)}
            </div>
          </section>
        )}
        {step === 3 && (
          <section>
            <h2>Placement test</h2>
            <p className="muted">A short timed test can recommend the JLPT level that suits you. Or skip it and continue with <strong>{level === "Beginner" ? "Beginner" : `JLPT ${level}`}</strong>, the level you chose.</p>
            <div className="btn-row">
              <button className="btn btn-primary" disabled={busy} onClick={() => void finish(true)}>Start Placement Test</button>
              <button className="btn btn-ghost" disabled={busy} onClick={() => void finish(false)}>Skip for now</button>
            </div>
          </section>
        )}

        <div className="btn-row" style={{ marginTop: "1.4rem" }}>
          {step > 0 && <button className="btn btn-ghost" onClick={() => { setStep(step - 1); setError(""); }} disabled={busy}>Back</button>}
          {step < 3 && <button className="btn btn-primary" onClick={next}>Continue</button>}
        </div>
      </div>
    </div>
  );
}
