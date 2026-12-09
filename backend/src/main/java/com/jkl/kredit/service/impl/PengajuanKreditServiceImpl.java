package com.jkl.kredit.service.impl;

import com.jkl.kredit.dto.ApprovalRequest;
import com.jkl.kredit.dto.PengajuanRequest;
import com.jkl.kredit.dto.PengajuanResponse;
import com.jkl.kredit.model.ApprovalHistory;
import com.jkl.kredit.model.PengajuanKredit;
import com.jkl.kredit.model.StatusPengajuan;
import com.jkl.kredit.repository.ApprovalHistoryRepository;
import com.jkl.kredit.repository.PengajuanKreditRepository;
import com.jkl.kredit.service.PengajuanKreditService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@Transactional
public class PengajuanKreditServiceImpl implements PengajuanKreditService {

    private final PengajuanKreditRepository pengajuanRepository;
    private final ApprovalHistoryRepository approvalHistoryRepository;

    public PengajuanKreditServiceImpl(PengajuanKreditRepository pengajuanRepository,
                                      ApprovalHistoryRepository approvalHistoryRepository) {
        this.pengajuanRepository = pengajuanRepository;
        this.approvalHistoryRepository = approvalHistoryRepository;
    }

    @Override
    public PengajuanResponse submitPengajuan(PengajuanRequest request) {
        PengajuanKredit entity = new PengajuanKredit();
        
        String prefix = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String randomSuffix = UUID.randomUUID().toString().substring(0, 5).toUpperCase();
        entity.setNomorPengajuan("CRD-" + prefix + "-" + randomSuffix);

        entity.setNamaKonsumen(request.getNamaKonsumen());
        entity.setNik(request.getNik());
        entity.setTanggalLahir(request.getTanggalLahir());
        entity.setStatusPerkawinan(request.getStatusPerkawinan());
        entity.setNamaPasangan(request.getNamaPasangan());
        entity.setNikPasangan(request.getNikPasangan());

        entity.setDealer(request.getDealer());
        entity.setMerkKendaraan(request.getMerkKendaraan());
        entity.setModelKendaraan(request.getModelKendaraan());
        entity.setTipeKendaraan(request.getTipeKendaraan());
        entity.setWarnaKendaraan(request.getWarnaKendaraan());
        entity.setHargaKendaraan(request.getHargaKendaraan());

        entity.setAsuransi(request.getAsuransi());
        entity.setDownPayment(request.getDownPayment());
        entity.setLamaKreditBulan(request.getLamaKreditBulan());
        entity.setAngsuranPerBulan(request.getAngsuranPerBulan());

        entity.setDokumenKtpUrl(request.getDokumenKtpUrl());
        entity.setDokumenKkUrl(request.getDokumenKkUrl());
        entity.setDokumenBuktiBayarUrl(request.getDokumenBuktiBayarUrl());
        entity.setDokumenFormPengajuanUrl(request.getDokumenFormPengajuanUrl());

        entity.setStatus(StatusPengajuan.PENDING_APPROVAL);
        entity.setCreatedBy(request.getCreatedBy());

        PengajuanKredit saved = pengajuanRepository.save(entity);
        return PengajuanResponse.fromEntity(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PengajuanResponse> getAllPengajuan(StatusPengajuan status) {
        List<PengajuanKredit> list;
        if (status != null) {
            list = pengajuanRepository.findByStatus(status);
        } else {
            list = pengajuanRepository.findAllByOrderByCreatedAtDesc();
        }
        return list.stream()
                .map(PengajuanResponse::fromEntity)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public PengajuanResponse getPengajuanById(Long id) {
        PengajuanKredit entity = pengajuanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pengajuan kredit tidak ditemukan dengan ID: " + id));
        return PengajuanResponse.fromEntity(entity);
    }

    @Override
    public PengajuanResponse processApproval(Long id, ApprovalRequest request) {
        PengajuanKredit pengajuan = pengajuanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pengajuan kredit tidak ditemukan dengan ID: " + id));

        if (!StatusPengajuan.PENDING_APPROVAL.equals(pengajuan.getStatus())) {
            throw new IllegalStateException("Hanya pengajuan dengan status PENDING_APPROVAL yang dapat diproses");
        }

        if ("APPROVE".equalsIgnoreCase(request.getKeputusan())) {
            pengajuan.setStatus(StatusPengajuan.APPROVED);
        } else if ("REJECT".equalsIgnoreCase(request.getKeputusan())) {
            pengajuan.setStatus(StatusPengajuan.REJECTED);
        } else {
            throw new IllegalArgumentException("Keputusan tidak valid. Gunakan APPROVE atau REJECT");
        }

        ApprovalHistory history = new ApprovalHistory();
        history.setPengajuan(pengajuan);
        history.setApproverUsername(request.getApproverUsername());
        history.setApproverNama(request.getApproverNama());
        history.setKeputusan(request.getKeputusan().toUpperCase());
        history.setCatatan(request.getCatatan());
        approvalHistoryRepository.save(history);

        PengajuanKredit updated = pengajuanRepository.save(pengajuan);
        return PengajuanResponse.fromEntity(updated);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ApprovalHistory> getApprovalHistory(Long id) {
        return approvalHistoryRepository.findByPengajuanIdOrderByCreatedAtDesc(id);
    }
}
