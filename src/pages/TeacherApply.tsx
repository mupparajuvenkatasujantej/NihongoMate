import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api, ApiError } from "../utils/api";
import { TEACHER_LANGUAGES, TEACHER_QUALIFICATIONS } from "../data/options";

export default function TeacherApply() {
  const { user, setUser } = useAuth();
  const [qualification, setQualification] = useState("");
  const [years, setYears] = useState("");
  const [details, setDetails] = useState("");
  const [proof, setProof] = useState("");
  const [languages, setLanguages] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);
  if (!user) return null;

  const app = user.teacherApplication;
  if (app && app.status !== "rejected") {
    const label = app.status === "approved" ? "Approved" : "Pending review";
    return (
      <div className="narrow page">
        <div className="card accent">
          <h1 style={{ fontSize: "2rem" }}>Teacher application</h1>
          <p><span className={`badge ${app.status === "approved" ? "matcha" : "kin"}`}>{label}</span></p>
          <dl style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: ".4rem 1.2rem", margin: 0 }}>
            <dt className="muted">Qualification</dt><dd style={{ margin: 0 }}>{app.qualification}</dd>
            <dt className="muted">Experience</dt><dd style={{ margin: 0 }}>{app.experienceYears} years</dd>
            <dt className="muted">Languages</dt><dd style={{ margin: 0 }}>{app.languages.join(", ")}</dd>
            <dt className="muted">Submitted</dt><dd style={{ margin: 0 }}>{new Date(app.submittedAt).toLocaleDateString()}</dd>
          </dl>
          <p className="muted" style={{ marginTop: "1rem" }}>An administrator review system is not built yet, so applications stay pending for now.</p>
          <Link className="btn btn-ghost" to="/dashboard">Back to dashboard</Link>
        </div>
      </div>
    );
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!qualification) next.qualification = "Choose JLPT N1 or N2.";
    const y = Number(years);
    if (years === "" || !Number.isFinite(y) || y < 0 || y > 60) next.experienceYears = "Enter your years of teaching experience (0 to 60).";
    if (details.trim().length < 20) next.experienceDetails = "Describe your teaching experience in at least 20 characters.";
    if (proof.trim().length < 5) next.proofReference = "Enter your certificate number or a link to your proof.";
    if (languages.length === 0) next.languages = "Choose at least one teaching language.";
    setErrors(next); setServerError("");
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      const { user: u } = await api.applyTeacher({ qualification, experienceYears: y, experienceDetails: details.trim(), proofReference: proof.trim(), languages });
      setUser(u);
    } catch (err) {
      if (err instanceof ApiError) { setServerError(err.message); setErrors(err.fields); } else setServerError("Could not send your application.");
    } finally { setBusy(false); }
  }

  return (
    <div className="container page">
      <form className="card accent form-card" onSubmit={submit} noValidate>
        <h1 style={{ fontSize: "2rem" }}>Teacher application <span lang="ja" className="muted" style={{ fontSize: "1.1rem" }}>先生の申請</span></h1>
        <p className="muted">Teachers on NihongoMate hold a JLPT N1 or N2 certificate and teach in Japanese or English.</p>
        {app?.status === "rejected" && <div className="alert error-box">Your last application was not approved. You can apply again.</div>}
        {serverError && <div className="alert error-box" role="alert">{serverError}</div>}

        <fieldset className={errors.qualification ? "has-error" : ""}>
          <legend className="label">Qualification <span className="req">*</span></legend>
          <div className="choices" role="radiogroup" aria-label="Qualification">
            {TEACHER_QUALIFICATIONS.map((q) => <button key={q} type="button" role="radio" aria-checked={qualification === q} className="choice" onClick={() => { setQualification(q); setErrors({ ...errors, qualification: "" }); }}><strong>{q}</strong></button>)}
          </div>
          {errors.qualification && <p className="error">{errors.qualification}</p>}
        </fieldset>

        <div className={`field${errors.experienceYears ? " has-error" : ""}`}>
          <label htmlFor="years">Years of teaching experience <span className="req">*</span></label>
          <input id="years" type="number" min={0} max={60} value={years} onChange={(e) => setYears(e.target.value)} />
          {errors.experienceYears && <p className="error">{errors.experienceYears}</p>}
        </div>
        <div className={`field${errors.experienceDetails ? " has-error" : ""}`}>
          <label htmlFor="details">Tell us about your teaching experience <span className="req">*</span></label>
          <textarea id="details" maxLength={1000} value={details} onChange={(e) => setDetails(e.target.value)} />
          {errors.experienceDetails && <p className="error">{errors.experienceDetails}</p>}
        </div>
        <div className={`field${errors.proofReference ? " has-error" : ""}`}>
          <label htmlFor="proof">Certificate number or link to proof <span className="req">*</span></label>
          <input id="proof" type="text" value={proof} onChange={(e) => setProof(e.target.value)} />
          <p className="hint">Secure document upload will be added later. For now, enter your JLPT certificate number or a link.</p>
          {errors.proofReference && <p className="error">{errors.proofReference}</p>}
        </div>
        <fieldset>
          <legend className="label">Teaching languages <span className="req">*</span></legend>
          {TEACHER_LANGUAGES.map((l) => (
            <div className="check-row" key={l}>
              <input id={`lang-${l}`} type="checkbox" checked={languages.includes(l)} onChange={() => setLanguages(languages.includes(l) ? languages.filter((x) => x !== l) : [...languages, l])} />
              <label htmlFor={`lang-${l}`}>{l}</label>
            </div>
          ))}
          {errors.languages && <p className="error">{errors.languages}</p>}
        </fieldset>
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Sending…" : "Submit application"}</button>
      </form>
    </div>
  );
}
