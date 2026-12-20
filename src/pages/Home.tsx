import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const FEATURES = [
  { glyph: "階", title: "JLPT learning path", text: "Lessons are grouped from Beginner to N1, so you always know your next step." },
  { glyph: "声", title: "Hear every word", text: "Tap the speaker on any word or sentence to hear it in Japanese using your device's voice." },
  { glyph: "語", title: "Vocabulary library", text: "Search words by level, with readings, meanings and an example sentence." },
  { glyph: "試", title: "Placement test", text: "Not sure where to start? A short timed test recommends a JLPT level for you." },
  { glyph: "師", title: "Teachers (coming soon)", text: "JLPT N1 and N2 teachers will be able to share classes and video lessons. Applications are open." },
  { glyph: "智", title: "AI helper (planned)", text: "An AI learning assistant is planned for a future release. It is not available yet." },
];

const PATH = [
  { lvl: "N5", text: "Basic phrases, hiragana, katakana" },
  { lvl: "N4", text: "Everyday conversations" },
  { lvl: "N3", text: "Natural, intermediate Japanese" },
  { lvl: "N2", text: "Study and work Japanese" },
  { lvl: "N1", text: "Advanced, near-native reading" },
];

export default function Home() {
  const { user } = useAuth();
  const [heroBroken, setHeroBroken] = useState(false);

  return (
    <>
      <section className="hero">
        <div className="container inner">
          <div>
            <p className="jp-title"><span className="hanko" aria-hidden="true">学</span> 日本語を始めよう</p>
            <h1>Learn Japanese, one step at a time.</h1>
            <p className="lead">
              NihongoMate takes you from your first hiragana to JLPT N1 with clear lessons, a vocabulary library
              and spoken pronunciation, built for beginners.
            </p>
            <div className="btn-row">
              {user ? (
                <Link className="btn btn-primary" to="/dashboard">Go to my dashboard</Link>
              ) : (
                <>
                  <Link className="btn btn-primary" to="/signup/student">Start learning free</Link>
                  <Link className="btn btn-light" to="/signup/teacher">I want to teach</Link>
                  <Link className="btn btn-light" to="/login">Log in</Link>
                </>
              )}
            </div>
          </div>
          <div className="hero-art">
            <div className="sun" aria-hidden="true" />
            <span className="vertical" aria-hidden="true">日本語学習</span>
            <div className="frame">
              {heroBroken ? (
                <div className="fallback" aria-hidden="true">桜</div>
              ) : (
                <img src="/nihongomate-hero.png" alt="NihongoMate: learn Japanese" onError={() => setHeroBroken(true)} />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2>Everything you need to start</h2>
          <p className="muted">Features marked “coming soon” or “planned” are not built yet.</p>
        </div>
        <div className="grid cols-3">
          {FEATURES.map((f) => (
            <article className="card feature" key={f.title}>
              <h3><span className="glyph" aria-hidden="true">{f.glyph}</span>{f.title}</h3>
              <p className="muted" style={{ margin: 0 }}>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <h2>The JLPT path, from N5 to N1</h2>
          <p className="muted">The Japanese-Language Proficiency Test has five levels. N5 is the easiest, N1 the hardest.</p>
        </div>
        <ol className="path">
          {PATH.map((p) => (
            <li key={p.lvl}><strong>{p.lvl}</strong><span>{p.text}</span></li>
          ))}
        </ol>
      </section>

      {!user && (
        <section className="cta-band">
          <div className="container">
            <h2>はじめましょう — let's begin</h2>
            <p className="muted">Create a free account and your first lesson is five minutes away.</p>
            <div className="btn-row" style={{ justifyContent: "center" }}>
              <Link className="btn btn-primary" to="/signup/student">Create account</Link>
              <Link className="btn btn-ghost" to="/lessons">Browse lessons</Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
