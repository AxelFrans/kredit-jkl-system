package com.jkl.kredit.repository;

import com.jkl.kredit.model.PengajuanKredit;
import com.jkl.kredit.model.StatusPengajuan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PengajuanKreditRepository extends JpaRepository<PengajuanKredit, Long> {
    Optional<PengajuanKredit> findByNomorPengajuan(String nomorPengajuan);
    List<PengajuanKredit> findByStatus(StatusPengajuan status);
    List<PengajuanKredit> findAllByOrderByCreatedAtDesc();
}
