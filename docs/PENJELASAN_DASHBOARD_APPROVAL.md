# Panduan & Penjelasan Komprehensif `DashboardApproval.jsx`
> Dokumen ini disusun untuk **Junior Developer** agar dapat memahami arsitektur, teknik pemrograman React modern, serta **urutan langkah demi langkah (*mental model*)** dalam membangun komponen dashboard ini dari nol.

---

## 📌 Daftar Isi
1. [Apa Fungsi Komponen Ini? (High-Level Overview)](#1-apa-fungsi-komponen-ini)
2. [Urutan Berpikir & Pembuatan Kode (Step-by-Step Construction Order)](#2-urutan-berpikir--pembuatan-kode)
3. [Teknik-Teknik Khusus yang Digunakan](#3-teknik-teknik-khusus-yang-digunakan)
4. [Bedah Kode Baris demi Baris (Code Anatomy)](#4-bedah-kode-baris-demi-baris)
5. [Tips & Kesalahan Umum Junior Developer](#5-tips--kesalahan-umum-junior-developer)

---

## 1. Apa Fungsi Komponen Ini?

File [`DashboardApproval.jsx`](../frontend/src/components/DashboardApproval.jsx) adalah halaman antarmuka kerja (*workbench*) bagi **Atasan Marketing / Komite Kredit**. 

Fungsi utamanya:
1. **Monitoring KPI**: Melihat ringkasan metrik (Total, Pending, Disetujui, Ditolak).
2. **Filtering & Searching**: Memfilter status kredit dan mencari berdasarkan nama, nomor kontrak, atau NIK.
3. **Penyajian Data Tabular**: Menampilkan antrean pengajuan dalam bentuk tabel yang rapi.
4. **Modal Detail & Audit**: Membuka popup detail pengajuan lengkap beserta data pasangan, kendaraan, dan dokumen.
5. **Eksekusi Keputusan (*Action*)**: Memberikan keputusan `APPROVE` atau `REJECT` disertai catatan evaluasi.

---

## 2. Urutan Berpikir & Pembuatan Kode
*(Jika Anda seorang Junior Developer yang diminta membuat file ini dari nol, buatlah dengan urutan berikut!)*

```
[Langkah 1: Kerangka Komponen]
       │
[Langkah 2: Tentukan State Utama (Data)]
       │
[Langkah 3: Fetching Data dari API (useEffect)]
       │
[Langkah 4: Render Tabel & Tampilkan Data Sederhana]
       │
[Langkah 5: Buat Kartu Ringkasan (KPI Stats)]
       │
[Langkah 6: Tambahkan Fitur Search & Filter Dropdown]
       │
[Langkah 7: Buat Modal Popup Detail (selectedItem)]
       │
[Langkah 8: Hubungkan Aksi Approve / Reject]
```

---

### Langkah 1: Buat Kerangka Komponen (Boilerplate)
Mulailah dari struktur paling dasar agar komponen bisa di-render oleh React tanpa error.

```jsx
import React from 'react';

export default function DashboardApproval() {
  return (
    <div style={{ maxWidth: '1100px', margin: '24px auto' }}>
      <h1>Approval Pengajuan Kredit</h1>
    </div>
  );
}
```

---

### Langkah 2: Tentukan State Utama
Tanyakan pada diri Anda: *"Data apa saja yang berubah-ubah di layar ini?"*
- Data pengajuan dari server: `submissions` (array)
- Status loading saat memuat data: `loading` (boolean)

```jsx
const [submissions, setSubmissions] = useState([]);
const [loading, setLoading] = useState(false);
```

---

### Langkah 3: Ambil Data dari API (`loadData` & `useEffect`)
Buat fungsi asynchronous untuk mengambil data dari backend, lalu jalankan otomatis saat halaman pertama dibuka (`useEffect` dengan dependency array).

```jsx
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
```

---

### Langkah 4: Render Tabel & Data Sederhana
Tampilkan data yang sudah masuk ke state ke dalam tag `<table>` menggunakan fungsi `.map()`. Tambahkan helper kecil seperti `renderStatusBadge` agar badge status memiliki warna berbeda.

```jsx
<tbody>
  {submissions.map((item) => (
    <tr key={item.id}>
      <td>{item.nomorPengajuan}</td>
      <td>{item.namaKonsumen}</td>
      <td>{item.status}</td>
      <td>
        <button onClick={() => setSelectedItem(item)}>Review</button>
      </td>
    </tr>
  ))}
</tbody>
```

---

### Langkah 5: Buat Kartu Ringkasan (KPI Cards)
Hitung berapa yang pending, approved, dan rejected langsung dari state `submissions`. Tidak perlu membuat state baru, cukup hitung secara dinamis:

```jsx
const countPending = submissions.filter((i) => i.status === 'PENDING_APPROVAL').length;
const countApproved = submissions.filter((i) => i.status === 'APPROVED').length;
const countRejected = submissions.filter((i) => i.status === 'REJECTED').length;
```

---

### Langkah 6: Tambahkan Search Bar & Filter Dropdown
1. Buat state `searchTerm` dan `filterStatus`.
2. Buat input form yang terhubung dengan state (*controlled component*).
3. Buat variabel `filteredItems` yang menyaring `submissions` berdasarkan `searchTerm`. Tabel sekarang me-looping `filteredItems`, bukan `submissions` mentah.

---

### Langkah 7: Buat Modal Popup Detail
1. Buat state `selectedItem` (awalnya `null`).
2. Ketika tombol "Review" diklik, simpan objek baris tersebut: `onClick={() => setSelectedItem(item)}`.
3. Gunakan *conditional rendering*: Jika `selectedItem` tidak null, tampilkan modal backdrop dan card detailnya.
4. Buat tombol silang / tutup yang menjalankan `setSelectedItem(null)`.

---

### Langkah 8: Buat Form Keputusan & Kirim ke Backend
1. Buat state `approvalNotes` (catatan teks) dan `actionLoading` (status loading tombol approve/reject).
2. Buat fungsi `handleApproval(decision)`:
   - Kirim payload ke `submitApprovalApi`.
   - Reset form & tutup modal (`setSelectedItem(null)`).
   - Muat ulang data terbaru (`await loadData()`).

---

## 3. Teknik-Teknik Khusus yang Digunakan

### A. Derived State (State Turunan)
> **Prinsip Utama React:** *"Jangan simpan di state apa pun yang bisa dihitung langsung dari state yang sudah ada."*

Junior sering tergoda membuat state terpisah:
```jsx
// ❌ CONTOH KURANG BAIK (Anti-Pattern):
const [pendingCount, setPendingCount] = useState(0);
// Anda harus repot mengupdate pendingCount manual setiap kali submissions berubah!
```

**Teknik yang dipakai di file ini (Best Practice):**
```jsx
//  BENAR: Dihitung langsung setiap kali render!
const countPending = submissions.filter((i) => i.status === 'PENDING_APPROVAL').length;
const filteredItems = submissions.filter((item) => {
  const term = searchTerm.toLowerCase();
  return item.namaKonsumen.toLowerCase().includes(term) || item.nomorPengajuan.toLowerCase().includes(term);
});
```

---

### B. Conditional Rendering (Rendering Bersyarat)
Komponen ini menggunakan berbagai variasi rendering bersyarat:
1. **Ternary Operator Bertingkat untuk Tabel:**
   ```jsx
   {loading ? (
     <LoadingRow />
   ) : filteredItems.length === 0 ? (
     <EmptyRow />
   ) : (
     filteredItems.map(...)
   )}
   ```
2. **Short-Circuit (`&&`) untuk Elemen Opsional:**
   - Modal hanya muncul jika ada item yang dipilih: `{selectedItem && <Modal />}`.
   - Kolom Pasangan hanya muncul jika status menikah:
     ```jsx
     {selectedItem.statusPerkawinan === 'Menikah' && (
       <div>Nama Pasangan: {selectedItem.namaPasangan}</div>
     )}
     ```
   - Tombol Setujui/Tolak hanya muncul jika status masih `PENDING_APPROVAL`.

---

### C. Controlled Component
Input text dan textarea dikontrol penuh oleh React:
```jsx
<input
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
```

---

### D. Formatting Tanpa External Library
Untuk memformat uang Rupiah, file ini menggunakan built-in JavaScript API:
```javascript
Number(item.hargaKendaraan).toLocaleString('id-ID')
// Output: 415000000 -> "415.000.000"
```
Ini jauh lebih ringan dibanding mengimpor library berat seperti `moment.js` atau `numeral.js`.

---

## 4. Bedah Kode Baris demi Baris

| Baris | Blok Kode | Fungsi & Penjelasan |
|---|---|---|
| **L5 - L11** | Deklarasi `useState` | Menyiapkan 6 state penting: `submissions` (data), `filterStatus` (filter server), `searchTerm` (filter lokal), `selectedItem` (modal), `approvalNotes` (input catatan), `loading` & `actionLoading` (UX loader). |
| **L13 - L27** | `loadData` & `useEffect` | Mengambil data dari backend. Dependency `[filterStatus]` memastikan data di-fetch ulang setiap kali dropdown filter berubah. |
| **L29 - L47** | `handleApproval` | Fungsi untuk mengirim persetujuan atau penolakan ke API. Memiliki proteksi `actionLoading` agar tombol tidak bisa diklik dua kali (*double submit*). |
| **L49 - L56** | `filteredItems` | Menyaring data array di sisi browser berdasarkan kata kunci Nama, No. Pengajuan, atau NIK. |
| **L58 - L60** | Perhitungan Ringkasan | Menghitung jumlah per status untuk ditampilkan di 4 KPI cards atas. |
| **L62 - L73** | `renderStatusBadge` | Helper UI yang mengembalikan JSX badge dengan warna CSS berbeda sesuai status kredit. |
| **L86 - L106**| Grid 4 Statistik (KPI) | Menampilkan ringkasan metrik dalam 4 kotak kartu atas. |
| **L108 - L141**| Search & Filter Controls | Bar pencarian teks bebas dan dropdown filter status. |
| **L143 - L212**| Tabel Data Pengajuan | Tabel utama yang menampilkan daftar transaksi beserta tombol aksi "Review". |
| **L217 - L343**| Modal Dialog Detail | Dialog overlay popup yang menampilkan seluruh atribut pengajuan (Konsumen, Kendaraan, Pembiayaan, Berkas, dan Form Aksi). |

---

## 5. Tips & Kesalahan Umum Junior Developer

1. **Lupa Memberikan `key` Unik pada `.map()`**:
   Selalu berikan `key={item.id}` pada elemen paling luar di dalam `.map()` agar React dapat melacak perubahan DOM dengan efisien.
2. **Double Click pada Tombol Aksi**:
   Selalu gunakan flag `disabled={actionLoading}` pada tombol `Setujui` dan `Tolak` agar user tidak sengaja mengirim request ganda saat koneksi lambat.
3. **Mengubah State Secara Langsung (Mutasi Langsung)**:
   Jangan pernah melakukan `submissions.push(newItem)`. Selalu gunakan setter seperti `setSubmissions([...submissions, newItem])`.
