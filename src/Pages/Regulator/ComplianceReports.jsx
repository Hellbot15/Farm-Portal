import React, { useCallback, useState } from "react";
import DataTable from "../../components/DataTable";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useI18n } from "../../i18n/i18n.jsx";

function Compliance() {
  const columns = ["Farm ID", "Compliance Status", "Last Audit"];
  const [rows, setRows] = useLocalStorage("complianceRecords", [
    { "Farm ID": "F001", "Compliance Status": "Compliant", "Last Audit": "2025-09-01" },
    { "Farm ID": "F002", "Compliance Status": "Pending", "Last Audit": "2025-08-20" },
  ]);

  const [form, setForm] = useState({ "Farm ID": "", "Compliance Status": "", "Last Audit": "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    setRows([...rows, form]);
    setForm({ "Farm ID": "", "Compliance Status": "", "Last Audit": "" });
  };

  const handleDelete = useCallback((idx) => {
    const next = rows.filter((_, i) => i !== idx);
    setRows(next);
  }, [rows, setRows]);

  const handleEdit = useCallback((idx) => {
    const current = rows[idx];
    const fid = prompt("Farm ID", current["Farm ID"]) ?? current["Farm ID"];
    const status = prompt("Compliance Status", current["Compliance Status"]) ?? current["Compliance Status"];
    const audit = prompt("Last Audit (YYYY-MM-DD)", current["Last Audit"]) ?? current["Last Audit"];
    const next = rows.slice();
    next[idx] = { "Farm ID": fid, "Compliance Status": status, "Last Audit": audit };
    setRows(next);
  }, [rows, setRows]);

  const { t } = useI18n();
  return (
    <div>
      <h3>{t('complianceRecords')}</h3>
      <form onSubmit={handleAdd} className="form-inline">
        <input name="Farm ID" placeholder="Farm ID" value={form["Farm ID"]} onChange={handleChange} required />
        <input name="Compliance Status" placeholder="Compliance Status" value={form["Compliance Status"]} onChange={handleChange} required />
        <input type="date" name="Last Audit" value={form["Last Audit"]} onChange={handleChange} required />
        <button type="submit">Add</button>
      </form>
      <DataTable columns={columns} data={rows} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}

export default Compliance;
