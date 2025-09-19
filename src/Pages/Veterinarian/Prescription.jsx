import React, { useCallback, useState } from "react";
import DataTable from "../../components/DataTable";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useI18n } from "../../i18n/i18n.jsx";

function Prescriptions() {
  const columns = ["Prescription ID", "Animal ID", "Medicine", "Dosage", "Visit Date"];
  const [rows, setRows] = useLocalStorage("prescriptions", [
    { "Prescription ID": "P001", "Animal ID": "1", "Medicine": "Antibiotic A", "Dosage": "5ml", "Visit Date": new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] },
    { "Prescription ID": "P002", "Animal ID": "2", "Medicine": "Vitamin B", "Dosage": "2ml", "Visit Date": new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] },
    { "Prescription ID": "P003", "Animal ID": "3", "Medicine": "Pain Relief", "Dosage": "3ml", "Visit Date": new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] },
  ]);

  const [form, setForm] = useState({ "Prescription ID": "", "Animal ID": "", "Medicine": "", "Dosage": "", "Visit Date": "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    
    if (!form["Animal ID"] || !form["Medicine"] || !form["Dosage"] || !form["Visit Date"]) {
      alert("Please fill in all required fields");
      return;
    }
    
    if (form["Visit Date"] && !/^\d{4}-\d{2}-\d{2}$/.test(form["Visit Date"])) {
      alert("Please enter date in YYYY-MM-DD format");
      return;
    }
    
    const id = form["Prescription ID"] || `P${String(rows.length + 1).padStart(3, "0")}`;
    setRows([...rows, { ...form, "Prescription ID": id }]);
    setForm({ "Prescription ID": "", "Animal ID": "", "Medicine": "", "Dosage": "", "Visit Date": "" });
  };

  const handleDelete = useCallback((idx) => {
    const next = rows.filter((_, i) => i !== idx);
    setRows(next);
  }, [rows, setRows]);

  const handleEdit = useCallback((idx) => {
    const current = rows[idx];
    const pid = prompt("Prescription ID", current["Prescription ID"]) ?? current["Prescription ID"];
    const aid = prompt("Animal ID", current["Animal ID"]) ?? current["Animal ID"];
    const med = prompt("Medicine", current["Medicine"]) ?? current["Medicine"];
    const dose = prompt("Dosage", current["Dosage"]) ?? current["Dosage"];
    const visitDate = prompt("Visit Date (YYYY-MM-DD)", current["Visit Date"]) ?? current["Visit Date"];
    
    if (visitDate && !/^\d{4}-\d{2}-\d{2}$/.test(visitDate)) {
      alert("Please enter date in YYYY-MM-DD format");
      return;
    }
    
    const next = rows.slice();
    next[idx] = { "Prescription ID": pid, "Animal ID": aid, "Medicine": med, "Dosage": dose, "Visit Date": visitDate };
    setRows(next);
  }, [rows, setRows]);

  const { t } = useI18n();
  return (
    <div>
      <h3>{t('prescriptions')}</h3>
      <form onSubmit={handleAdd} className="form-inline-6">
        <input name="Prescription ID" placeholder="Prescription ID (optional)" value={form["Prescription ID"]} onChange={handleChange} />
        <input name="Animal ID" placeholder="Animal ID" value={form["Animal ID"]} onChange={handleChange} required />
        <input name="Medicine" placeholder="Medicine" value={form["Medicine"]} onChange={handleChange} required />
        <input name="Dosage" placeholder="Dosage" value={form["Dosage"]} onChange={handleChange} required />
        <input name="Visit Date" type="date" placeholder="Visit Date" value={form["Visit Date"]} onChange={handleChange} required />
        <button type="submit">Add</button>
      </form>
      <DataTable columns={columns} data={rows} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default Prescriptions;
