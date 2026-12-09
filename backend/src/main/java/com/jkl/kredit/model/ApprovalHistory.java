package com.jkl.kredit.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "approval_history")
public class ApprovalHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "pengajuan_id", nullable = false)
    private PengajuanKredit pengajuan;

    @Column(name = "approver_username", nullable = false, length = 50)
    private String approverUsername;

    @Column(name = "approver_nama", nullable = false, length = 100)
    private String approverNama;

    @Column(name = "keputusan", nullable = false, length = 20)
    private String keputusan;

    @Column(name = "catatan", columnDefinition = "TEXT")
    private String catatan;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public PengajuanKredit getPengajuan() {
        return pengajuan;
    }

    public void setPengajuan(PengajuanKredit pengajuan) {
        this.pengajuan = pengajuan;
    }

    public String getApproverUsername() {
        return approverUsername;
    }

    public void setApproverUsername(String approverUsername) {
        this.approverUsername = approverUsername;
    }

    public String getApproverNama() {
        return approverNama;
    }

    public void setApproverNama(String approverNama) {
        this.approverNama = approverNama;
    }

    public String getKeputusan() {
        return keputusan;
    }

    public void setKeputusan(String keputusan) {
        this.keputusan = keputusan;
    }

    public String getCatatan() {
        return catatan;
    }

    public void setCatatan(String catatan) {
        this.catatan = catatan;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
