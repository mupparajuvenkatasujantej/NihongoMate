import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LESSONS } from "../data/lessons";
import { LEVEL_ORDER, levelLabel } from "../data/options";
import type { Level } from "../types";

export default function Lessons() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<Level | "All">("All");
  const done = user?.progress.completedLessons ?? {};
  const shown = LESSONS.filter((l) => filter === "All" || l.level === filter);

  return (
    <div className="container page">
      <h1>Lessons <span lang="ja" className="muted" style={{ fontSize: "1.2rem" }}>レッスン</span></h1>
      {!user && <div className="alert info-box">You can read every lesson. <Link to="/choose-role">Create a free account</Link> to save your progress.</div>}
      <div className="filter-row" role="group" aria-label="Filter by level">
        {(["All", ...LEVEL_ORDER] as const).map((l) => (
          <button key={l} className="chip" aria-pressed={filter === l} onClick={() => setFilter(l)}>{l === "All" ? "All levels" : levelLabel(l)}</button>
        ))}
      </div>
      {shown.length === 0 ? (
        <div className="card"><p style={{ margin: 0 }}>No lessons for this level yet. More are on the way.</p></div>
      ) : (
        <div className="grid auto">
          {shown.map((l) => (
            <Link key={l.id} to={`/lessons/${l.id}`} className="card lesson-card">
              <span className={`tile${done[l.id] ? " done" : ""}`} aria-hidden="true">{done[l.id] ? "✓" : l.glyph}</span>
              <div>
                <span className="badge">{levelLabel(l.level)}</span> <span className="badge kin">{l.category}</span>
                <h3 style={{ margin: ".4rem 0 .1rem" }}>{l.title}</h3>
                <p lang="ja" className="muted" style={{ margin: 0 }}>{l.titleJa}</p>
                <p className="muted" style={{ margin: ".3rem 0 0", fontSize: ".92rem" }}>{l.minutes} min{done[l.id] ? " · completed" : ""}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
