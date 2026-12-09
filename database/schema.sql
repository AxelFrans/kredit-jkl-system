CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    nama_lengkap VARCHAR(100) NOT NULL,
    role VARCHAR(30) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pengajuan_kredit (
    id BIGSERIAL PRIMARY KEY,
    nomor_pengajuan VARCHAR(30) UNIQUE NOT NULL,
    
    nama_konsumen VARCHAR(100) NOT NULL,
    nik VARCHAR(16) NOT NULL,
    tanggal_lahir DATE NOT NULL,
    status_perkawinan VARCHAR(20) NOT NULL,
    nama_pasangan VARCHAR(100),
    nik_pasangan VARCHAR(16),
    
    dealer VARCHAR(100) NOT NULL,
    merk_kendaraan VARCHAR(50) NOT NULL,
    model_kendaraan VARCHAR(100) NOT NULL,
    tipe_kendaraan VARCHAR(50) NOT NULL,
    warna_kendaraan VARCHAR(30) NOT NULL,
    harga_kendaraan NUMERIC(15,2) NOT NULL,
    
    asuransi VARCHAR(50) NOT NULL,
    down_payment NUMERIC(15,2) NOT NULL,
    lama_kredit_bulan INT NOT NULL,
    angsuran_per_bulan NUMERIC(15,2) NOT NULL,
    
    dokumen_ktp_url VARCHAR(255),
    dokumen_kk_url VARCHAR(255),
    dokumen_bukti_bayar_url VARCHAR(255),
    dokumen_form_pengajuan_url VARCHAR(255),
    dokumen_ttd_kontrak_url VARCHAR(255),
    
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING_APPROVAL',
    created_by VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE approval_history (
    id BIGSERIAL PRIMARY KEY,
    pengajuan_id BIGINT NOT NULL REFERENCES pengajuan_kredit(id) ON DELETE CASCADE,
    approver_username VARCHAR(50) NOT NULL,
    approver_nama VARCHAR(100) NOT NULL,
    keputusan VARCHAR(20) NOT NULL,
    catatan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pengajuan_status ON pengajuan_kredit(status);
CREATE INDEX idx_pengajuan_nik ON pengajuan_kredit(nik);
CREATE INDEX idx_pengajuan_no ON pengajuan_kredit(nomor_pengajuan);

INSERT INTO users (username, nama_lengkap, role, email) VALUES
('marketing1', 'Budi Santoso', 'MARKETING', 'budi.santoso@jkl-kredit.co.id'),
('atasan1', 'Siti Rahmawati', 'ATASAN_MARKETING', 'siti.rahmawati@jkl-kredit.co.id'),
('admin1', 'Rian Hidayat', 'ADMIN_BACKOFFICE', 'rian.hidayat@jkl-kredit.co.id');
