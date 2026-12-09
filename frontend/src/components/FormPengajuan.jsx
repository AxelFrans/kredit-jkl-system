import React, { useState } from 'react';
import { savePengajuan as submitPengajuanApi } from '../service/pengajuan';

export default function FormPengajuan({ onSuccessSubmit }) {
  const [formData, setFormData] = useState({
    namaKonsumen: '',
    nik: '',
    tanggalLahir: '',
    statusPerkawinan: 'Lajang',
    namaPasangan: '',
    nikPasangan: '',
    dealer: 'Honda Maju Motor Jakarta',
    merkKendaraan: 'Honda',
    modelKendaraan: 'HR-V',
    tipeKendaraan: '1.5 SE CVT',
    warnaKendaraan: 'Hitam',
    hargaKendaraan: 380000000,
    asuransi: 'Comprehensive (All Risk)',
    downPayment: 76000000,
    lamaKreditBulan: 36,
    angsuranPerBulan: 10450000,
    dokumenKtpUrl: 'ktp_preview.pdf',
    dokumenKkUrl: 'kk_preview.pdf',
    dokumenBuktiBayarUrl: 'tanda_jadi_preview.pdf',
    dokumenFormPengajuanUrl: 'form_pengajuan.pdf',
    createdBy: 'Budi Santoso (Marketing)'
  });

  const [uploadedFiles, setUploadedFiles] = useState({
    ktp: 'ktp_konsumen.pdf',
    kk: 'kartu_keluarga.pdf',
    buktiBayar: 'bukti_tanda_jadi.pdf',
    form: 'form_pengajuan_signed.pdf'
  });

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const calculateInstallment = (harga, dp, bulan) => {
    const pokokHutang = Math.max(0, harga - dp);
    const bungaTahunan = 0.085;
    const totalBunga = pokokHutang * (bungaTahunan * (bulan / 12));
    const totalHutang = pokokHutang + totalBunga;
    return Math.round(totalHutang / bulan);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let updated = { ...formData, [name]: value };

    if (name === 'hargaKendaraan' || name === 'downPayment' || name === 'lamaKreditBulan') {
      const harga = name === 'hargaKendaraan' ? Number(value) : Number(formData.hargaKendaraan);
      const dp = name === 'downPayment' ? Number(value) : Number(formData.downPayment);
      const bulan = name === 'lamaKreditBulan' ? Number(value) : Number(formData.lamaKreditBulan);
      updated.angsuranPerBulan = calculateInstallment(harga, dp, bulan);
    }

    setFormData(updated);
  };

  const handleFileUpload = (field, e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFiles(prev => ({ ...prev, [field]: file.name }));
      setFormData(prev => ({ ...prev, [`dokumen${field.charAt(0).toUpperCase() + field.slice(1)}Url`]: file.name }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.nik.length !== 16) {
      setAlert({ type: 'error', message: 'NIK harus berjumlah 16 digit angka.' });
      return;
    }

    if (formData.statusPerkawinan === 'Menikah' && (!formData.namaPasangan || !formData.nikPasangan)) {
      setAlert({ type: 'error', message: 'Untuk status Menikah, Data Pasangan (Nama & NIK) wajib diisi.' });
      return;
    }

    try {
      setLoading(true);
      const result = await submitPengajuanApi(formData);
      setAlert({
        type: 'success',
        message: `Pengajuan berhasil dikirim dengan Nomor Pengajuan: ${result.nomorPengajuan}. Menunggu approval atasan.`
      });
      if (onSuccessSubmit) {
        onSuccessSubmit(result);
      }
    } catch (err) {
      setAlert({ type: 'error', message: 'Gagal mengirim pengajuan kredit. Silakan periksa kembali data Anda.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: '24px auto' }}>
      <div style={{ marginBottom: '20px', borderBottom: '1px solid #dee2e6', paddingBottom: '12px' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#212529', marginBottom: '4px' }}>
          Form Pengajuan Kredit Kendaraan
        </h1>
        <p style={{ color: '#6c757d', fontSize: '0.9rem' }}>
          Input data pengajuan kredit kendaraan bermotor oleh Marketing
        </p>
      </div>

      {alert && (
        <div style={{
          padding: '12px 16px',
          borderRadius: '4px',
          marginBottom: '20px',
          backgroundColor: alert.type === 'success' ? '#d1e7dd' : '#f8d7da',
          border: `1px solid ${alert.type === 'success' ? '#badbcc' : '#f5c2c7'}`,
          color: alert.type === 'success' ? '#0f5132' : '#842029',
          fontSize: '0.9rem',
          fontWeight: 500
        }}>
          {alert.message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0d6efd', marginBottom: '16px', borderBottom: '1px solid #dee2e6', paddingBottom: '8px' }}>
            1. Data Konsumen
          </h2>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Nama Lengkap Konsumen <span className="req">*</span></label>
              <input
                type="text"
                name="namaKonsumen"
                required
                className="form-control"
                placeholder="Nama sesuai KTP"
                value={formData.namaKonsumen}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Nomor Induk Kependudukan (NIK) <span className="req">*</span></label>
              <input
                type="text"
                name="nik"
                required
                maxLength={16}
                className="form-control"
                placeholder="16 digit NIK"
                value={formData.nik}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Tanggal Lahir <span className="req">*</span></label>
              <input
                type="date"
                name="tanggalLahir"
                required
                className="form-control"
                value={formData.tanggalLahir}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Status Perkawinan <span className="req">*</span></label>
              <select
                name="statusPerkawinan"
                className="form-control"
                value={formData.statusPerkawinan}
                onChange={handleChange}
              >
                <option value="Lajang">Lajang</option>
                <option value="Menikah">Menikah</option>
                <option value="Cerai">Cerai</option>
              </select>
            </div>
          </div>

          {formData.statusPerkawinan === 'Menikah' && (
            <div style={{
              backgroundColor: '#f8f9fa',
              border: '1px solid #dee2e6',
              borderRadius: '4px',
              padding: '14px',
              marginTop: '8px'
            }}>
              <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0d6efd', marginBottom: '10px' }}>
                Data Pasangan (Wajib untuk Status Menikah)
              </div>
              <div className="grid-2">
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Nama Pasangan <span className="req">*</span></label>
                  <input
                    type="text"
                    name="namaPasangan"
                    className="form-control"
                    placeholder="Nama suami / istri"
                    value={formData.namaPasangan}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">NIK Pasangan <span className="req">*</span></label>
                  <input
                    type="text"
                    name="nikPasangan"
                    maxLength={16}
                    className="form-control"
                    placeholder="16 digit NIK pasangan"
                    value={formData.nikPasangan}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0d6efd', marginBottom: '16px', borderBottom: '1px solid #dee2e6', paddingBottom: '8px' }}>
            2. Data Kendaraan
          </h2>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Nama Dealer <span className="req">*</span></label>
              <input
                type="text"
                name="dealer"
                required
                className="form-control"
                placeholder="Contoh: Honda Maju Motor"
                value={formData.dealer}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Merk Kendaraan <span className="req">*</span></label>
              <input
                type="text"
                name="merkKendaraan"
                required
                className="form-control"
                placeholder="Contoh: Honda / Toyota"
                value={formData.merkKendaraan}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid-3">
            <div className="form-group">
              <label className="form-label">Model Kendaraan <span className="req">*</span></label>
              <input
                type="text"
                name="modelKendaraan"
                required
                className="form-control"
                placeholder="Contoh: HR-V / Avanza"
                value={formData.modelKendaraan}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tipe Kendaraan <span className="req">*</span></label>
              <input
                type="text"
                name="tipeKendaraan"
                required
                className="form-control"
                placeholder="Contoh: 1.5 SE CVT"
                value={formData.tipeKendaraan}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Warna Kendaraan <span className="req">*</span></label>
              <input
                type="text"
                name="warnaKendaraan"
                required
                className="form-control"
                placeholder="Contoh: Hitam"
                value={formData.warnaKendaraan}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Harga Kendaraan (Rp) <span className="req">*</span></label>
            <input
              type="number"
              name="hargaKendaraan"
              required
              min="10000000"
              step="1000000"
              className="form-control"
              value={formData.hargaKendaraan}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0d6efd', marginBottom: '16px', borderBottom: '1px solid #dee2e6', paddingBottom: '8px' }}>
            3. Data Pinjaman
          </h2>

          <div className="grid-3">
            <div className="form-group">
              <label className="form-label">Asuransi <span className="req">*</span></label>
              <select
                name="asuransi"
                className="form-control"
                value={formData.asuransi}
                onChange={handleChange}
              >
                <option value="Comprehensive (All Risk)">Comprehensive (All Risk)</option>
                <option value="Total Loss Only (TLO)">Total Loss Only (TLO)</option>
                <option value="Kombinasi All Risk & TLO">Kombinasi All Risk & TLO</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Down Payment / DP (Rp) <span className="req">*</span></label>
              <input
                type="number"
                name="downPayment"
                required
                min="0"
                step="500000"
                className="form-control"
                value={formData.downPayment}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Lama Kredit / Tenor <span className="req">*</span></label>
              <select
                name="lamaKreditBulan"
                className="form-control"
                value={formData.lamaKreditBulan}
                onChange={handleChange}
              >
                <option value={12}>12 Bulan</option>
                <option value={24}>24 Bulan</option>
                <option value={36}>36 Bulan</option>
                <option value={48}>48 Bulan</option>
                <option value={60}>60 Bulan</option>
              </select>
            </div>
          </div>

          <div style={{
            backgroundColor: '#e7f1ff',
            border: '1px solid #b6d4fe',
            borderRadius: '4px',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: '#084298', fontWeight: 600, textTransform: 'uppercase' }}>
                Angsuran / Bulan:
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700, color: '#0a58ca' }}>
                Rp {Number(formData.angsuranPerBulan).toLocaleString('id-ID')}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#495057', marginTop: '2px' }}>
                Pokok Pembiayaan: Rp {(Number(formData.hargaKendaraan) - Number(formData.downPayment)).toLocaleString('id-ID')}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const val = calculateInstallment(Number(formData.hargaKendaraan), Number(formData.downPayment), Number(formData.lamaKreditBulan));
                setFormData(prev => ({ ...prev, angsuranPerBulan: val }));
              }}
              className="btn btn-secondary"
            >
              Hitung Ulang
            </button>
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0d6efd', marginBottom: '16px', borderBottom: '1px solid #dee2e6', paddingBottom: '8px' }}>
            4. Dokumen Pendukung
          </h2>

          <div className="grid-2">
            <div style={{ border: '1px solid #dee2e6', borderRadius: '4px', padding: '12px', backgroundColor: '#f8f9fa' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>KTP Konsumen</div>
              <input type="file" className="form-control" onChange={(e) => handleFileUpload('ktp', e)} />
              <div style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: '4px' }}>Berkas: {uploadedFiles.ktp}</div>
            </div>

            <div style={{ border: '1px solid #dee2e6', borderRadius: '4px', padding: '12px', backgroundColor: '#f8f9fa' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Kartu Keluarga</div>
              <input type="file" className="form-control" onChange={(e) => handleFileUpload('kk', e)} />
              <div style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: '4px' }}>Berkas: {uploadedFiles.kk}</div>
            </div>

            <div style={{ border: '1px solid #dee2e6', borderRadius: '4px', padding: '12px', backgroundColor: '#f8f9fa' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Bukti Bayar Tanda Jadi</div>
              <input type="file" className="form-control" onChange={(e) => handleFileUpload('buktiBayar', e)} />
              <div style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: '4px' }}>Berkas: {uploadedFiles.buktiBayar}</div>
            </div>

            <div style={{ border: '1px solid #dee2e6', borderRadius: '4px', padding: '12px', backgroundColor: '#f8f9fa' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>Form Aplikasi Pengajuan</div>
              <input type="file" className="form-control" onChange={(e) => handleFileUpload('form', e)} />
              <div style={{ fontSize: '0.75rem', color: '#6c757d', marginTop: '4px' }}>Berkas: {uploadedFiles.form}</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginBottom: '30px' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setFormData({
                namaKonsumen: '',
                nik: '',
                tanggalLahir: '',
                statusPerkawinan: 'Lajang',
                namaPasangan: '',
                nikPasangan: '',
                dealer: '',
                merkKendaraan: '',
                modelKendaraan: '',
                tipeKendaraan: '',
                warnaKendaraan: '',
                hargaKendaraan: 0,
                asuransi: 'Comprehensive (All Risk)',
                downPayment: 0,
                lamaKreditBulan: 12,
                angsuranPerBulan: 0,
                dokumenKtpUrl: null,
                dokumenKkUrl: null,
                dokumenBuktiBayarUrl: null,
                dokumenFormPengajuanUrl: null,
                createdBy: 'Marketing'
              });
            }}
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Menyimpan...' : 'Submit Pengajuan'}
          </button>
        </div>
      </form>
    </div>
  );
}
