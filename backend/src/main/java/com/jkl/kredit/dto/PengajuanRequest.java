package com.jkl.kredit.dto;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class PengajuanRequest {

    @NotBlank
    private String namaKonsumen;

    @NotBlank
    @Size(min = 16, max = 16)
    private String nik;

    @NotNull
    private LocalDate tanggalLahir;

    @NotBlank
    private String statusPerkawinan;

    private String namaPasangan;
    private String nikPasangan;

    @NotBlank
    private String dealer;

    @NotBlank
    private String merkKendaraan;

    @NotBlank
    private String modelKendaraan;

    @NotBlank
    private String tipeKendaraan;

    @NotBlank
    private String warnaKendaraan;

    @NotNull
    @DecimalMin("1000000.00")
    private BigDecimal hargaKendaraan;

    @NotBlank
    private String asuransi;

    @NotNull
    @DecimalMin("0.00")
    private BigDecimal downPayment;

    @NotNull
    @Min(6)
    @Max(72)
    private Integer lamaKreditBulan;

    @NotNull
    @DecimalMin("100000.00")
    private BigDecimal angsuranPerBulan;

    private String dokumenKtpUrl;
    private String dokumenKkUrl;
    private String dokumenBuktiBayarUrl;
    private String dokumenFormPengajuanUrl;

    @NotBlank
    private String createdBy;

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

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }
}
