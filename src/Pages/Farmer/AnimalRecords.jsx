import React, { useCallback, useState } from "react";
import AdvancedDataTable from "../../components/AdvancedDataTable";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { useI18n } from "../../i18n/i18n.jsx";
import { useNotifications } from "../../components/NotificationSystem";

function AnimalRecords() {
  const columns = ["ID", "Animal", "Age", "Health Status"];
  const [records, setRecords] = useLocalStorage("animalRecords", [
    { ID: 1, Animal: "Cow", Age: "3 years", "Health Status": "Healthy" },
    { ID: 2, Animal: "Goat", Age: "1.5 years", "Health Status": "Under Treatment" },
    { ID: 3, Animal: "Buffalo", Age: "4 years", "Health Status": "In Withdrawal" },
    { ID: 4, Animal: "Sheep", Age: "2 years", "Health Status": "Healthy" },
    { ID: 5, Animal: "Pig", Age: "1 year", "Health Status": "Under Treatment" }
  ]);

  const [form, setForm] = useState({ ID: "", Animal: "", Age: "", "Health Status": "" });
  const { notify } = useNotifications();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const newId = form.ID || (records.length ? Math.max(...records.map(r => Number(r.ID))) + 1 : 1);
    const newRecord = { ...form, ID: newId };
    setRecords([...records, newRecord]);
    setForm({ ID: "", Animal: "", Age: "", "Health Status": "" });
    notify.success(`Animal ${newRecord.Animal} added successfully!`);
  };

  const handleDelete = useCallback((idx) => {
    const animal = records[idx];
    const next = records.filter((_, i) => i !== idx);
    setRecords(next);
    notify.warning(`Animal ${animal.Animal} deleted successfully!`);
  }, [records, setRecords, notify]);

  const handleEdit = useCallback((idx) => {
    const current = records[idx];
    const updatedAnimal = prompt("Animal", current.Animal) ?? current.Animal;
    const updatedAge = prompt("Age", current.Age) ?? current.Age;
    const updatedStatus = prompt("Health Status", current["Health Status"]) ?? current["Health Status"];
    const next = records.slice();
    next[idx] = { ...current, Animal: updatedAnimal, Age: updatedAge, "Health Status": updatedStatus };
    setRecords(next);
    notify.info(`Animal ${updatedAnimal} updated successfully!`);
  }, [records, setRecords, notify]);

  const { t } = useI18n();
  return (
    <div>
      <h2>{t('animalRecords')}</h2>
      <form onSubmit={handleAdd} className="form-inline">
        <input name="ID" placeholder="ID (optional)" value={form.ID} onChange={handleChange} />
        <input name="Animal" placeholder="Animal" value={form.Animal} onChange={handleChange} required />
        <input name="Age" placeholder="Age" value={form.Age} onChange={handleChange} required />
        <input name="Health Status" placeholder="Health Status" value={form["Health Status"]} onChange={handleChange} required />
        <button type="submit">Add</button>
      </form>
      <AdvancedDataTable 
        columns={columns} 
        data={records} 
        onEdit={handleEdit} 
        onDelete={handleDelete}
        searchable={true}
        sortable={true}
        pagination={true}
        pageSize={5}
      />
    </div>
  );
}

export default AnimalRecords;
