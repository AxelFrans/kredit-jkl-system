package com.jkl.kredit.dto;

import com.jkl.kredit.model.PengajuanKredit;
import com.jkl.kredit.model.StatusPengajuan;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class PengajuanResponse {

    private Long id;
    private String nomorPengajuan;
    private String namaKonsumen;
    private String nik;
    private LocalDate tanggalLahir;
    private String statusPerkawinan;
    private String namaPasangan;
    private String nikPasangan;

    private String dealer;
    private String merkKendaraan;
    private String modelKendaraan;
    private String tipeKendaraan;
    private String warnaKendaraan;
    private BigDecimal hargaKendaraan;

    private String asuransi;
    private BigDecimal downPayment;
    private Integer lamaKreditBulan;
    private BigDecimal angsuranPerBulan;

    private String dokumenKtpUrl;
    private String dokumenKkUrl;
    private String dokumenBuktiBayarUrl;
    private String dokumenFormPengajuanUrl;
    private String dokumenTtdKontrakUrl;

    private StatusPengajuan status;
    private String createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static PengajuanResponse fromEntity(PengajuanKredit entity) {
        PengajuanResponse dto = new PengajuanResponse();
        dto.setId(entity.getId());
        dto.setNomorPengajuan(entity.getNomorPengajuan());
        dto.setNamaKonsumen(entity.getNamaKonsumen());
        dto.setNik(entity.getNik());
        dto.setTanggalLahir(entity.getTanggalLahir());
        dto.setStatusPerkawinan(entity.getStatusPerkawinan());
        dto.setNamaPasangan(entity.getNamaPasangan());
        dto.setNikPasangan(entity.getNikPasangan());
        dto.setDealer(entity.getDealer());
        dto.setMerkKendaraan(entity.getMerkKendaraan());
        dto.setModelKendaraan(entity.getModelKendaraan());
        dto.setTipeKendaraan(entity.getTipeKendaraan());
        dto.setWarnaKendaraan(entity.getWarnaKendaraan());
        dto.setHargaKendaraan(entity.getHargaKendaraan());
        dto.setAsuransi(entity.getAsuransi());
        dto.setDownPayment(entity.getDownPayment());
        dto.setLamaKreditBulan(entity.getLamaKreditBulan());
        dto.setAngsuranPerBulan(entity.getAngsuranPerBulan());
        dto.setDokumenKtpUrl(entity.getDokumenKtpUrl());
        dto.setDokumenKkUrl(entity.getDokumenKkUrl());
        dto.setDokumenBuktiBayarUrl(entity.getDokumenBuktiBayarUrl());
        dto.setDokumenFormPengajuanUrl(entity.getDokumenFormPengajuanUrl());
        dto.setDokumenTtdKontrakUrl(entity.getDokumenTtdKontrakUrl());
        dto.setStatus(entity.getStatus());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        return dto;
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
