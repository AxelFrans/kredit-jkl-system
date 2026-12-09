import React, { useState, useEffect } from 'react';
import { fetchAllPengajuan as fetchPengajuanList } from '../service/pengajuan';
import { saveApproval as submitApprovalApi } from '../service/approval';

export default function DashboardApproval() {
  const [submissions, setSubmissions] = useState([]);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [approvalNotes, setApprovalNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchPengajuanList(filterStatus);
      setSubmissions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filterStatus]);

  const handleApproval = async (decision) => {
    if (!selectedItem) return;
    setActionLoading(true);
    try {
      await submitApprovalApi(selectedItem.id, {
        approverUsername: 'atasan1',
        approverNama: 'Siti Rahmawati (Atasan Marketing)',
        keputusan: decision,
        catatan: approvalNotes || (decision === 'APPROVE' ? 'Disetujui, dokumen memenuhi syarat.' : 'Ditolak, profil risiko tidak sesuai.')
      });
      setSelectedItem(null);
      setApprovalNotes('');
      await loadData();
    } catch (err) {
      alert('Gagal memproses approval: ' + err.message);
    } finally {
      setActionLoading(false);
    }
  };

  const filteredItems = submissions.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item.namaKonsumen.toLowerCase().includes(term) ||
      item.nomorPengajuan.toLowerCase().includes(term) ||
      item.nik.includes(term)
    );
  });

  const countPending = submissions.filter((i) => i.status === 'PENDING_APPROVAL').length;
  const countApproved = submissions.filter((i) => i.status === 'APPROVED').length;
  const countRejected = submissions.filter((i) => i.status === 'REJECTED').length;

  const renderStatusBadge = (status) => {
    switch (status) {
      case 'PENDING_APPROVAL':
        return <span className="badge badge-pending">Pending Approval</span>;
      case 'APPROVED':
        return <span className="badge badge-approved">Disetujui</span>;
      case 'REJECTED':
        return <span className="badge badge-rejected">Ditolak</span>;
      default:
        return <span className="badge badge-blue">{status}</span>;
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '24px auto' }}>
      <div style={{ marginBottom: '20px', borderBottom: '1px solid #dee2e6', paddingBottom: '12px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#212529', marginBottom: '4px' }}>
          Approval Pengajuan Kredit
        </h1>
        <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>
          Daftar pengajuan kredit kendaraan untuk ditinjau oleh Atasan Marketing
        </p>
      </div>

      <div className="grid-4" style={{ marginBottom: '20px' }}>
        <div className="card" style={{ marginBottom: 0, padding: '16px' }}>
          <div style={{ fontSize: '0.8rem', color: '#6c757d', marginBottom: '4px' }}>Total Pengajuan</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#212529' }}>{submissions.length}</div>
        </div>

        <div className="card" style={{ marginBottom: 0, padding: '16px', borderTop: '3px solid #ffc107' }}>
          <div style={{ fontSize: '0.8rem', color: '#664d03', marginBottom: '4px' }}>Pending Approval</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#664d03' }}>{countPending}</div>
        </div>

        <div className="card" style={{ marginBottom: 0, padding: '16px', borderTop: '3px solid #198754' }}>
          <div style={{ fontSize: '0.8rem', color: '#0f5132', marginBottom: '4px' }}>Disetujui</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#0f5132' }}>{countApproved}</div>
        </div>

        <div className="card" style={{ marginBottom: 0, padding: '16px', borderTop: '3px solid #dc3545' }}>
          <div style={{ fontSize: '0.8rem', color: '#842029', marginBottom: '4px' }}>Ditolak</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#842029' }}>{countRejected}</div>
        </div>
      </div>

      <div className="card" style={{ padding: '14px 16px', marginBottom: '20px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div style={{ flex: 1, minWidth: '240px' }}>
            <input
              type="text"
              className="form-control"
              placeholder="Cari nomor pengajuan, nama konsumen, atau NIK..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.85rem', color: '#495057', fontWeight: 500 }}>Filter Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="form-control"
              style={{ width: 'auto', padding: '6px 12px', fontSize: '0.85rem' }}
            >
              <option value="ALL">Semua</option>
              <option value="PENDING_APPROVAL">Pending Approval</option>
              <option value="APPROVED">Disetujui</option>
              <option value="REJECTED">Ditolak</option>
            </select>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6', color: '#495057' }}>
                <th style={{ padding: '12px 16px', fontWeight: 600 }}>No. Pengajuan</th>
                <th style={{ padding: '12px 16px', fontWeight: 600 }}>Konsumen</th>
                <th style={{ padding: '12px 16px', fontWeight: 600 }}>Kendaraan</th>
                <th style={{ padding: '12px 16px', fontWeight: 600 }}>DP / Tenor</th>
                <th style={{ padding: '12px 16px', fontWeight: 600 }}>Angsuran/Bln</th>
                <th style={{ padding: '12px 16px', fontWeight: 600 }}>Status</th>
                <th style={{ padding: '12px 16px', fontWeight: 600, textAlign: 'center' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '30px', color: '#6c757d' }}>
                    Memuat data...
                  </td>
                </tr>
              ) : filteredItems.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '30px', color: '#6c757d' }}>
                    Tidak ada data pengajuan kredit.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    style={{ borderBottom: '1px solid #dee2e6' }}
                  >
                    <td style={{ padding: '12px 16px', fontWeight: 600, color: '#0d6efd' }}>
                      {item.nomorPengajuan}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ fontWeight: 600 }}>{item.namaKonsumen}</div>
                      <div style={{ fontSize: '0.75rem', color: '#6c757d' }}>NIK: {item.nik}</div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div>{item.merkKendaraan} {item.modelKendaraan}</div>
                      <div style={{ fontSize: '0.75rem', color: '#6c757d' }}>{item.dealer}</div>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <div>Rp {Number(item.downPayment).toLocaleString('id-ID')}</div>
                      <div style={{ fontSize: '0.75rem', color: '#6c757d' }}>{item.lamaKreditBulan} Bulan</div>
                    </td>
                    <td style={{ padding: '12px 16px', fontWeight: 600 }}>
                      Rp {Number(item.angsuranPerBulan).toLocaleString('id-ID')}
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      {renderStatusBadge(item.status)}
                    </td>
                    <td style={{ padding: '12px 16px', textAlign: 'center' }}>
                      <button
                        onClick={() => setSelectedItem(item)}
                        className="btn btn-secondary"
                        style={{ padding: '4px 12px', fontSize: '0.8rem' }}
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* =================================================================================================================================== */}


      {selectedItem && (
        <div className="modal-backdrop">
          <div className="modal-content">
            <div className="modal-header">
              <div>
                <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#212529' }}>
                  Detail Pengajuan Kredit
                </div>
                <div style={{ fontSize: '0.8rem', color: '#6c757d' }}>
                  No: {selectedItem.nomorPengajuan} • Petugas: {selectedItem.createdBy}
                </div>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#6c757d' }}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Status Saat Ini:</span>
                {renderStatusBadge(selectedItem.status)}
              </div>

              <div style={{ border: '1px solid #dee2e6', borderRadius: '4px', padding: '12px', marginBottom: '12px', backgroundColor: '#f8f9fa' }}>
                <div style={{ fontWeight: 700, color: '#0d6efd', marginBottom: '8px', fontSize: '0.875rem' }}>
                  Data Konsumen
                </div>
                <div className="grid-2" style={{ fontSize: '0.85rem' }}>
                  <div><strong>Nama:</strong> {selectedItem.namaKonsumen}</div>
                  <div><strong>NIK:</strong> {selectedItem.nik}</div>
                  <div><strong>Tanggal Lahir:</strong> {selectedItem.tanggalLahir}</div>
                  <div><strong>Status:</strong> {selectedItem.statusPerkawinan}</div>
                  {selectedItem.statusPerkawinan === 'Menikah' && (
                    <>
                      <div><strong>Nama Pasangan:</strong> {selectedItem.namaPasangan || '-'}</div>
                      <div><strong>NIK Pasangan:</strong> {selectedItem.nikPasangan || '-'}</div>
                    </>
                  )}
                </div>
              </div>

              <div style={{ border: '1px solid #dee2e6', borderRadius: '4px', padding: '12px', marginBottom: '12px', backgroundColor: '#f8f9fa' }}>
                <div style={{ fontWeight: 700, color: '#0d6efd', marginBottom: '8px', fontSize: '0.875rem' }}>
                  Data Kendaraan
                </div>
                <div className="grid-2" style={{ fontSize: '0.85rem' }}>
                  <div><strong>Dealer:</strong> {selectedItem.dealer}</div>
                  <div><strong>Unit:</strong> {selectedItem.merkKendaraan} {selectedItem.modelKendaraan}</div>
                  <div><strong>Tipe & Warna:</strong> {selectedItem.tipeKendaraan} ({selectedItem.warnaKendaraan})</div>
                  <div><strong>Harga OTR:</strong> Rp {Number(selectedItem.hargaKendaraan).toLocaleString('id-ID')}</div>
                </div>
              </div>

              <div style={{ border: '1px solid #dee2e6', borderRadius: '4px', padding: '12px', marginBottom: '12px', backgroundColor: '#f8f9fa' }}>
                <div style={{ fontWeight: 700, color: '#0d6efd', marginBottom: '8px', fontSize: '0.875rem' }}>
                  Data Pembiayaan
                </div>
                <div className="grid-2" style={{ fontSize: '0.85rem' }}>
                  <div><strong>Asuransi:</strong> {selectedItem.asuransi}</div>
                  <div><strong>Down Payment (DP):</strong> Rp {Number(selectedItem.downPayment).toLocaleString('id-ID')}</div>
                  <div><strong>Tenor:</strong> {selectedItem.lamaKreditBulan} Bulan</div>
                  <div><strong>Angsuran / Bulan:</strong> <span style={{ color: '#0d6efd', fontWeight: 700 }}>Rp {Number(selectedItem.angsuranPerBulan).toLocaleString('id-ID')}</span></div>
                </div>
              </div>

              <div style={{ border: '1px solid #dee2e6', borderRadius: '4px', padding: '12px', marginBottom: '14px', backgroundColor: '#f8f9fa' }}>
                <div style={{ fontWeight: 700, color: '#0d6efd', marginBottom: '8px', fontSize: '0.875rem' }}>
                  Berkas Dokumen
                </div>
                <div className="grid-2" style={{ fontSize: '0.825rem' }}>
                  <div>KTP: {selectedItem.dokumenKtpUrl || 'Terlampir'}</div>
                  <div>Kartu Keluarga: {selectedItem.dokumenKkUrl || 'Terlampir'}</div>
                  <div>Bukti Tanda Jadi: {selectedItem.dokumenBuktiBayarUrl || 'Terlampir'}</div>
                  <div>Form Pengajuan: {selectedItem.dokumenFormPengajuanUrl || 'Terlampir'}</div>
                </div>
              </div>

              {selectedItem.status === 'PENDING_APPROVAL' && (
                <div>
                  <label className="form-label">Catatan Review Atasan:</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    placeholder="Masukkan alasan persetujuan atau alasan penolakan..."
                    value={approvalNotes}
                    onChange={(e) => setApprovalNotes(e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSelectedItem(null)}
              >
                Tutup
              </button>

              {selectedItem.status === 'PENDING_APPROVAL' && (
                <>
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleApproval('REJECT')}
                    className="btn btn-danger"
                  >
                    Tolak Pengajuan
                  </button>
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleApproval('APPROVE')}
                    className="btn btn-success"
                  >
                    Setujui Pengajuan
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
