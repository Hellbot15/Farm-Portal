import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
import FarmerDashboard from "./Pages/Farmer/FarmerDashboard";
import AnimalRecords from "./Pages/Farmer/AnimalRecords";
import MedicineLog from "./Pages/Farmer/MedicineLog";
import RegDashboard from "./Pages/Regulator/RegDashboard";
import Compliance from "./Pages/Regulator/ComplianceReports";
import VetDashboard from "./Pages/Veterinarian/VetDashboard";
import Prescriptions from "./Pages/Veterinarian/Prescription";
import Contact from "./Pages/Contact";
import "./Styles/global.css";
import "./Styles/dashboard.css";
import "./Styles/forms.css";
import "./Styles/components.css";
import { AuthProvider } from "./context/AuthContext";
import { I18nProvider } from "./i18n/i18n.jsx";
import { NotificationProvider } from "./components/NotificationSystem";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <I18nProvider>
      <AuthProvider>
        <NotificationProvider>
          <Router>
            <Navbar onToggleSidebar={handleToggleSidebar} />
            <div className="main-container">
              <Sidebar isOpen={isSidebarOpen} />
              <div className="content">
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
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/" element={<h2>Welcome to Farm Portal 🚜</h2>} />
                </Routes>
              </div>
            </div>
          </Router>
        </NotificationProvider>
      </AuthProvider>
    </I18nProvider>
  );
}

export default App;


