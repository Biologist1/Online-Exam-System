# V2 — Taslak sınav oluşturma sözleşmesi (FR-02, FR-03)

Durum: DEV tasarım kararı; henüz uygulanmadı.

## İlk MVP kapsamı
- Sunucu içi createV2DraftExam_ işlemi; istemciye doğrudan açılmaz.
- Girdi: güvenilir sunucu bağlamından owner_id, title ve duration_sec. Gerçek kimlik sağlayıcı henüz bağlanmadığı için DEV sentetik kimlik kullanır.
- Başlık: trim sonrası 1–200 karakter; formül başlangıcı (= + - @ '), satır sonu ve tab reddedilir. Süre: 60–10800 tam saniye (1–180 dakika). Bunlar ilk MVP sınırlarıdır, pedagojik zorunluluk değildir.
- owner_id mevcut, active === true ve role === TEACHER olmalıdır. Bu bir veri/rol kontrolüdür; tek başına kimlik doğrulama değildir.
- İlk sürüm: version_no=1, status=DRAFT, scoring_policy=POINTS_ONLY (doğru seçenek için soru puanı, yanlış/boş için 0; puanlama motoru ayrıca test edilecek).
- exam_id ve version_id sunucuda UUID ile oluşturulur. created_at her iki satır için aynı UTC ISO tarih. archived_at ve published_at boş metin.
- Exams ve ExamVersions yazımları aynı ScriptLock altında yapılır. Yazma öncesi tüm doğrulamalar tamamlanır; PK ve FK kontrol edilir. Mümkünse iki satır aynı Sheets API batchUpdate isteğinde yazılır; bunun atomik uygulama ve yeniden deneme sınırları ayrıca doğrulanır. Belirsiz hata halinde otomatik tekrar yapılmaz.
- DRAFT henüz öğrenciye sunulamaz. Yayınlama, sorular ve sınav oturumu ayrı işlemler.

## İlk testlenebilir parça
validateV2DraftInput_(title, durationSec) yalnız girdi doğrulaması yapar, veri tabanına erişmez. Dönen nesne {title, duration_sec}; başlık kırpılır. Hata kodları: INVALID_EXAM_TITLE, UNSAFE_EXAM_TITLE, INVALID_DURATION_SEC.

## Sonraki kontroller
Aktif öğretmen / pasif öğretmen / öğrenci / bulunmayan kullanıcı; iki tabloya yazma, sürüm 1, bağlantı doğrulaması, başarısız isteklerde veri korunması. FR-01 ve AT-03 gerçek kimlik doğrulama yapılmadan tamamlanmış sayılmaz.
