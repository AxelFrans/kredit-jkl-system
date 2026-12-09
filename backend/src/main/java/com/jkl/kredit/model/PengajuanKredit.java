package com.jkl.kredit.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "pengajuan_kredit")
public class PengajuanKredit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nomor_pengajuan", unique = true, nullable = false, length = 30)
    private String nomorPengajuan;

    @Column(name = "nama_konsumen", nullable = false, length = 100)
    private String namaKonsumen;

    @Column(name = "nik", nullable = false, length = 16)
    private String nik;

    @Column(name = "tanggal_lahir", nullable = false)
    private LocalDate tanggalLahir;

    @Column(name = "status_perkawinan", nullable = false, length = 20)
    private String statusPerkawinan;

    @Column(name = "nama_pasangan", length = 100)
    private String namaPasangan;

    @Column(name = "nik_pasangan", length = 16)
    private String nikPasangan;

    @Column(name = "dealer", nullable = false, length = 100)
    private String dealer;

    @Column(name = "merk_kendaraan", nullable = false, length = 50)
    private String merkKendaraan;

    @Column(name = "model_kendaraan", nullable = false, length = 100)
    private String modelKendaraan;

    @Column(name = "tipe_kendaraan", nullable = false, length = 50)
    private String tipeKendaraan;

    @Column(name = "warna_kendaraan", nullable = false, length = 30)
    private String warnaKendaraan;

    @Column(name = "harga_kendaraan", nullable = false, precision = 15, scale = 2)
    private BigDecimal hargaKendaraan;

    @Column(name = "asuransi", nullable = false, length = 50)
    private String asuransi;

    @Column(name = "down_payment", nullable = false, precision = 15, scale = 2)
    private BigDecimal downPayment;

    @Column(name = "lama_kredit_bulan", nullable = false)
    private Integer lamaKreditBulan;

    @Column(name = "angsuran_per_bulan", nullable = false, precision = 15, scale = 2)
    private BigDecimal angsuranPerBulan;

    @Column(name = "dokumen_ktp_url")
    private String dokumenKtpUrl;

    @Column(name = "dokumen_kk_url")
    private String dokumenKkUrl;

    @Column(name = "dokumen_bukti_bayar_url")
    private String dokumenBuktiBayarUrl;

    @Column(name = "dokumen_form_pengajuan_url")
    private String dokumenFormPengajuanUrl;

    @Column(name = "dokumen_ttd_kontrak_url")
    private String dokumenTtdKontrakUrl;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 30)
    private StatusPengajuan status;

    @Column(name = "created_by", nullable = false, length = 50)
    private String createdBy;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        if (this.status == null) {
            this.status = StatusPengajuan.PENDING_APPROVAL;
        }
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNomorPengajuan() {
        return nomorPengajuan;
    }

    public void setNomorPengajuan(String nomorPengajuan) {
        this.nomorPengajuan = nomorPengajuan;
    }

    public String getNamaKonsumen() {
        return namaKonsumen;
    }

    public void setNamaKonsumen(String namaKonsumen) {
        this.namaKonsumen = namaKonsumen;
    }

    public String getNik() {
        return nik;
    }

    public void setNik(String nik) {
        this.nik = nik;
    }

    public LocalDate getTanggalLahir() {
        return tanggalLahir;
    }

    public void setTanggalLahir(LocalDate tanggalLahir) {
        this.tanggalLahir = tanggalLahir;
    }

    public String getStatusPerkawinan() {
        return statusPerkawinan;
    }

    public void setStatusPerkawinan(String statusPerkawinan) {
        this.statusPerkawinan = statusPerkawinan;
    }

    public String getNamaPasangan() {
        return namaPasangan;
    }

    public void setNamaPasangan(String namaPasangan) {
        this.namaPasangan = namaPasangan;
    }

    public String getNikPasangan() {
        return nikPasangan;
    }

    public void setNikPasangan(String nikPasangan) {
        this.nikPasangan = nikPasangan;
    }

    public String getDealer() {
        return dealer;
    }

    public void setDealer(String dealer) {
        this.dealer = dealer;
    }

    public String getMerkKendaraan() {
        return merkKendaraan;
    }

    public void setMerkKendaraan(String merkKendaraan) {
        this.merkKendaraan = merkKendaraan;
    }

    public String getModelKendaraan() {
        return modelKendaraan;
    }

    public void setModelKendaraan(String modelKendaraan) {
        this.modelKendaraan = modelKendaraan;
    }

    public String getTipeKendaraan() {
        return tipeKendaraan;
    }

    public void setTipeKendaraan(String tipeKendaraan) {
        this.tipeKendaraan = tipeKendaraan;
    }

    public String getWarnaKendaraan() {
        return warnaKendaraan;
    }

    public void setWarnaKendaraan(String warnaKendaraan) {
        this.warnaKendaraan = warnaKendaraan;
    }

    public BigDecimal getHargaKendaraan() {
        return hargaKendaraan;
    }

    public void setHargaKendaraan(BigDecimal hargaKendaraan) {
        this.hargaKendaraan = hargaKendaraan;
    }

    public String getAsuransi() {
        return asuransi;
    }

    public void setAsuransi(String asuransi) {
        this.asuransi = asuransi;
    }

    public BigDecimal getDownPayment() {
        return downPayment;
    }

    public void setDownPayment(BigDecimal downPayment) {
        this.downPayment = downPayment;
    }

    public Integer getLamaKreditBulan() {
        return lamaKreditBulan;
    }

    public void setLamaKreditBulan(Integer lamaKreditBulan) {
        this.lamaKreditBulan = lamaKreditBulan;
    }

    public BigDecimal getAngsuranPerBulan() {
        return angsuranPerBulan;
    }

    public void setAngsuranPerBulan(BigDecimal angsuranPerBulan) {
        this.angsuranPerBulan = angsuranPerBulan;
    }

    public String getDokumenKtpUrl() {
        return dokumenKtpUrl;
    }

    public void setDokumenKtpUrl(String dokumenKtpUrl) {
        this.dokumenKtpUrl = dokumenKtpUrl;
    }

    public String getDokumenKkUrl() {
        return dokumenKkUrl;
    }

    public void setDokumenKkUrl(String dokumenKkUrl) {
        this.dokumenKkUrl = dokumenKkUrl;
    }

    public String getDokumenBuktiBayarUrl() {
        return dokumenBuktiBayarUrl;
    }

    public void setDokumenBuktiBayarUrl(String dokumenBuktiBayarUrl) {
        this.dokumenBuktiBayarUrl = dokumenBuktiBayarUrl;
    }

    public String getDokumenFormPengajuanUrl() {
        return dokumenFormPengajuanUrl;
    }

    public void setDokumenFormPengajuanUrl(String dokumenFormPengajuanUrl) {
        this.dokumenFormPengajuanUrl = dokumenFormPengajuanUrl;
    }

    public String getDokumenTtdKontrakUrl() {
        return dokumenTtdKontrakUrl;
    }

    public void setDokumenTtdKontrakUrl(String dokumenTtdKontrakUrl) {
        this.dokumenTtdKontrakUrl = dokumenTtdKontrakUrl;
    }

    public StatusPengajuan getStatus() {
        return status;
    }

    public void setStatus(StatusPengajuan status) {
        this.status = status;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
