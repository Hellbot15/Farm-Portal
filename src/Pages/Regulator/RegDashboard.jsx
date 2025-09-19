import React, { useMemo, useState } from "react";
import DashBoardCard from "../../components/DashBoardCard";
import Compliance from "./ComplianceReports";
import ChartCard from "../../components/ChartCard";
import { downloadCSV } from "../../utils/csv";
import { useLocalStorageWatcher } from "../../hooks/useLocalStorage";
import { useI18n } from "../../i18n/i18n.jsx";

function RegDashboard() {
  const [recordsTick, setRecordsTick] = useState(0);
  const { t } = useI18n();
  useLocalStorageWatcher("complianceRecords", () => setRecordsTick((t) => t + 1));
  const records = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("complianceRecords")) || []; } catch { return []; }
  }, [recordsTick]);

  const complianceBreakdown = useMemo(() => {
    const breakdown = {
      compliant: 0,
      nonCompliant: 0,
      pending: 0,
      critical: 0
    };
    
    records.forEach(record => {
      const status = (record["Compliance Status"] || "").toLowerCase();
      if (status.includes("compliant") && !status.includes("non")) {
        breakdown.compliant++;
      } else if (status.includes("non-compliant") || status.includes("violation")) {
        breakdown.nonCompliant++;
      } else if (status.includes("pending") || status.includes("review")) {
        breakdown.pending++;
      } else if (status.includes("critical") || status.includes("urgent")) {
        breakdown.critical++;
      }
    });
    
    return breakdown;
  }, [records]);

  const byDate = useMemo(() => {
    const map = new Map();
    for (const r of records) {
      const d = r["Last Audit"] || "";
      map.set(d, (map.get(d) || 0) + 1);
    }
    const entries = Array.from(map.entries()).sort((a,b) => a[0].localeCompare(b[0]));
    return {
      labels: entries.map(e => e[0]),
      data: entries.map(e => e[1])
    };
  }, [records]);

  const lineData = {
    labels: byDate.labels,
    datasets: [
      {
        label: "Audits Conducted",
        data: byDate.data,
        borderColor: "#2c3e50",
        backgroundColor: "rgba(44,62,80,0.1)",
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "#2c3e50",
        pointBorderColor: "#fff",
        pointRadius: 6,
        pointHoverRadius: 8,
      }
    ]
  };

  const compliancePieData = {
    labels: ["Compliant", "Non-Compliant", "Pending", "Critical"],
    datasets: [
      {
        label: "Compliance Status",
        data: [
          complianceBreakdown.compliant,
          complianceBreakdown.nonCompliant,
          complianceBreakdown.pending,
          complianceBreakdown.critical
        ],
        backgroundColor: [
          "#27ae60",
          "#e74c3c",
          "#f39c12",
          "#8e44ad"
        ],
        borderColor: "#fff",
        borderWidth: 2,
      }
    ]
  };

  return (
    <div>
      <div className="dashboard-header">
        <h2>{t('regulator')} {t('dashboard')}</h2>
        <div>
          <button onClick={() => downloadCSV("compliance-records.csv", records)}>{t('export')} {t('complianceRecords')}</button>
        </div>
      </div>
      <div className="dashboard-grid">
        <DashBoardCard title="Farms Monitored" value="50" />
        <DashBoardCard title="Compliance Rate" value={`${records.length ? Math.round((complianceBreakdown.compliant / records.length) * 100) : 0}%`} />
        <DashBoardCard title="Critical Issues" value={String(complianceBreakdown.critical)} />
        <DashBoardCard title="Pending Reviews" value={String(complianceBreakdown.pending)} />
      </div>
      <div className="dashboard-grid" style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: '1' }}>
          <ChartCard title="Compliance Status Distribution" type="pie" data={compliancePieData} />
        </div>
        <div style={{ flex: '1' }}>
          <ChartCard title="Audits Over Time" type="line" data={lineData} />
        </div>
      </div>
      <div className="dashboard-grid">
        <div style={{ flex: 2 }}>
          <Compliance />
        </div>
      </div>
    </div>
  );
}

export default RegDashboard;
