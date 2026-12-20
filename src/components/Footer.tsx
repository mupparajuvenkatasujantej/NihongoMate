import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="seigaiha" aria-hidden="true" />
      <div className="container inner">
        <p><strong>NihongoMate</strong> · 日本語を一歩ずつ</p>
        <p>
          <Link to="/terms">Terms and Conditions</Link>{"  "}
          <Link to="/privacy">Privacy Policy</Link>
        </p>
      </div>
    </footer>
  );
}
