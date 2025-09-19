import React from "react";
import { downloadCSV } from "../utils/csv";
import { useI18n } from "../i18n/i18n.jsx";

export default function ExportButton() {
  const { t } = useI18n();
  const handleExport = () => {
    const animals = JSON.parse(localStorage.getItem("animalRecords")||"[]");
    const meds = JSON.parse(localStorage.getItem("medicineLog")||"[]");
    const presc = JSON.parse(localStorage.getItem("prescriptions")||"[]");
    const comp = JSON.parse(localStorage.getItem("complianceRecords")||"[]");
    if (animals.length) downloadCSV("animal-records.csv", animals);
    if (meds.length) downloadCSV("medicine-log.csv", meds);
    if (presc.length) downloadCSV("prescriptions.csv", presc);
    if (comp.length) downloadCSV("compliance-records.csv", comp);
  };

  return <button onClick={handleExport} className="btn-primary">{t('exportData')}</button>;
}


