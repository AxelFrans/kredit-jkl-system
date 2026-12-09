package com.jkl.kredit.dto;

import jakarta.validation.constraints.NotBlank;

public class ApprovalRequest {

    @NotBlank
    private String approverUsername;

    @NotBlank
    private String approverNama;

    @NotBlank
    private String keputusan;

    private String catatan;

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
}
