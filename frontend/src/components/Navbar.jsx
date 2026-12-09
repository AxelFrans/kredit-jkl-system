import React from 'react';

export default function Navbar({ activeTab, setActiveTab }) {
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

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setActiveTab('form')}
            className={`btn ${activeTab === 'form' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Input Pengajuan
          </button>
          <button
            onClick={() => setActiveTab('approval')}
            className={`btn ${activeTab === 'approval' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Approval Atasan
          </button>
        </div>
      </div>
    </header>
  );
}
