import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./component/Navbar";
import PengajuanPage from "./pages/PengajuanPage";
import DashboardApprovalPage from "./pages/DashboardApprovalPage";
import LoginPage from "./pages/LoginPage";

export default function RouterComponent() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />

        <main className="container" style={{ flex: 1, paddingBottom: '40px' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/pengajuan" replace />} />
            <Route path="/pengajuan" element={<PengajuanPage />} />
            <Route path="/approval" element={<DashboardApprovalPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="*" element={<Navigate to="/pengajuan" replace />} />
          </Routes>
        </main>

        <footer style={{
          borderTop: '1px solid #dee2e6',
          padding: '20px 0',
          backgroundColor: '#ffffff',
          textAlign: 'center',
          fontSize: '0.825rem',
          color: '#6c757d'
        }}>
          <div className="container">
            PT. JKL Multifinance Indonesia • Sistem Informasi Pembiayaan Kendaraan Bermotor
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}
