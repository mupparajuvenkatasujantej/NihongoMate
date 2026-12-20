import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api, ApiError } from "../utils/api";
import { LESSONS } from "../data/lessons";
import { levelLabel } from "../data/options";
import { speakJapanese, speechSupported } from "../utils/speech";
import NotFound from "./NotFound";

export default function LessonDetail() {
  const { id } = useParams();
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const index = LESSONS.findIndex((l) => l.id === id);
  if (index < 0) return <NotFound />;
  const lesson = LESSONS[index];
  const prev = LESSONS[index - 1];
  const nextLesson = LESSONS[index + 1];
  const isDone = !!user?.progress.completedLessons[lesson.id];

  async function toggleComplete() {
    if (!user) return navigate("/login", { state: { from: `/lessons/${lesson.id}` } });
    setBusy(true); setError("");
    try {
      const { user: u } = await api.setLessonComplete(lesson.id, !isDone);
      setUser(u);
    } catch (e) { setError(e instanceof ApiError ? e.message : "Could not save your progress."); }
    finally { setBusy(false); }
  }

  return (
    <div className="narrow page" style={{ width: "min(760px, 100% - 2.5rem)" }}>
      <p><Link to="/lessons">← All lessons</Link></p>
      <div className="card accent">
        <span className="badge">{levelLabel(lesson.level)}</span> <span className="badge kin">{lesson.category}</span>
        <h1 style={{ marginTop: ".6rem", marginBottom: ".1em" }}>{lesson.title}</h1>
        <p lang="ja" className="muted" style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem" }}>{lesson.titleJa}</p>
        <p>{lesson.description}</p>
      </div>

      {lesson.sections.map((s) => (
        <section className="card" key={s.heading} style={{ marginTop: "1.2rem" }}>
          <h2 style={{ fontSize: "1.35rem" }}>{s.heading}</h2>
          <p>{s.body}</p>
          {s.examples && (
            <ul className="example-list">
              {s.examples.map((ex) => (
                <li className="example" key={ex.ja + ex.en}>
                  <span className="ja" lang="ja">{ex.ja}</span>
                  <span className="rd">{ex.reading}</span>
                  <span className="en">{ex.en}</span>
                  {speechSupported() && <button className="icon-btn" aria-label={`Listen to ${ex.reading}`} onClick={() => speakJapanese(ex.ja)}>🔊</button>}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {error && <div className="alert error-box" role="alert" style={{ marginTop: "1rem" }}>{error}</div>}
      <div className="btn-row" style={{ marginTop: "1.5rem" }}>
        <button className={`btn ${isDone ? "btn-ghost" : "btn-primary"}`} onClick={() => void toggleComplete()} disabled={busy}>
          {isDone ? "✓ Completed (tap to undo)" : user ? "Mark lesson as complete" : "Log in to save progress"}
        </button>
      </div>
      <div className="lesson-nav">
        {prev ? <Link className="btn btn-ghost" to={`/lessons/${prev.id}`}>← {prev.title}</Link> : <span />}
        {nextLesson && <Link className="btn btn-ink" to={`/lessons/${nextLesson.id}`}>{nextLesson.title} →</Link>}
      </div>
    </div>
  );
}
