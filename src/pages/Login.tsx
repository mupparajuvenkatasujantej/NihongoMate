import { useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api, ApiError } from "../utils/api";
import PasswordField from "../components/PasswordField";
import { isEmail } from "../utils/validation";

export default function Login() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [serverError, setServerError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to={user.learning.onboardingComplete ? "/dashboard" : "/onboarding"} replace />;

  async function submit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!isEmail(email.trim())) next.email = "Enter a valid email address.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    setServerError("");
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      const { user: u } = await api.login(email.trim(), password);
      setUser(u);
      navigate(from ?? (u.learning.onboardingComplete ? "/dashboard" : "/onboarding"), { replace: true });
    } catch (err) {
      setServerError(err instanceof ApiError ? err.message : "Could not log in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="container page">
      <form className="card accent form-card" onSubmit={submit} noValidate>
        <h1 style={{ fontSize: "2rem" }}>おかえりなさい — Log in</h1>
        {serverError && <div className="alert error-box" role="alert">{serverError}</div>}
        <div className={`field${errors.email ? " has-error" : ""}`}>
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <PasswordField id="password" label="Password" value={password} onChange={setPassword} error={errors.password} autoComplete="current-password" />
        <button className="btn btn-primary" type="submit" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
        <p className="muted" style={{ marginTop: "1.2rem" }}>New here? <Link to="/choose-role">Create an account</Link></p>
      </form>
    </div>
  );
}
