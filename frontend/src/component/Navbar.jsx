import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { postLogout } from '../service/login';

export default function Navbar() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem('auth');

  const handleLogout = () => {
    postLogout();
    navigate('/login');
  };

  return (
    <header style={{
      backgroundColor: '#ffffff',
      borderBottom: '2px solid #0d6efd',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '64px',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: '1.2rem', color: '#0d6efd' }}>
            PT. JKL MULTIFINANCE
          </div>
          <div style={{ fontSize: '0.75rem', color: '#6c757d' }}>
            Sistem Informasi Pengajuan & Approval Kredit
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <NavLink
            to="/pengajuan"
            className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
            style={{ textDecoration: 'none' }}
          >
            Input Pengajuan
          </NavLink>
          <NavLink
            to="/approval"
            className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
            style={{ textDecoration: 'none' }}
          >
            Approval Atasan
          </NavLink>
          {token && (
            <button
              onClick={handleLogout}
              className="btn btn-secondary"
              style={{ fontSize: '0.8rem', color: '#dc3545' }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
