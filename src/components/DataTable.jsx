import React from "react";

function DataTable({ columns, data, onEdit, onDelete }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map((col, idx) => (
            <th key={idx}>{col}</th>
          ))}
          {(onEdit || onDelete) && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx}>
            {columns.map((col, cidx) => (
              <td key={cidx}>{row[col]}</td>
            ))}
            {(onEdit || onDelete) && (
              <td>
                {onEdit && (
                  <button onClick={() => onEdit(idx)} style={{ marginRight: 6 }}>Edit</button>
                )}
                {onDelete && (
                  <button onClick={() => onDelete(idx)}>Delete</button>
                )}
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;
