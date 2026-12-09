const STORAGE_KEY = 'jkl_pengajuan_data';

export const initialMockData = [
  {
    id: 1,
    nomorPengajuan: 'CRD-20261021-001',
    namaKonsumen: 'Ahmad Fauzi',
    nik: '3201123456780001',
    tanggalLahir: '1992-05-14',
    statusPerkawinan: 'Menikah',
    namaPasangan: 'Dewi Lestari',
    nikPasangan: '3201123456780002',
    dealer: 'Honda Maju Motor Jakarta',
    merkKendaraan: 'Honda',
    modelKendaraan: 'HR-V',
    tipeKendaraan: '1.5 SE CVT',
    warnaKendaraan: 'Platinum White Pearl',
    hargaKendaraan: 415000000,
    asuransi: 'Comprehensive (All Risk)',
    downPayment: 83000000,
    lamaKreditBulan: 36,
    angsuranPerBulan: 11450000,
    dokumenKtpUrl: 'ktp_ahmad_fauzi.pdf',
    dokumenKkUrl: 'kk_ahmad_fauzi.pdf',
    dokumenBuktiBayarUrl: 'bukti_tanda_jadi_001.pdf',
    dokumenFormPengajuanUrl: 'form_pengajuan_001.pdf',
    dokumenTtdKontrakUrl: null,
    status: 'PENDING_APPROVAL',
    createdBy: 'Budi Santoso (Marketing)',
    createdAt: '2026-10-21T08:30:00'
  },
  {
    id: 2,
    nomorPengajuan: 'CRD-20261020-002',
    namaKonsumen: 'Rina Kurniawati',
    nik: '3174987654320005',
    tanggalLahir: '1996-11-20',
    statusPerkawinan: 'Lajang',
    namaPasangan: '',
    nikPasangan: '',
    dealer: 'Toyota Auto2000 Cilandak',
    merkKendaraan: 'Toyota',
    modelKendaraan: 'Yaris Cross',
    tipeKendaraan: '1.5 S HV CVT TSS',
    warnaKendaraan: 'Attitude Black Mica',
    hargaKendaraan: 440000000,
    asuransi: 'All Risk + Flood',
    downPayment: 88000000,
    lamaKreditBulan: 48,
    angsuranPerBulan: 9680000,
    dokumenKtpUrl: 'ktp_rina.pdf',
    dokumenKkUrl: 'kk_rina.pdf',
    dokumenBuktiBayarUrl: 'bukti_bayar_rina.pdf',
    dokumenFormPengajuanUrl: 'form_rina.pdf',
    dokumenTtdKontrakUrl: null,
    status: 'APPROVED',
    createdBy: 'Budi Santoso (Marketing)',
    createdAt: '2026-10-20T14:15:00'
  }
];

export const getStoredData = () => {
  const local = localStorage.getItem(STORAGE_KEY);
  if (!local) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialMockData));
    return initialMockData;
  }
  try {
    return JSON.parse(local);
  } catch {
    return initialMockData;
  }
};

export const saveStoredData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
