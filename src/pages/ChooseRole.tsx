import { Link } from "react-router-dom";

export default function ChooseRole() {
  return (
    <div className="container page">
      <div className="center" style={{ marginBottom: "2rem" }}>
        <h1>How will you use NihongoMate?</h1>
        <p className="muted">Choose one to continue.</p>
      </div>
      <div className="grid cols-2" style={{ maxWidth: 780, margin: "0 auto" }}>
        <Link to="/signup/student" className="card role-card accent">
          <span className="jp" aria-hidden="true">学生</span>
          <h2>I want to learn Japanese</h2>
          <p className="muted">Create a student account, pick your level and start your first lesson.</p>
        </Link>
        <Link to="/signup/teacher" className="card role-card accent">
          <span className="jp" aria-hidden="true">先生</span>
          <h2>I want to teach</h2>
          <p className="muted">Teachers need a JLPT N1 or N2 qualification. You create an account, then apply.</p>
        </Link>
      </div>
      <p className="center muted" style={{ marginTop: "1.5rem" }}>Already have an account? <Link to="/login">Log in</Link></p>
    </div>
  );
}
