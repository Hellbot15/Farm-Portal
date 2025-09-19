import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import FarmerDashboard from "./Pages/Farmer/FarmerDashboard";
import AnimalRecords from "./Pages/Farmer/AnimalRecords";
import MedicineLog from "./Pages/Farmer/MedicineLog";
import RegDashboard from "./Pages/Regulator/RegDashboard";
import Compliance from "./Pages/Regulator/Compliance";
import VetDashboard from "./Pages/Veterinarian/VetDashboard";
import Prescriptions from "./Pages/Veterinarian/Prescriptions";
import "./Styles/global.css";

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar />
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/farmer" element={<FarmerDashboard />} />
            <Route path="/farmer/animals" element={<AnimalRecords />} />
            <Route path="/farmer/medicines" element={<MedicineLog />} />
            <Route path="/regulator" element={<RegDashboard />} />
            <Route path="/regulator/compliance" element={<Compliance />} />
            <Route path="/veterinarian" element={<VetDashboard />} />
            <Route path="/veterinarian/prescriptions" element={<Prescriptions />} />
            <Route path="/" element={<h2>Welcome to Farm Portal 🚜</h2>} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
