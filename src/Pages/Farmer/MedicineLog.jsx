import React, { useCallback, useState } from "react";
import DataTable from "../../components/DataTable";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useI18n } from "../../i18n/i18n.jsx";

function MedicineLog() {
  const columns = ["Date", "Animal", "Medicine", "Dosage"];
  const [rows, setRows] = useLocalStorage("medicineLog", [
    { Date: "2024-12-15", Animal: "Cow", Medicine: "Antibiotic A", Dosage: "25ml" },
    { Date: "2024-12-18", Animal: "Goat", Medicine: "Vitamin B12", Dosage: "10ml" },
    { Date: "2024-12-20", Animal: "Buffalo", Medicine: "Antibiotic B", Dosage: "30ml" },
    { Date: "2024-12-22", Animal: "Sheep", Medicine: "Vaccine", Dosage: "5ml" },
    { Date: "2024-12-25", Animal: "Pig", Medicine: "Pain Relief", Dosage: "15ml" },
    { Date: "2024-12-28", Animal: "Cow", Medicine: "Hormone", Dosage: "20ml" },
    { Date: "2024-12-30", Animal: "Goat", Medicine: "Antibiotic C", Dosage: "18ml" }
  ]);

  const [form, setForm] = useState({ Date: "", Animal: "", Medicine: "", Dosage: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setRows([...rows, form]);
    setForm({ Date: "", Animal: "", Medicine: "", Dosage: "" });
  };

  const handleDelete = useCallback((idx) => {
    const next = rows.filter((_, i) => i !== idx);
    setRows(next);
  }, [rows, setRows]);

  const handleEdit = useCallback((idx) => {
    const current = rows[idx];
    const DateVal = prompt("Date (YYYY-MM-DD)", current.Date) ?? current.Date;
    const AnimalVal = prompt("Animal", current.Animal) ?? current.Animal;
    const MedicineVal = prompt("Medicine", current.Medicine) ?? current.Medicine;
    const DosageVal = prompt("Dosage", current.Dosage) ?? current.Dosage;
    const next = rows.slice();
    next[idx] = { Date: DateVal, Animal: AnimalVal, Medicine: MedicineVal, Dosage: DosageVal };
    setRows(next);
  }, [rows, setRows]);

  const { t } = useI18n();
  return (
    <div>
      <h2>{t('medicineLog')}</h2>
      <form onSubmit={handleAdd} className="form-inline">
        <input type="date" name="Date" value={form.Date} onChange={handleChange} required />
        <input name="Animal" placeholder="Animal" value={form.Animal} onChange={handleChange} required />
        <input name="Medicine" placeholder="Medicine" value={form.Medicine} onChange={handleChange} required />
        <input name="Dosage" placeholder="Dosage" value={form.Dosage} onChange={handleChange} required />
        <button type="submit">Add</button>
      </form>
      <DataTable columns={columns} data={rows} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default MedicineLog;
