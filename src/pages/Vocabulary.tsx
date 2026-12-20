import { useMemo, useState } from "react";
import { VOCABULARY, VOCAB_LEVELS } from "../data/vocabulary";
import { speakJapanese, speechSupported } from "../utils/speech";

export default function Vocabulary() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<(typeof VOCAB_LEVELS)[number]>("All");

  const words = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCABULARY.filter((w) =>
      (level === "All" || w.level === level) &&
      (!q || [w.word, w.reading, w.romaji, w.meaning].some((s) => s.toLowerCase().includes(q))));
  }, [query, level]);

  return (
    <div className="container page">
      <h1>Vocabulary <span lang="ja" className="muted" style={{ fontSize: "1.2rem" }}>単語</span></h1>
      <div className="search-row">
        <div>
          <label htmlFor="q" className="sr-only">Search words</label>
          <input id="q" type="text" placeholder="Search in Japanese, romaji or English" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div>
          <label htmlFor="lvl" className="sr-only">Level</label>
          <select id="lvl" value={level} onChange={(e) => setLevel(e.target.value as typeof level)}>
            {VOCAB_LEVELS.map((l) => <option key={l} value={l}>{l === "All" ? "All levels" : `JLPT ${l}`}</option>)}
          </select>
        </div>
      </div>
      <p className="muted" aria-live="polite">{words.length} {words.length === 1 ? "word" : "words"}</p>
      {words.length === 0 ? (
        <div className="card"><p style={{ margin: 0 }}>No words match. Try a different search or level.</p></div>
      ) : (
        <div className="grid auto">
          {words.map((w) => (
            <article className="card vocab-card" key={w.id}>
              <div className="vocab-top">
                <div>
                  <p className="word" lang="ja" style={{ margin: 0 }}>{w.word}</p>
                  <p style={{ margin: 0 }}><span lang="ja">{w.reading}</span> <span className="muted">({w.romaji})</span></p>
                </div>
                {speechSupported() && <button className="icon-btn" aria-label={`Listen to ${w.romaji}`} onClick={() => speakJapanese(w.reading)}>🔊</button>}
              </div>
              <p style={{ margin: ".6rem 0 .5rem" }}><strong>{w.meaning}</strong></p>
              <p className="muted" style={{ margin: 0, fontSize: ".95rem" }}><span lang="ja">{w.example}</span><br />{w.exampleEn}</p>
              <p style={{ margin: ".7rem 0 0" }}><span className="badge">JLPT {w.level}</span> <span className="badge kin">{w.category}</span></p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
