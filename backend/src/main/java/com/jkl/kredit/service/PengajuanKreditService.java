package com.jkl.kredit.service;

import com.jkl.kredit.dto.ApprovalRequest;
import com.jkl.kredit.dto.PengajuanRequest;
import com.jkl.kredit.dto.PengajuanResponse;
import com.jkl.kredit.model.ApprovalHistory;
import com.jkl.kredit.model.StatusPengajuan;

import java.util.List;

public interface PengajuanKreditService {
    PengajuanResponse submitPengajuan(PengajuanRequest request);
    List<PengajuanResponse> getAllPengajuan(StatusPengajuan status);
    PengajuanResponse getPengajuanById(Long id);
    PengajuanResponse processApproval(Long id, ApprovalRequest request);
    List<ApprovalHistory> getApprovalHistory(Long id);
}
