# Panduan Lengkap Alur Pengembangan Backend Spring Boot (Sistem Kredit Kendaraan PT JKL)

Dokumen ini disusun sebagai panduan komprehensif langkah demi langkah (*step-by-step blueprint*) untuk membangun sistem backend **Spring Boot 3 (Java 21)** pada **Sistem Pengajuan dan Approval Kredit Kendaraan Bermotor PT JKL** dari nol (tahap inisialisasi) hingga tahap siap produksi (*production-ready*).

---

## 📌 Daftar Isi
1. [Filosofi Desain & Pola Arsitektur](#1-filosofi-desain--pola-arsitektur)
2. [Alur Pengembangan (Step-by-Step Workflow Detail)](#2-alur-pengembangan-step-by-step-workflow-detail)
   - [Langkah 1: Inisialisasi Proyek & Dependencies (`pom.xml`)](#langkah-1-inisialisasi-proyek--dependencies-pomxml)
   - [Langkah 2: Konfigurasi Multi-Environment (`application.yml`)](#langkah-2-konfigurasi-multi-environment-applicationyml)
   - [Langkah 3: Database Versioning & Skema Migrasi (`Flyway`)](#langkah-3-database-versioning--skema-migrasi-flyway)
   - [Langkah 4: Perancangan Model Entity JPA & Audit Trail](#langkah-4-perancangan-model-entity-jpa--audit-trail)
   - [Langkah 5: Layer Repositori (`Spring Data JPA`)](#langkah-5-layer-repositori-spring-data-jpa)
   - [Langkah 6: DTO (Data Transfer Object) & Bean Validation Ketat](#langkah-6-dto-data-transfer-object--bean-validation-ketat)
   - [Langkah 7: Service Layer & Core Business Logic (Kalkulator Kredit & State Machine)]lt55(#langkah-7-service-layer--core-business-logic)
   - [Langkah 8: Layanan Penyimpanan Berkas & Keamanan Dokumen (PII)](#langkah-8-layanan-penyimpanan-berkas--keamanan-dokumen)
   - [Langkah 9: Autentikasi & Otorisasi RBAC (`Spring Security 6` + `JWT`)](#langkah-9-autentikasi--otorisasi-rbac-spring-security-6--jwt)
   - [Langkah 10: REST Controller & Format Respons Terstandar](#langkah-10-rest-controller--format-respons-terstandar)
   - [Langkah ;pp.11,11: Global Exception Handling](#langkah-11-global-exception-handling)
   - [Langkah 12: Pengujian Otomatis (Unit & Integration Testing)](#langkah-12-pengujian-otomatis)
   - [Langkah 13: Observability, Logging, & Kontainerisasi (Docker)](#langkah-13-observability-logging--kontainerisasi)
3. [Tips & Jebakan Fatal yang TIDAK BOLEH Dilewatkan (Spring Boot & Finansial)](#3-tips--jebakan-fatal-yang-tidak-boleh-dilewatkan)
4. [Checklist Kesiapan Produksi (Production Readiness Checklist)](#4-checklist-kesiapan-produksi)

---

## 1. Filosofi Desain & Pola Arsitektur

Dalam sistem pembiayaan / multifinance kendaraan bermotor, sistem harus menjamin **integritas finansial, kepatuhan regulasi (OJK), auditabilitas jejak persetujuan, dan keamanan data nasabah**:

1. **Akurasi Moneter Absolut**: 
   - Nilai uang (`hargaKendaraan`, `downPayment`, `angsuranPerBulan`) pantang menggunakan tipe data biner `Double` atau `Float`. Wajib menggunakan `BigDecimal` dengan presisi `NUMERIC(15,2)` untuk mencegah kesalahan pembulatan sen/rupiah.
2. **Ketatnya State Machine & Audit History**:
   - Status pengajuan kredit tidak boleh melompati urutan flow (misal: dari `PENDING_APPROVAL` langsung ke `DISBURSED` tanpa `APPROVED` dan `CONTRACT_PRINTED`).
   - Setiap keputusan (`APPROVE`/`REJECT`) wajib mencatat riwayat immutable ke tabel `approval_history` (siapa approver-nya, kapan, dan alasan catatannya).
3. **Pemisahan Tanggung Jawab (Separation of Concerns)**:
   - **Controller**: Murni pintu masuk HTTP, validasi payload input (`@Valid`), dan format HTTP status.
   - **Service**: Mengontrol alur bisnis, perhitungan cicilan, validasi transisi status, serta boundary transaksi (`@Transactional`).
   - **Repository**: Akses query data dengan pencegahan *N+1 query problem*.
   - **Entity & DTO**: Tidak mengekspos struktur tabel internal langsung ke frontend.

---

## 2. Alur Pengembangan (Step-by-Step Workflow Detail)

```
[1. pom.xml Setup] ➔ [2. Multi-Env Config] ➔ [3. Flyway Migration] ➔ [4. JPA Entities & Audit]
                                                                                │
[8. File Storage] ◄── [7. Service & Core Logic] ◄── [6. DTO & Validation] ◄── [5. Repositories]
        │
[9. Spring Security & JWT] ➔ [10. REST Controllers] ➔ [11. Global Exception]
                                                                │
[13. Observability & Docker] ◄────────────────────── [12. Testing (JUnit 5)]
```

---

### Langkah 1: Inisialisasi Proyek & Dependencies (`pom.xml`)

Siapkan dependensi di `backend/pom.xml` dengan Java 21 dan Spring Boot 3.2+:

```xml
<dependencies>
    <!-- Web & REST -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    
    <!-- Persistence & Database -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
        <groupId>org.postgresql</groupId>
        <artifactId>postgresql</artifactId>
        <scope>runtime</scope>
    </dependency>
    <dependency>
        <groupId>com.h2database</groupId>
        <artifactId>h2</artifactId>
        <scope>runtime</scope>
    </dependency>
    
    <!-- Database Migration -->
    <dependency>
        <groupId>org.flywaydb</groupId>
        <artifactId>flyway-core</artifactId>
    </dependency>
    <dependency>
        <groupId>org.flywaydb</groupId>
        <artifactId>flyway-database-postgresql</artifactId>
    </dependency>

    <!-- Validation -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-validation</artifactId>
    </dependency>

    <!-- Security & JWT -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-api</artifactId>
        <version>0.12.5</version>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-impl</artifactId>
        <version>0.12.5</version>
        <scope>runtime</scope>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-jackson</artifactId>
        <version>0.12.5</version>
        <scope>runtime</scope>
    </dependency>

    <!-- OpenAPI / Swagger Documentation -->
    <dependency>
        <groupId>org.springdoc</groupId>
        <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
        <version>2.5.0</version>
    </dependency>

    <!-- Monitoring & Metrics -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-actuator</artifactId>
    </dependency>

    <!-- Testing -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-test</artifactId>
        <scope>test</scope>
    </dependency>
    <dependency>
        <groupId>org.springframework.security</groupId>
        <artifactId>spring-security-test</artifactId>
        <scope>test</scope>
    </dependency>
</dependencies>
```

---

### Langkah 2: Konfigurasi Multi-Environment (`application.yml`)

Pisahkan konfigurasi `dev` (H2 database) dan `prod` (PostgreSQL) agar kredensial database tidak hardcoded.

`src/main/resources/application.yml`:
```yaml
spring:
  application:
    name: kredit-jkl-system
  profiles:
    active: ${SPRING_PROFILES_ACTIVE:dev}
  servlet:
    multipart:
      max-file-size: 5MB
      max-request-size: 10MB

server:
  port: 8080
```

`src/main/resources/application-dev.yml`:
```yaml
spring:
  datasource:
    url: jdbc:h2:mem:kreditdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
    driverClassName: org.h2.Driver
    username: sa
    password: 
  jpa:
    database-platform: org.hibernate.dialect.H2Dialect
    hibernate:
      ddl-auto: update
    show-sql: true
    properties:
      hibernate:
        format_sql: true
  h2:
    console:
      enabled: true
      path: /h2-console
```

`src/main/resources/application-prod.yml`:
```yaml
spring:
  datasource:
    url: ${DB_URL:jdbc:postgresql://localhost:5432/kredit_jkl}
    username: ${DB_USERNAME:postgres}
    password: ${DB_PASSWORD:secret}
    hikari:
      maximum-pool-size: 20
      minimum-idle: 5
      connection-timeout: 20000
      leak-detection-threshold: 2000
  jpa:
    database-platform: org.hibernate.dialect.PostgreSQLDialect
    hibernate:
      ddl-auto: validate # Dilarang keras memakai update di produksi
    show-sql: false
  flyway:
    enabled: true
    baseline-on-migrate: true
```

---

### Langkah 3: Database Versioning & Skema Migrasi (`Flyway`)

Daripada bergantung pada Hibernate DDL Auto, simpan skema DDL di `src/main/resources/db/migration/`:

`V1__init_kredit_schema.sql`:
```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    nama_lengkap VARCHAR(100) NOT NULL,
    role VARCHAR(30) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pengajuan_kredit (
    id BIGSERIAL PRIMARY KEY,
    nomor_pengajuan VARCHAR(30) UNIQUE NOT NULL,
    version BIGINT DEFAULT 0 NOT NULL,
    
    nama_konsumen VARCHAR(100) NOT NULL,
    nik VARCHAR(16) NOT NULL,
    tanggal_lahir DATE NOT NULL,
    status_perkawinan VARCHAR(20) NOT NULL,
    nama_pasangan VARCHAR(100),
    nik_pasangan VARCHAR(16),
    
    dealer VARCHAR(100) NOT NULL,
    merk_kendaraan VARCHAR(50) NOT NULL,
    model_kendaraan VARCHAR(100) NOT NULL,
    tipe_kendaraan VARCHAR(50) NOT NULL,
    warna_kendaraan VARCHAR(30) NOT NULL,
    harga_kendaraan NUMERIC(15,2) NOT NULL,
    
    asuransi VARCHAR(50) NOT NULL,
    down_payment NUMERIC(15,2) NOT NULL,
    lama_kredit_bulan INT NOT NULL,
    angsuran_per_bulan NUMERIC(15,2) NOT NULL,
    
    dokumen_ktp_url VARCHAR(255),
    dokumen_kk_url VARCHAR(255),
    dokumen_bukti_bayar_url VARCHAR(255),
    dokumen_form_pengajuan_url VARCHAR(255),
    dokumen_ttd_kontrak_url VARCHAR(255),
    
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING_APPROVAL',
    created_by VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE approval_history (
    id BIGSERIAL PRIMARY KEY,
    pengajuan_id BIGINT NOT NULL REFERENCES pengajuan_kredit(id) ON DELETE CASCADE,
    approver_username VARCHAR(50) NOT NULL,
    approver_nama VARCHAR(100) NOT NULL,
    keputusan VARCHAR(20) NOT NULL,
    catatan TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pengajuan_status ON pengajuan_kredit(status);
CREATE INDEX idx_pengajuan_nik ON pengajuan_kredit(nik);
CREATE INDEX idx_pengajuan_no ON pengajuan_kredit(nomor_pengajuan);
CREATE INDEX idx_history_pengajuan ON approval_history(pengajuan_id);
```

---

### Langkah 4: Perancangan Model Entity JPA & Audit Trail

1. **Gunakan Optimistic Locking (`@Version`)**:
   Mencegah dua user meng-approve data yang sama di detik yang sama.
2. **JPA Auditing**:
   Aktifkan `@EnableJpaAuditing` agar `createdAt` dan `updatedAt` terisi otomatis.

`model/PengajuanKredit.java`:
```java
@Entity
@Table(name = "pengajuan_kredit")
@EntityListeners(AuditingEntityListener.class)
public class PengajuanKredit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Version
    private Long version; // Optimistic lock

    @Column(name = "nomor_pengajuan", unique = true, nullable = false, length = 30)
    private String nomorPengajuan;

    @Column(name = "nama_konsumen", nullable = false, length = 100)
    private String namaKonsumen;

    @Column(name = "nik", nullable = false, length = 16)
    private String nik;

    @Column(name = "harga_kendaraan", nullable = false, precision = 15, scale = 2)
    private BigDecimal hargaKendaraan;

    @Column(name = "down_payment", nullable = false, precision = 15, scale = 2)
    private BigDecimal downPayment;

    @Column(name = "angsuran_per_bulan", nullable = false, precision = 15, scale = 2)
    private BigDecimal angsuranPerBulan;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 30)
    private StatusPengajuan status = StatusPengajuan.PENDING_APPROVAL;

    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "pengajuan", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ApprovalHistory> approvalHistories = new ArrayList<>();

    // Getter, Setter, Constructors...
}
```

---

### Langkah 5: Layer Repositori (`Spring Data JPA`)

Buat repository dengan method terarah dan query efisien untuk menghindari *N+1 query problem*:

`repository/PengajuanKreditRepository.java`:
```java
@Repository
public interface PengajuanKreditRepository extends JpaRepository<PengajuanKredit, Long> {

    // Pagination query standar
    Page<PengajuanKredit> findByStatus(StatusPengajuan status, Pageable pageable);

    // Ambil detail pengajuan lengkap dengan riwayat approval sekaligus (Fetch Join)
    @Query("SELECT p FROM PengajuanKredit p LEFT JOIN FETCH p.approvalHistories WHERE p.id = :id")
    Optional<PengajuanKredit> findByIdWithHistory(@Param("id") Long id);

    // Pessimistic Lock untuk operasi approval kritis
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT p FROM PengajuanKredit p WHERE p.id = :id")
    Optional<PengajuanKredit> findByIdForUpdate(@Param("id") Long id);

    boolean existsByNikAndStatusIn(String nik, Collection<StatusPengajuan> statuses);
}
```

---

### Langkah 6: DTO (Data Transfer Object) & Bean Validation Ketat

Validasi input langsung di level request payload menggunakan anotasi Bean Validation (`jakarta.validation`):

`dto/PengajuanRequest.java`:
```java
public class PengajuanRequest {

    @NotBlank(message = "Nama konsumen wajib diisi")
    @Size(max = 100, message = "Nama maksimal 100 karakter")
    private String namaKonsumen;

    @NotBlank(message = "NIK wajib diisi")
    @Pattern(regexp = "^[0-9]{16}$", message = "NIK harus terdiri dari 16 digit angka")
    private String nik;

    @NotNull(message = "Tanggal lahir wajib diisi")
    @Past(message = "Tanggal lahir harus tanggal di masa lampau")
    private LocalDate tanggalLahir;

    @NotNull(message = "Harga kendaraan wajib diisi")
    @DecimalMin(value = "10000000.00", message = "Harga kendaraan minimal Rp 10.000.000")
    private BigDecimal hargaKendaraan;

    @NotNull(message = "Down payment wajib diisi")
    @DecimalMin(value = "0.00", message = "DP tidak boleh negatif")
    private BigDecimal downPayment;

    @NotNull(message = "Tenor kredit wajib diisi")
    @Min(value = 6, message = "Tenor minimal 6 bulan")
    @Max(value = 60, message = "Tenor maksimal 60 bulan")
    private Integer lamaKreditBulan;

    // Getters & Setters
}
```

---

### Langkah 7: Service Layer & Core Business Logic

Implementasikan logika kalkulasi pembiayaan, validasi batas usia debitur, dan transisi status approval di Service Layer:

`service/impl/PengajuanKreditServiceImpl.java`:
```java
@Service
@Transactional(rollbackFor = Exception.class)
public class PengajuanKreditServiceImpl implements PengajuanKreditService {

    private final PengajuanKreditRepository pengajuanRepository;
    private final ApprovalHistoryRepository approvalHistoryRepository;

    public PengajuanKreditServiceImpl(PengajuanKreditRepository pengajuanRepository,
                                      ApprovalHistoryRepository approvalHistoryRepository) {
        this.pengajuanRepository = pengajuanRepository;
        this.approvalHistoryRepository = approvalHistoryRepository;
    }

    @Override
    public PengajuanResponse submitPengajuan(PengajuanRequest request, String currentUsername) {
        // 1. Validasi Usia Debitur (Minimal 21 tahun saat pengajuan)
        int usia = Period.between(request.getTanggalLahir(), LocalDate.now()).getYears();
        if (usia < 21) {
            throw new BusinessException("Konsumen belum memenuhi syarat usia minimal (21 tahun)");
        }

        // 2. Validasi Down Payment (Minimal 20% dari harga kendaraan sesuai regulasi)
        BigDecimal minDp = request.getHargaKendaraan().multiply(new BigDecimal("0.20"));
        if (request.getDownPayment().compareTo(minDp) < 0) {
            throw new BusinessException("Down payment minimal adalah 20% dari harga kendaraan (Rp " + minDp + ")");
        }

        // 3. Generate Nomor Pengajuan Unik
        String prefix = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String suffix = UUID.randomUUID().toString().substring(0, 5).toUpperCase();
        String nomorPengajuan = "CRD-" + prefix + "-" + suffix;

        PengajuanKredit entity = new PengajuanKredit();
        entity.setNomorPengajuan(nomorPengajuan);
        // Map atribut lainnya...
        entity.setStatus(StatusPengajuan.PENDING_APPROVAL);
        entity.setCreatedBy(currentUsername);

        PengajuanKredit saved = pengajuanRepository.save(entity);
        return PengajuanResponse.fromEntity(saved);
    }

    @Override
    public PengajuanResponse processApproval(Long id, ApprovalRequest request, String approverUsername, String approverNama) {
        // Ambil data dengan Pessimistic Write Lock
        PengajuanKredit pengajuan = pengajuanRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new ResourceNotFoundException("Pengajuan tidak ditemukan dengan ID: " + id));

        // State Machine Guard
        if (pengajuan.getStatus() != StatusPengajuan.PENDING_APPROVAL) {
            throw new BusinessException("Hanya pengajuan berstatus PENDING_APPROVAL yang dapat diproses");
        }

        if ("APPROVE".equalsIgnoreCase(request.getKeputusan())) {
            pengajuan.setStatus(StatusPengajuan.APPROVED);
        } else if ("REJECT".equalsIgnoreCase(request.getKeputusan())) {
            pengajuan.setStatus(StatusPengajuan.REJECTED);
        } else {
            throw new IllegalArgumentException("Keputusan tidak valid: Gunakan APPROVE atau REJECT");
        }

        // Catat Audit History (Immutable)
        ApprovalHistory history = new ApprovalHistory();
        history.setPengajuan(pengajuan);
        history.setApproverUsername(approverUsername);
        history.setApproverNama(approverNama);
        history.setKeputusan(request.getKeputusan().toUpperCase());
        history.setCatatan(request.getCatatan());
        approvalHistoryRepository.save(history);

        return PengajuanResponse.fromEntity(pengajuanRepository.save(pengajuan));
    }
}
```

---

### Langkah 8: Layanan Penyimpanan Berkas & Keamanan Dokumen

Berkas identitas nasabah (KTP, KK, Bukti Bayar) adalah dokumen PII (*Personally Identifiable Information*).

1. **Abstraksi Storage**:
   Buat interface `StorageService`:
   ```java
   public interface StorageService {
       String storeFile(MultipartFile file, String folderPrefix);
       Resource loadFileAsResource(String fileName);
   }
   ```
2. **Validasi Berkas Ketat**:
   * Cek MIME type (`image/jpeg`, `image/png`, `application/pdf`).
   * Tolak berkas jika ekstensi tidak sesuai dengan magic number header.
   * Generate nama file acak menggunakan UUID: `${UUID}_ktp.jpg` agar nama asli nasabah tidak terekspos.
3. **Endpoint Terproteksi**:
   Akses file dokumen harus melalui endpoint controller yang terlindungi token JWT, bukan di-serve sebagai static file publik.

---

### Langkah 9: Autentikasi & Otorisasi RBAC (`Spring Security 6` + `JWT`)

Konfigurasi keamanan berbasis stateless session menggunakan Spring Security 6:

`config/SecurityConfig.java`:
```java
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthFilter) {
        this.jwtAuthFilter = jwtAuthFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(Customizer.withDefaults())
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**", "/swagger-ui/**", "/v3/api-docs/**", "/h2-console/**").permitAll()
                .requestMatchers(HttpMethod.POST, "/api/pengajuan/*/approval").hasAnyRole("ATASAN_MARKETING", "KOMITE_KREDIT")
                .requestMatchers(HttpMethod.POST, "/api/pengajuan").hasRole("MARKETING")
                .anyRequest().authenticated()
            )
            .headers(h -> h.frameOptions(HeadersConfigurer.FrameOptionsConfig::disable)) // Untuk H2 console
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
            .build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
```

---

### Langkah 10: REST Controller & Format Respons Terstandar

Format respons seragam memudahkan komunikasi dengan tim frontend:

`common/ApiResponse.java`:
```java
public record ApiResponse<T>(
    boolean success,
    String message,
    T data,
    List<String> errors,
    LocalDateTime timestamp
) {
    public static <T> ApiResponse<T> success(T data, String message) {
        return new ApiResponse<>(true, message, data, null, LocalDateTime.now());
    }

    public static <T> ApiResponse<T> error(String message, List<String> errors) {
        return new ApiResponse<>(false, message, null, errors, LocalDateTime.now());
    }
}
```

Implementasi di Controller dengan pagination:

`controller/PengajuanKreditController.java`:
```java
@RestController
@RequestMapping("/api/pengajuan")
public class PengajuanKreditController {

    private final PengajuanKreditService pengajuanService;

    public PengajuanKreditController(PengajuanKreditService pengajuanService) {
        this.pengajuanService = pengajuanService;
    }

    @PostMapping
    @PreAuthorize("hasRole('MARKETING')")
    public ResponseEntity<ApiResponse<PengajuanResponse>> submit(
            @Valid @RequestBody PengajuanRequest request,
            Authentication authentication) {
        PengajuanResponse response = pengajuanService.submitPengajuan(request, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(response, "Pengajuan kredit berhasil diajukan"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<PengajuanResponse>>> getAll(
            @RequestParam(required = false) StatusPengajuan status,
            @PageableDefault(size = 10, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<PengajuanResponse> page = pengajuanService.getAllPengajuan(status, pageable);
        return ResponseEntity.ok(ApiResponse.success(page, "Data pengajuan berhasil diambil"));
    }
}
```

---

### Langkah 11: Global Exception Handling

Tangani seluruh error secara terpusat agar tidak mengekspos detail database atau stack trace Java ke publik:

`exception/GlobalExceptionHandler.java`:
```java
@RestControllerAdvice
public class GlobalExceptionHandler {

    // Validasi payload @Valid gagal
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Void>> handleValidationException(MethodArgumentNotValidException ex) {
        List<String> errors = ex.getBindingResult().getFieldErrors().stream()
                .map(err -> err.getField() + ": " + err.getDefaultMessage())
                .toList();
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(ApiResponse.error("Validasi data gagal", errors));
    }

    // Data tidak ditemukan
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiResponse<Void>> handleNotFound(ResourceNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(ApiResponse.error(ex.getMessage(), null));
    }

    // Aturan bisnis dilanggar
    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ApiResponse<Void>> handleBusiness(BusinessException ex) {
        return ResponseEntity.status(HttpStatus.UNPROCESSABLE_ENTITY)
                .body(ApiResponse.error(ex.getMessage(), null));
    }

    // Optimistic locking conflict (race condition)
    @ExceptionHandler(OptimisticLockingFailureException.class)
    public ResponseEntity<ApiResponse<Void>> handleOptimisticLock(OptimisticLockingFailureException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(ApiResponse.error("Data telah diperbarui oleh pengguna lain. Silakan muat ulang halaman.", null));
    }

    // Default error tak terduga
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleGeneralException(Exception ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Terjadi kesalahan internal pada server", null));
    }
}
```

---

### Langkah 12: Pengujian Otomatis (Unit & Integration Testing)

Buat automated tests untuk memvalidasi rumus hitung cicilan dan alur approval:

`service/PengajuanKreditServiceTest.java`:
```java
@ExtendWith(MockitoExtension.class)
class PengajuanKreditServiceTest {

    @Mock
    private PengajuanKreditRepository pengajuanRepository;
    
    @Mock
    private ApprovalHistoryRepository approvalHistoryRepository;

    @InjectMocks
    private PengajuanKreditServiceImpl pengajuanService;

    @Test
    void submitPengajuan_UsiaDibawah21_HarusLemparBusinessException() {
        PengajuanRequest request = new PengajuanRequest();
        request.setTanggalLahir(LocalDate.now().minusYears(19)); // 19 tahun

        assertThrows(BusinessException.class, () -> 
            pengajuanService.submitPengajuan(request, "marketing1")
        );
    }
}
```

---

### Langkah 13: Observability, Logging, & Kontainerisasi (Docker)

1. **Structured Logging dengan MDC (Correlation ID)**:
   Gunakan Servlet Filter untuk menambahkan `traceId` di setiap log request agar investigasi issue di audit log mudah dilacak.
2. **Multi-Stage Dockerfile**:
   `Dockerfile`:
   ```dockerfile
   # Stage 1: Build binary
   FROM maven:3.9-eclipse-temurin-21-alpine AS builder
   WORKDIR /app
   COPY pom.xml .
   RUN mvn dependency:go-offline -B
   COPY src ./src
   RUN mvn clean package -DskipTests

   # Stage 2: Runtime image
   FROM eclipse-temurin:21-jre-alpine
   WORKDIR /app
   RUN addgroup -S appgroup && adduser -S appuser -G appgroup
   USER appuser
   COPY --from=builder /app/target/*.jar app.jar
   EXPOSE 8080
   ENTRYPOINT ["java", "-XX:+UseG1GC", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]
   ```

---

## 3. Tips & Jebakan Fatal yang TIDAK BOLEH Dilewatkan

Berikut adalah kompilasi kesalahan fatal di Spring Boot yang sering terjadi di industri:

### 1. Jebakan Self-Invocation pada `@Transactional`
* **Masalah**: Memanggil method `@Transactional` dari method lain di dalam **class yang sama** tidak akan mengaktifkan transaksi database.
* **Penyebab**: Spring AOP menggunakan Dynamic Proxy. Pemanggilan internal (`this.methodB()`) melewati proxy Spring.
* **Solusi**: Pindahkan logic ke service yang terpisah atau inject self-reference bean jika mutlak dibutuhkan.

### 2. Bahaya `hibernate.ddl-auto=update` di Lingkungan Produksi
* **Risiko**: Hibernate dapat melakukan alter table otomatis yang mengunci (*table lock*) jutaan baris data, merusak data historis, atau membuat kolom baru tanpa constraint yang benar.
* **Solusi**: Setel `spring.jpa.hibernate.ddl-auto=validate` di produksi dan gunakan **Flyway** untuk mengontrol perubahan skema database secara bertahap dan teruji.

### 3. Masalah Pembulatan Sen Finansial (`BigDecimal`)
* **Dilarang**: `new BigDecimal(0.1)` menghasilkan `0.1000000000000000055511151231...`.
* **Wajib**: Gunakan `BigDecimal.valueOf(0.1)` atau `new BigDecimal("0.1")`.
* **Operasi Pembagian**: Selalu sertakan scale dan rounding mode saat melakukan pembagian bunga atau cicilan:
  ```java
  BigDecimal angsuran = pokokHutang.divide(tenor, 2, RoundingMode.HALF_UP);
  ```

### 4. Menahan Koneksi Database Terlalu Lama dalam `@Transactional`
* **Anti-Pattern**:
  ```java
  @Transactional
  public void approve(Long id) {
      // 1. Update status DB
      // 2. Upload dokumen cetak kontrak ke AWS S3 (I/O lambat: 3 detik) -> POOL DATABASE DITAHAN!
      // 3. Kirim Email notifikasi ke konsumen (Network call: 2 detik)
  }
  ```
* **Dampak**: Connection pool HikariCP cepat habis (*Connection is not available, request timed out*).
* **Solusi**: Batasi transaksi DB hanya pada operasi database. Pindahkan upload S3 dan kirim email ke asynchronous task (`@Async` atau Spring Application Event `TransactionalEventListener(phase = AFTER_COMMIT)`).

### 5. Idempotency Key pada Endpoint Pengajuan & Approval
* Koneksi internet seluler di lapangan kerap drop. Ketika sales marketing menekan tombol "Submit" berulang-ulang, sistem dapat membuat beberapa data pengajuan sekaligus.
* **Solusi**: Pasang pengecekan `Idempotency-Key` di header HTTP dan simpan token di cache Redis selama 5 menit.

### 6. Masking Log untuk Data Sensitif (PII)
* Menampilkan nomor NIK lengkap di log console (`System.out` atau log SLF4J) dapat melanggar regulasi privasi data nasabah (UU Perlindungan Data Pribadi / POJK).
* **Solusi**: Buat utility masker: `3201234567890001` -> `320123******0001` sebelum ditulis ke log.

---

## 4. Checklist Kesiapan Produksi

Sebelum backend sistem kredit PT JKL dideploy ke server produksi, pastikan seluruh item berikut telah tercentang:

- [ ] Seluruh nilai mata uang menggunakan `BigDecimal` dengan scale yang konsisten.
- [ ] Database migration terkontrol penuh via Flyway (`ddl-auto=validate`).
- [ ] Profiling Spring aktif terpisah (`dev`, `staging`, `prod`).
- [ ] Password akun disimpan menggunakan `BCryptPasswordEncoder`.
- [ ] Spring Security menolak akses tanpa token JWT valid pada endpoint non-publik.
- [ ] Semua endpoint list data menggunakan paginasi (`Pageable`), tidak ada `findAll()` tanpa limit.
- [ ] Transisi status divalidasi ketat (tidak bisa melompati status).
- [ ] Optimistic lock (`@Version`) atau Pessimistic lock aktif pada proses approval.
- [ ] Validasi MIME type berkas unggahan aktif (bukan hanya validasi ekstensi).
- [ ] Global Exception Handler menangkap semua jenis error dan tidak membocorkan stack trace.
- [ ] HikariCP Connection Pool diatur batas leak detection dan max pool size-nya.
- [ ] Unit testing mencakup validasi batas usia dan kalkulasi pembiayaan pokok serta bunga.
