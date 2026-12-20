import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useT } from "../i18n";
import Logo from "./Logo";

export default function Header() {
  const { user, logout } = useAuth();
  const t = useT();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  async function handleLogout() {
    close();
    await logout();
    navigate("/");
  }

  return (
    <header className="site-header">
      <div className="container bar">
        <Logo />
        <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
        <div id="main-nav" className={`nav-wrap${open ? " open" : ""}`}>
          <nav className="nav" aria-label="Main">
            <NavLink to="/" end onClick={close}>{t("home")}</NavLink>
            {user && <NavLink to="/dashboard" onClick={close}>{t("dashboard")}</NavLink>}
            <NavLink to="/lessons" onClick={close}>{t("lessons")}</NavLink>
            <NavLink to="/vocabulary" onClick={close}>{t("vocabulary")}</NavLink>
          </nav>
          <div className="nav-actions">
            {user ? (
              <>
                <Link to="/settings" onClick={close} aria-label={t("settings")}>
                  {user.profilePicture ? <img className="avatar" src={user.profilePicture} alt="" /> : <span className="hanko" style={{ width: 34, height: 34 }}>{user.fullName.charAt(0).toUpperCase()}</span>}
                </Link>
                <Link to="/settings" className="btn btn-light" onClick={close}>{t("settings")}</Link>
                <button className="btn btn-light" onClick={handleLogout}>{t("logout")}</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-light" onClick={close}>{t("login")}</Link>
                <Link to="/choose-role" className="btn btn-primary btn-sm" onClick={close}>{t("signup")}</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
