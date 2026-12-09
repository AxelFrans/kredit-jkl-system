package com.jkl.kredit.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.jkl.kredit.dto.ApprovalRequest;
import com.jkl.kredit.dto.PengajuanRequest;
import com.jkl.kredit.dto.PengajuanResponse;
import com.jkl.kredit.model.ApprovalHistory;
import com.jkl.kredit.model.StatusPengajuan;
import com.jkl.kredit.service.PengajuanKreditService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/pengajuan")
@CrossOrigin(origins = "*")
public class PengajuanKreditController {

    private final PengajuanKreditService pengajuanService;

    public PengajuanKreditController(PengajuanKreditService pengajuanService) {
        this.pengajuanService = pengajuanService;
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> submit(@Valid @RequestBody PengajuanRequest request) {
        PengajuanResponse response = pengajuanService.submitPengajuan(request);
        Map<String, Object> body = new HashMap<>();
        body.put("success", true);
        body.put("message", "Pengajuan kredit berhasil disubmit");
        body.put("data", response);
        return new ResponseEntity<>(body, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAll(
            @RequestParam(required = false) StatusPengajuan status) {
        List<PengajuanResponse> list = pengajuanService.getAllPengajuan(status);
        Map<String, Object> body = new HashMap<>();
        body.put("success", true);
        body.put("total", list.size());
        body.put("data", list);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getById(@PathVariable Long id) {
        PengajuanResponse response = pengajuanService.getPengajuanById(id);
        Map<String, Object> body = new HashMap<>();
        body.put("success", true);
        body.put("data", response);
        return ResponseEntity.ok(body);
    }

    @PostMapping("/{id}/approval")
    public ResponseEntity<Map<String, Object>> approveOrReject(
            @PathVariable Long id,
            @Valid @RequestBody ApprovalRequest request) {
        PengajuanResponse response = pengajuanService.processApproval(id, request);
        Map<String, Object> body = new HashMap<>();
        body.put("success", true);
        body.put("message", "Proses approval berhasil disimpan dengan status: " + response.getStatus());
        body.put("data", response);
        return ResponseEntity.ok(body);
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<Map<String, Object>> getHistory(@PathVariable Long id) {
        List<ApprovalHistory> history = pengajuanService.getApprovalHistory(id);
        Map<String, Object> body = new HashMap<>();
        body.put("success", true);
        body.put("data", history);
        return ResponseEntity.ok(body);
    }
}
