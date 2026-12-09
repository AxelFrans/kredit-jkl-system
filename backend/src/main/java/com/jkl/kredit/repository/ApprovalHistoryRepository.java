package com.jkl.kredit.repository;

import com.jkl.kredit.model.ApprovalHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApprovalHistoryRepository extends JpaRepository<ApprovalHistory, Long> {
    List<ApprovalHistory> findByPengajuanIdOrderByCreatedAtDesc(Long pengajuanId);
}
