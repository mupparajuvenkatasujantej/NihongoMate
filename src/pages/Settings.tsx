import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useT } from "../i18n";
import { api, ApiError } from "../utils/api";
import { levelLabel } from "../data/options";

export default function Settings() {
  const { user, setUser, logout } = useAuth();
  const t = useT();
  const navigate = useNavigate();
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  if (!user) return null;

  async function choose(lang: "en" | "ja") {
    setMsg(""); setError("");
    try {
      const { user: u } = await api.updateSettings(lang);
      setUser(u);
      setMsg(lang === "ja" ? "保存しました" : "Saved");
    } catch (e) { setError(e instanceof ApiError ? e.message : "Could not save."); }
  }

  const rows: [string, string][] = [
    ["Name", user.fullName], ["Email", user.email], ["Country", user.country],
    ["Phone", `${user.callingCode} ${user.phone}`], ["Date of birth", user.dateOfBirth],
    ["Level", user.learning.currentLevel ? levelLabel(user.learning.currentLevel) : "Not set"],
  ];

  return (
    <div className="narrow page" style={{ width: "min(720px, 100% - 2.5rem)" }}>
      <h1>{t("settings")} <span lang="ja" className="muted" style={{ fontSize: "1.2rem" }}>設定</span></h1>

      <section className="card accent">
        <h2 style={{ fontSize: "1.3rem" }}>{t("language")}</h2>
        {msg && <div className="alert ok-box" role="status">{msg}</div>}
        {error && <div className="alert error-box" role="alert">{error}</div>}
        <div className="choices" role="radiogroup" aria-label={t("language")}>
          <button className="choice" role="radio" aria-checked={user.displayLanguage === "en"} onClick={() => void choose("en")}><span className="jp">English</span><small>Menus and buttons in English</small></button>
          <button className="choice" role="radio" aria-checked={user.displayLanguage === "ja"} onClick={() => void choose("ja")}><span className="jp">日本語</span><small>メニューとボタンを日本語で表示</small></button>
        </div>
      </section>

      <section className="card" style={{ marginTop: "1.2rem" }}>
        <h2 style={{ fontSize: "1.3rem" }}>Your details</h2>
        <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "auto 1fr", gap: ".4rem 1.2rem" }}>
          {rows.map(([k, v]) => (<div key={k} style={{ display: "contents" }}><dt className="muted">{k}</dt><dd style={{ margin: 0 }}>{v}</dd></div>))}
        </dl>
        <p style={{ marginBottom: 0, marginTop: "1rem" }}><Link to="/onboarding">Change level, goals and interests</Link></p>
      </section>

      <div className="btn-row" style={{ marginTop: "1.5rem" }}>
        <Link className="btn btn-ghost" to="/teacher/apply">Teacher application</Link>
        <button className="btn btn-primary" onClick={async () => { await logout(); navigate("/"); }}>{t("logout")}</button>
      </div>
    </div>
  );
}
