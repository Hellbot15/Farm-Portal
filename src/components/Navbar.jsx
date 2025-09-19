import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useI18n } from "../i18n/i18n.jsx";

function Navbar({ onToggleSidebar }) {
  const { isAuthenticated, logout } = useAuth();
  const { t, lang, setLang } = useI18n();
  return (
    <nav className="navbar">
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button aria-label="Toggle sidebar" onClick={onToggleSidebar} style={{ cursor: "pointer" }}>
          ☰
        </button>
        <h2 className="logo">Farm Portal</h2>
      </div>
      <ul>
        <li><Link to="/">{t('home')}</Link></li>
        <li><Link to="/farmer">{t('farmer')}</Link></li>
        <li><Link to="/regulator">{t('regulator')}</Link></li>
        <li><Link to="/veterinarian">{t('veterinarian')}</Link></li>
        <li><Link to="/contact">{t('contact')}</Link></li>
        <li>
          <select value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="en">EN</option>
            <option value="hi">HI</option>
            <option value="te">TE</option>
            <option value="ta">TA</option>
            <option value="mr">MR</option>
            <option value="bn">BN</option>
            <option value="pa">PA</option>
            <option value="hry">HRY</option>
          </select>
        </li>
        {!isAuthenticated ? (
          <li><Link to="/login">{t('login')}</Link></li>
        ) : (
          <li><button onClick={logout} style={{ cursor: "pointer" }}>{t('logout')}</button></li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
