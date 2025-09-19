import React from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/i18n.jsx";

function Sidebar({ isOpen }) {
  const { t } = useI18n();
  return (
    <aside className={`sidebar${isOpen ? "" : " sidebar--collapsed"}`}>
      <h3>{t('quickLinks')}</h3>
      <ul>
        <li><Link to="/farmer">{t('farmer')} {t('dashboard')}</Link></li>
        <li><Link to="/regulator">{t('regulator')} {t('dashboard')}</Link></li>
        <li><Link to="/veterinarian">{t('veterinarian')} {t('dashboard')}</Link></li>
      </ul>
    </aside>
  );
}

export default Sidebar;
