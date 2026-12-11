# V2 — Çoktan seçmeli soru ekleme sözleşmesi (FR-03)

Durum: DEV tasarım; ilk MVP. Soru düzenleme/silme, görsel medya, bağımsız soru bankası ve diğer soru türleri sonraki adımlarda ele alınır.

## Girdi ve veri kuralları
- Sunucu içi addV2Question_(ownerId, versionId, input); kimlik sağlayıcı bağlanana kadar yalnız sentetik DEV kullanıcıları.
- input tam olarak prompt, options, correct_option_id, points alanlarını içerir.
- prompt kırpılmış 1–4000 karakter; seçenekler 2–5 adet, her biri kırpılmış 1–1000 karakter. Boş metin ve kontrol karakterleri (normal satır sonları hariç) reddedilir. Matematiksel ifadeler ve negatif değerler geçerli olduğundan = + - @ ' ile başlayan metinler literal stringValue olarak saklanır, seçenekler JSON içinde tutulur. Soru dışa aktarımı eklenirse ayrıca formül enjeksiyonuna karşı güvenli serileştirme gerekir.
- options dizisinin her elemanı {id,text} şeklinde; id A–E arasından tek büyük harf, tekrarsız; seçenek metinleri de kırpma sonrası tekrarsız. correct_option_id seçeneklerden birine karşılık gelir.
- points 1–100 aralığında tam sayıdır. Bunlar MVP tasarım sınırlarıdır; toplam sınav puanı 100 olmak zorunda değildir. Puanlama POINTS_ONLY.
- Soru numarası sunucuda atanır: aynı version_id altında max(ordinal)+1. İlk soru 1. İlk iterasyonda silme/sıralama yok; sürüm başına en çok 200 soru.
- Aktif öğretmen, mevcut sürüm, mevcut ve arşivlenmemiş sınav, sınav sahipliği, DRAFT durumu şarttır. PUBLISHED değiştirilemez. Kontroller ve yazma aynı ScriptLock altında.
- question_id sunucu UUID; options_json JSON.stringify ile saklanır. PK, FK, UQ(version_id,ordinal) ve satır kapasitesi kontrol edilir. Tipli Sheets updateCells yazımı ve geri okuma kullanılır.
- Öğrenciye sunulacak veri ayrı bir allowlist ile hazırlanır; correct_option_id gönderilmez. Olay kayıtları ve gerçek oturum yetkilendirmesi ayrı aşamadır.

## İlk saf doğrulama
validateV2QuestionInput_(input) normalize edilmiş yeni nesne döndürür; girdiyi değiştirmez, I/O yapmaz.
Hatalar: INVALID_QUESTION_INPUT, INVALID_QUESTION_PROMPT, UNSAFE_QUESTION_TEXT, INVALID_QUESTION_OPTIONS, INVALID_OPTION_ID, DUPLICATE_OPTION_ID, INVALID_OPTION_TEXT, DUPLICATE_OPTION_TEXT, INVALID_CORRECT_OPTION, INVALID_QUESTION_POINTS.
