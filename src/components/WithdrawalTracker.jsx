import React from "react";
import { useI18n } from "../i18n/i18n.jsx";

function WithdrawalTracker({ withdrawalData }) {
  const { t } = useI18n();

  const getStatusColor = (daysRemaining) => {
    if (daysRemaining <= 0) return "green";
    if (daysRemaining <= 3) return "red";
    if (daysRemaining <= 7) return "orange";
    return "blue";
  };

  const getStatusText = (daysRemaining) => {
    if (daysRemaining <= 0) return "Safe for Consumption";
    if (daysRemaining <= 3) return "Critical - Do Not Consume";
    if (daysRemaining <= 7) return "Warning - Check Soon";
    return "In Withdrawal Period";
  };

  return (
    <div className="dashboard-card">
      <h4>🔄 {t('withdrawalTracker') || 'Withdrawal Tracker'}</h4>
      <div style={{ marginBottom: "15px", padding: "10px", background: "#f8f9fa", borderRadius: "6px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px", fontSize: "14px" }}>
          <div>Total in Withdrawal: <strong>{withdrawalData.length}</strong></div>
          <div>Safe for Consumption: <strong>{withdrawalData.filter(a => a.daysRemaining <= 0).length}</strong></div>
        </div>
      </div>
      
      <div style={{ maxHeight: "300px", overflowY: "auto" }}>
        {withdrawalData.length === 0 ? (
          <div style={{ textAlign: "center", color: "#666", padding: "20px" }}>
            No animals currently in withdrawal period
          </div>
        ) : (
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {withdrawalData.map((animal, i) => (
              <li key={i} style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                alignItems: "center",
                padding: "12px 0", 
                borderBottom: "1px solid #eee",
                background: getStatusColor(animal.daysRemaining) === "red" ? "#ffeaea" : 
                           getStatusColor(animal.daysRemaining) === "orange" ? "#fff3cd" : 
                           getStatusColor(animal.daysRemaining) === "green" ? "#eaf8ee" : "#eaf2ff"
              }}>
                <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                  <div style={{ fontWeight: "500", fontSize: "14px" }}>
                    {animal.ID} - {animal.Animal}
                  </div>
                  <div style={{ fontSize: "12px", color: "#666", marginTop: "2px" }}>
                    Medicine: {animal.medicine} ({animal.dosage})
                  </div>
                  <div style={{ fontSize: "12px", color: "#666" }}>
                    Withdrawal ends: {animal.withdrawalEndDate}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className={`badge ${getStatusColor(animal.daysRemaining)}`}>
                    {animal.daysRemaining <= 0 ? "SAFE" : `${animal.daysRemaining} days`}
                  </div>
                  <div style={{ fontSize: "10px", color: "#666", marginTop: "2px" }}>
                    {getStatusText(animal.daysRemaining)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default WithdrawalTracker;
