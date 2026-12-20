import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="narrow page center">
      <p className="hanko" style={{ fontSize: "2rem" }} aria-hidden="true">迷</p>
      <h1>Page not found</h1>
      <p className="muted">この ページは みつかりません。The page you opened does not exist.</p>
      <Link className="btn btn-primary" to="/">Back to home</Link>
    </div>
  );
}
