import React from "react";
import { useI18n } from "../../i18n/i18n.jsx";

function getStatusBadge(status) {
  const normalized = (status || "").toLowerCase();
  
  if (normalized.includes("healthy") || normalized.includes("good")) {
    return <span className="badge green">Healthy</span>;
  }
  if (normalized.includes("treatment") || normalized.includes("under treatment") || normalized.includes("sick")) {
    return <span className="badge yellow">Under Treatment</span>;
  }
  if (normalized.includes("withdrawal") || normalized.includes("withdraw")) {
    return <span className="badge blue">In Withdrawal</span>;
  }
  if (normalized.includes("critical") || normalized.includes("urgent")) {
    return <span className="badge red">Critical</span>;
  }
  if (normalized.includes("attention") || normalized.includes("pending")) {
    return <span className="badge orange">Attention</span>;
  }
  
  return <span className="badge gray">Unknown</span>;
}

export default function LivestockStatus({ rows }) {
  const { t } = useI18n();

  return (
    <div className="dashboard-card">
      <h4>{t('livestockStatus')}</h4>
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {rows.map((r, i) => (
          <li key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #eee" }}>
            <span>{r.ID || r["Farm ID"] || `L${String(i+1).padStart(3,'0')}`} {r.Animal ? `- ${r.Animal}` : ""}</span>
            {getStatusBadge(r["Health Status"] || r["Compliance Status"])}
          </li>
        ))}
      </ul>
    </div>
  );
}


