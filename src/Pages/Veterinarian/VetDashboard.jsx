import React, { useMemo, useState } from "react";
import DashBoardCard from "../../components/DashBoardCard";
import Prescriptions from "./Prescription";
import ChartCard from "../../components/ChartCard";
import { downloadCSV } from "../../utils/csv";
import { useLocalStorageWatcher } from "../../hooks/useLocalStorage";
import { useI18n } from "../../i18n/i18n.jsx";

function VetDashboard() {
  const [prescriptionTick, setPrescriptionTick] = useState(0);
  const [medTick, setMedTick] = useState(0);
  const { t } = useI18n();
  useLocalStorageWatcher("prescriptions", () => setPrescriptionTick((t) => t + 1));
  useLocalStorageWatcher("medicineLog", () => setMedTick((t) => t + 1));

  const prescriptions = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("prescriptions")) || []; } catch { return []; }
  }, [prescriptionTick]);

  const medicineLog = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("medicineLog")) || []; } catch { return []; }
  }, [medTick]);

  const upcomingVisits = useMemo(() => {
    const today = new Date();
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    return prescriptions.filter(prescription => {
      if (!prescription["Visit Date"]) return false;
      const visitDate = new Date(prescription["Visit Date"]);
      return visitDate >= today && visitDate <= nextWeek;
    }).length;
  }, [prescriptions]);

  const countsByMedicine = useMemo(() => {
    const counts = {};
    for (const row of prescriptions) {
      if (row.Medicine) {
        counts[row.Medicine] = (counts[row.Medicine] || 0) + 1;
      }
    }
    return counts;
  }, [prescriptions]);

  const pieData = useMemo(() => {
    const labels = Object.keys(countsByMedicine);
    const data = Object.values(countsByMedicine);
    
    if (labels.length === 0) {
      return {
        labels: ["No Data"],
        datasets: [{
          label: "Prescriptions",
          data: [1],
          backgroundColor: ["#e0e0e0"],
        }]
      };
    }
    
    return {
      labels,
      datasets: [
        {
          label: "Prescriptions",
          data,
          backgroundColor: ["#2ecc71", "#3498db", "#e67e22", "#9b59b6", "#e74c3c"],
        }
      ]
    };
  }, [countsByMedicine]);

  return (
    <div>
      <div className="dashboard-header">
        <h2>{t('veterinarian')} {t('dashboard')}</h2>
        <div>
          <button onClick={() => downloadCSV("prescriptions.csv", prescriptions)}>{t('export')} {t('prescriptions')}</button>
        </div>
      </div>
      <div className="dashboard-grid">
        <DashBoardCard title={t('prescriptionsIssued')} value={String(prescriptions.length)} />
        <DashBoardCard title={t('animalsTreated')} value={String(new Set(prescriptions.map(p => p["Animal ID"])) .size)} />
        <DashBoardCard title={t('upcomingVisits')} value={String(upcomingVisits)} />
      </div>
      <div className="dashboard-grid">
        <ChartCard title="Prescriptions by Medicine" type="pie" data={pieData} />
      </div>
      <div className="dashboard-grid">
        <div style={{ flex: 2 }}>
          <Prescriptions />
        </div>
      </div>
    </div>
  );
}

export default VetDashboard;
