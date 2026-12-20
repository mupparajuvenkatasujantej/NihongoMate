import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useT } from "../i18n";
import { LESSONS } from "../data/lessons";
import { VOCABULARY } from "../data/vocabulary";
import { LEVEL_ORDER, levelLabel } from "../data/options";
import { speakJapanese } from "../utils/speech";

export default function Dashboard() {
  const { user } = useAuth();
  const t = useT();
  if (!user) return null;

  const done = user.progress.completedLessons;
  const doneCount = LESSONS.filter((l) => done[l.id]).length;
  const percent = Math.round((doneCount / LESSONS.length) * 100);

  // Next lesson: the first unfinished lesson at or below the student's level (or any unfinished one).
  const levelIdx = LEVEL_ORDER.indexOf(user.learning.currentLevel ?? "Beginner");
  const unfinished = LESSONS.filter((l) => !done[l.id]);
  const next = unfinished.find((l) => LEVEL_ORDER.indexOf(l.level) <= levelIdx + 1) ?? unfinished[0];

  // Word of the day changes once per calendar day.
  const dayNumber = Math.floor(Date.now() / 86_400_000);
  const word = VOCABULARY[dayNumber % VOCABULARY.length];

  const firstName = user.fullName.split(" ")[0];
  const lv = user.learning;

  return (
    <div className="container page">
      {!user.emailVerified && (
        <div className="alert info-box">Your email is not verified yet. Email sending is not connected in this version, so the verification link is printed in the server window.</div>
      )}

      <div className="dash-top">
        <section className="card indigo">
          <div className="hello">
            {user.profilePicture ? <img className="avatar-preview" src={user.profilePicture} alt="" /> : <span className="avatar-preview" aria-hidden="true">{firstName.charAt(0).toUpperCase()}</span>}
            <div>
              <p style={{ margin: 0, color: "var(--sakura)" }}>{t("hello")}</p>
              <h1 style={{ color: "#fff", fontSize: "2rem", margin: 0 }}>{firstName}さん</h1>
            </div>
          </div>
          <p style={{ marginTop: "1.2rem", marginBottom: ".4rem" }}>{t("progress")}</p>
          <div className="bar-track" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} aria-label={t("progress")}>
            <div className="bar-fill" style={{ width: `${percent}%` }} />
          </div>
          <p style={{ margin: ".5rem 0 0" }}>{doneCount} / {LESSONS.length} {t("lessonsDone")} ({percent}%)</p>
        </section>

        <section className="card word-card accent">
          <h2 style={{ fontSize: "1.1rem" }}>{t("phraseOfDay")}</h2>
          <p className="word" lang="ja">{word.word}</p>
          <p style={{ margin: 0 }}><span lang="ja">{word.reading}</span> · {word.meaning}</p>
          <button className="btn btn-ghost btn-sm" style={{ marginTop: ".8rem" }} onClick={() => speakJapanese(word.reading)}>🔊 Listen</button>
        </section>
      </div>

      <section className="grid cols-3" style={{ marginTop: "1.2rem" }}>
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>{t("yourLevel")}</p>
          <p className="big-num">{lv.currentLevel ? levelLabel(lv.currentLevel) : "—"}</p>
          {lv.recommendedLevel && lv.recommendedLevel !== lv.currentLevel && (
            <p className="muted" style={{ margin: ".5rem 0 0" }}>Test recommends {levelLabel(lv.recommendedLevel)}. <Link to="/placement-test">See details</Link></p>
          )}
        </div>
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>Placement test</p>
          <p style={{ margin: ".3rem 0 .6rem" }}>
            {lv.placementResult ? `Last score: ${lv.placementResult.score} / ${lv.placementResult.total}` : lv.placementStatus === "skipped" ? "You skipped it. You can take it any time." : "Not taken yet."}
          </p>
          <Link className="btn btn-ghost btn-sm" to="/placement-test">{lv.placementResult ? "Retake test" : t("startPlacement")}</Link>
        </div>
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>Your goals</p>
          <p style={{ margin: ".3rem 0 0" }}>{lv.goals.length ? lv.goals.join(", ") : "Not chosen yet."}</p>
          <p style={{ margin: ".6rem 0 0" }}><Link to="/onboarding">Change goals and interests</Link></p>
        </div>
      </section>

      <section style={{ marginTop: "2.2rem" }}>
        <h2>{t("continueLearning")}</h2>
        {next ? (
          <Link to={`/lessons/${next.id}`} className="card lesson-card accent">
            <span className="tile" aria-hidden="true">{next.glyph}</span>
            <div>
              <span className="badge">{levelLabel(next.level)}</span>
              <h3 style={{ margin: ".3rem 0 .2rem" }}>{next.title}</h3>
              <p className="muted" style={{ margin: 0 }}>{next.description}</p>
            </div>
          </Link>
        ) : (
          <div className="card"><p style={{ margin: 0 }}>🎉 You finished every lesson available right now. More lessons are coming.</p></div>
        )}
      </section>

      <section style={{ marginTop: "2.2rem" }}>
        <h2>{t("quickLinks")}</h2>
        <div className="grid cols-3">
          <Link className="card lesson-card" to="/lessons"><span className="tile" aria-hidden="true">学</span><div><h3 style={{ margin: 0 }}>{t("lessons")}</h3><p className="muted" style={{ margin: 0 }}>All {LESSONS.length} lessons</p></div></Link>
          <Link className="card lesson-card" to="/vocabulary"><span className="tile" aria-hidden="true">語</span><div><h3 style={{ margin: 0 }}>{t("vocabulary")}</h3><p className="muted" style={{ margin: 0 }}>{VOCABULARY.length} words with audio</p></div></Link>
          <Link className="card lesson-card" to="/teacher/apply"><span className="tile" aria-hidden="true">師</span><div><h3 style={{ margin: 0 }}>Teach on NihongoMate</h3><p className="muted" style={{ margin: 0 }}>{user.teacherApplication ? `Application: ${user.teacherApplication.status}` : "JLPT N1 / N2 teachers"}</p></div></Link>
        </div>
      </section>

      <section style={{ marginTop: "2.2rem" }}>
        <h2>{t("comingSoon")}</h2>
        <div className="grid cols-2">
          <div className="card"><span className="badge kin">{t("comingSoon")}</span><h3 style={{ marginTop: ".5rem" }}>AI learning assistant</h3><p className="muted" style={{ margin: 0 }}>Ask grammar questions and practise conversation. Not built yet.</p></div>
          <div className="card"><span className="badge kin">{t("comingSoon")}</span><h3 style={{ marginTop: ".5rem" }}>Teacher video classes</h3><p className="muted" style={{ margin: 0 }}>Classes from approved JLPT N1 and N2 teachers. Not built yet.</p></div>
        </div>
      </section>
    </div>
  );
}
