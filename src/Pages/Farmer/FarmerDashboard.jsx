import React, { useMemo, useState } from "react";
import DashBoardCard from "../../components/DashBoardCard";
import AnimalRecords from "./AnimalRecords";
import MedicineLog from "./MedicineLog";
import LivestockStatus from "../Farermanagement/LivestockStatus";
import WithdrawalTracker from "../../components/WithdrawalTracker";
import ChartCard from "../../components/ChartCard";
import { downloadCSV } from "../../utils/csv";
import { useLocalStorageWatcher } from "../../hooks/useLocalStorage";
import { useI18n } from "../../i18n/i18n.jsx";
import ExportButton from "../../components/ExportButton";

function FarmerDashboard() {
  const [medTick, setMedTick] = useState(0);
  const [animalsTick, setAnimalsTick] = useState(0);
  const { t } = useI18n();
  useLocalStorageWatcher("medicineLog", () => setMedTick((t) => t + 1));
  useLocalStorageWatcher("animalRecords", () => setAnimalsTick((t) => t + 1));
  const medicineLog = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("medicineLog")) || []; } catch { return []; }
  }, [medTick]);

  const animals = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("animalRecords")) || []; } catch { return []; }
  }, [animalsTick]);

  const withdrawalData = useMemo(() => {
    const withdrawalAnimals = [];
    const today = new Date();
    
    animals.forEach(animal => {
      const animalId = animal.ID;
      const animalMeds = medicineLog.filter(med => med.Animal === animal.Animal || med["Animal ID"] === animalId);
      
      if (animalMeds.length > 0) {
        const recentMed = animalMeds.sort((a, b) => new Date(b.Date) - new Date(a.Date))[0];
        const medDate = new Date(recentMed.Date);
        const medicine = (recentMed.Medicine || "").toLowerCase();
        const dosage = parseFloat(recentMed.Dosage) || 0;
        
        let withdrawalDays = 0;
        if (medicine.includes("antibiotic")) {
          withdrawalDays = Math.min(21, Math.max(7, Math.round(dosage * 0.3 + 7)));
        } else if (medicine.includes("vaccine")) {
          withdrawalDays = 3;
        } else if (medicine.includes("vitamin")) {
          withdrawalDays = 1;
        } else if (medicine.includes("hormone")) {
          withdrawalDays = 14;
        } else if (medicine.includes("pain")) {
          withdrawalDays = 5;
        }
        
        const withdrawalEndDate = new Date(medDate.getTime() + withdrawalDays * 24 * 60 * 60 * 1000);
        const isInWithdrawal = today <= withdrawalEndDate;
        const daysRemaining = Math.max(0, Math.ceil((withdrawalEndDate - today) / (24 * 60 * 60 * 1000)));
        
        if (isInWithdrawal) {
          withdrawalAnimals.push({
            ...animal,
            withdrawalEndDate: withdrawalEndDate.toISOString().split('T')[0],
            daysRemaining,
            medicine: recentMed.Medicine,
            dosage: recentMed.Dosage
          });
        }
      }
    });
    
    return withdrawalAnimals;
  }, [animals, medicineLog]);

  const inWithdrawal = withdrawalData.length;
  
  const avgWithdrawalDays = useMemo(() => {
    if (withdrawalData.length === 0) return 0;
    
    const totalDays = withdrawalData.reduce((sum, animal) => {
      const medDate = new Date(medicineLog.find(med => med.Animal === animal.Animal)?.Date || new Date());
      const endDate = new Date(animal.withdrawalEndDate);
      return sum + Math.ceil((endDate - medDate) / (24 * 60 * 60 * 1000));
    }, 0);
    
    return Math.round(totalDays / withdrawalData.length);
  }, [withdrawalData, medicineLog]);

  const monthLabels = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const monthlyCounts = useMemo(() => {
    const counts = new Array(12).fill(0);
    for (const row of medicineLog) {
      const d = new Date(row.Date);
      if (!isNaN(d.getTime())) {
        counts[d.getMonth()] += 1;
      }
    }
    return counts;
  }, [medicineLog]);

  const barData = useMemo(() => ({
    labels: monthLabels,
    datasets: [
      {
        label: "AMU Entries",
        data: monthlyCounts,
        backgroundColor: "rgba(46, 204, 113, 0.8)",
        barThickness: 20,
        maxBarThickness: 25,
      }
    ]
  }), [monthlyCounts]);

  return (
    <div>
      <div className="dashboard-header">
        <h2>{t('farmer')} {t('dashboard')}</h2>
        <div>
          <ExportButton />
        </div>
      </div>
      <div className="dashboard-grid">
        <DashBoardCard title={t('totalAnimals')} value={String(animals.length)} />
        <DashBoardCard title={t('animalsInWithdrawal')} value={String(inWithdrawal)} />
        <DashBoardCard title={t('avgWithdrawalPeriod')} value={`${avgWithdrawalDays} Days`} />
      </div>
      <div className="dashboard-grid" style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: '1' }}>
          <ChartCard title={t('amuTrends')} type="bar" data={barData} options={{ 
            plugins: { legend: { display: false } },
            scales: {
              y: {
                beginAtZero: true,
                max: 100
              }
            }
          }} />
        </div>
        <div style={{ flex: '1' }}>
          <LivestockStatus rows={JSON.parse(localStorage.getItem("animalRecords")||"[]")} />
        </div>
      </div>
      <div className="dashboard-grid">
        <div style={{ flex: '1' }}>
          <WithdrawalTracker withdrawalData={withdrawalData} />
        </div>
      </div>
      <div className="dashboard-grid">
        <div style={{ flex: 2 }}>
          <AnimalRecords />
          <MedicineLog />
        </div>
        <div style={{ flex: 1 }}>
        </div>
      </div>
    </div>
  );
}

export default FarmerDashboard;
