# V2 — Mantıksal veri modeli

Tarih: 2026-12-09 | Durum: Tasarım; fiziksel şema oluşturulmadı.

## Karar
ADR-001 korunur: Google Apps Script + Google Sheets. PostgreSQL seçeneği değerlendirilmiş ancak mevcut altyapının yeniden kullanılması ve dönem projesinin uygulanabilirliği nedeniyle ilk iterasyona alınmamıştır. Mantıksal model ilişkisel prensiplerle tasarlanır; Sheets ilişkisel kısıtları veya ACID işlemleri kendiliğinden sağlamaz.

## V1 kaynak analizi
legacy/v1/Kod.js içindeki getEventSheet, getResultSheet ve getAttemptSheet fonksiyonlarında olay, sonuç ve katılımcı sekmeleri tanımlanır. submitExam sonuç satırını ekler, katılımcı satırındaki durum/bitirme/puan alanlarını ayrı çağrılarla günceller ve e-posta gönderir. Bu ayrı yazımlar kesinti durumunda tutarsızlık yaratabilir. V2'de sonuç tek yetkili kayıt olarak ele alınır; oturum durumundaki türetilmiş bilgi uzlaştırılabilir.

## Önerilen tablolar
PK: mantıksal birincil anahtar; FK: uygulama tarafından kontrol edilen yabancı anahtar; UQ: mantıksal tekillik. Kimlikler sunucu tarafında üretilir. Zamanlar UTC ISO 8601 olarak saklanır, kullanıcı arayüzünde yerel saate dönüştürülür.

| Sekme | Alanlar | Kısıt |
|---|---|---|
| Users | user_id, identity_subject, display_name, email, role, active, created_at | PK user_id; UQ identity_subject; role TEACHER/STUDENT; kimlik sağlayıcı ayrıca kararlaştırılır |
| Exams | exam_id, owner_id, title, created_at, archived_at | PK exam_id; FK owner_id -> Users |
| ExamVersions | version_id, exam_id, version_no, status, duration_sec, scoring_policy, created_at, published_at | PK version_id; FK exam_id -> Exams; UQ (exam_id, version_no); yayımlanmış sürüm değiştirilemez |
| Questions | question_id, version_id, ordinal, prompt, options_json, correct_option_id, points | PK question_id; FK version_id -> ExamVersions; UQ (version_id, ordinal); anahtar yalnızca sunucuda |
| ExamRuns | run_id, version_id, status, opens_at, closes_at, started_at, closed_at | PK run_id; FK version_id -> ExamVersions; yalnızca yayımlanmış sürüm |
| Enrollments | enrollment_id, run_id, user_id, active, extra_time_sec | PK enrollment_id; FK run_id -> ExamRuns, user_id -> Users; UQ (run_id,user_id) |
| Attempts | attempt_id, enrollment_id, started_at, deadline_at, status, submitted_at | PK attempt_id; FK enrollment_id -> Enrollments; UQ enrollment_id (ilk iterasyonda bir hak) |
| Answers | answer_id, attempt_id, question_id, selected_option_id, revision, updated_at | PK answer_id; FK attempt_id -> Attempts, question_id -> Questions; UQ (attempt_id, question_id); seçeneğin ilgili soruya ait olması gerekir |
| Results | attempt_id, correct_count, wrong_count, blank_count, score, max_score, graded_at | PK ve FK attempt_id -> Attempts; oturum başına tek, değişmez sonuç |
| Events | event_id, run_id, attempt_id, event_type, created_at, detail_json | PK event_id; FK run_id -> ExamRuns; attempt_id isteğe bağlı FK; asgari veri |
| Reports | run_id, file_id, status, revision, updated_at, last_error_code | PK ve FK run_id -> ExamRuns; file_id mevcutsa tekil; hata sonrası uzlaştırma |
| Jobs | job_id, dedupe_key, job_type, run_id, attempt_id, status, retry_count, next_retry_at, lease_until, last_error_code, created_at, updated_at | PK job_id; UQ dedupe_key; FK run_id -> ExamRuns; attempt_id gerektiğinde FK; sınırlı tekrar |

Sorular ilk iterasyonda çoktan seçmelidir; seçenekler kararlı seçenek kimlikleriyle JSON saklanır. Bağımsız soru bankası ve gelişmiş soru türleri sonraki iterasyonda değerlendirilebilir. Yayımlama anında soru sürümünün sabitlenmesi gereklidir.

## İlişkiler
Users 1:N Exams; Exams 1:N ExamVersions; ExamVersions 1:N Questions ve ExamRuns; ExamRuns 1:N Enrollments; Users 1:N Enrollments; Enrollments 1:0..1 Attempts; Attempts 1:N Answers ve Events; Questions 1:N Answers; Attempts 1:0..1 Results; ExamRuns 1:0..1 Reports ve 1:N Jobs/Events. Bir Answer'ın question_id alanı ilgili attempt'in run/version zinciriyle aynı sürüme ait olmalıdır. Sonuç satırı, puanlama için yetkili kayıt; katılımcı durumuna puan tekrar yazılmaz.

## Durum geçişleri
- ExamVersions: DRAFT -> PUBLISHED; yayımlanmış sürüm düzenlenmez, yeni sürüm oluşturulur.
- ExamRuns: SCHEDULED -> OPEN -> CLOSED; ilk sürümde geri açma yok. İptal politikası ayrıca tasarlanır.
- Attempts: IN_PROGRESS -> SUBMITTED veya EXPIRED. Sonuç satırı yazıldıktan sonra kesinti yaşanırsa tekrar teslim mevcut sonucu döndürür ve durum uzlaştırılır. Süre dolumunda cevapların nasıl değerlendirileceği ayrı kabul kuralında kesinleştirilir.
- Reports: PENDING -> READY veya FAILED; sonraki güncellemelerde tekrar PENDING. Dosya oluşturma ve kayıt arasında kesintide otomatik kör yeniden oluşturma yapılmaz.
- Jobs: PENDING -> PROCESSING -> DONE/RETRY/FAILED. Süresi dolmuş işlem kiraları uzlaştırılır. E-posta dış servisinde tam tek teslim garantisi yoktur.

## Uygulama kuralları
- Yazma yolları yetki, FK, tekillik ve durum doğrulamalarından geçer; çok adımlı kritik yazımlar script lock altında kontrol edilir. Kilit dışarıdan doğrudan Sheet düzenlemelerini engellemez; düzenleme erişimi sınırlandırılır.
- Başarılı cevap kaydında revizyon monoton artar; eski revizyon yeni cevabı ezmez. Teslim ve cevap kaydı yarışması aynı kilit ve durum politikası ile kontrol edilir.
- Reports.file_id sadece sunucu tarafında erişilir; ilk rapor oluşturma, güncelleme ve kesinti sonrası uzlaştırma AT-09 ile test edilir.
- Sınav durumu okuma yolu rapor/bildirim üretmez (AT-02).
- Öğrenciye cevap anahtarı, diğer kullanıcı bilgileri veya rapor kimlikleri gönderilmez. Kullanıcı girdilerinin Sheet formülü/Excel formülü olarak çalışması engellenir.
- DEV sekmeleri ayrı test e-tablosunda sentetik verilerle oluşturulur; üretim verisi göçü, saklama süreleri, erişim matrisi ve yedekleme politikası ayrı tasarım konularıdır.

## Açık konular ve doğrulama
Kimlik sağlayıcı, kesin teslim politikası, saklama süreleri ve puan gösterim yetkileri belirlenmemiştir. Model öneridir; gerçek veri tabanı, sekmeler, kod ve testler henüz oluşturulmadı. İlk uygulanacak deney: AT-02 için V1 global rapor çağrısının Node ortamında taklit servisle regresyon testi; daha sonra ayrı DEV ortamında gerçek entegrasyon testi.

Yapay zekâ katkısı: ChatGPT kaynak kod incelemesinden hareketle veri modeli taslağını hazırladı; uygulama ve kullanıcı doğrulaması beklenmektedir.
