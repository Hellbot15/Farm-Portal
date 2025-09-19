import React from "react";

function DashBoardCard({ title, value }) {
  return (
    <div className="dashboard-card">
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}

export default DashBoardCard;
