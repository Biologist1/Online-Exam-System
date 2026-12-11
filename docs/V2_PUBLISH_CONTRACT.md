# V2 — Sınav sürümü yayımlama (FR-02, FR-03; AT-03)

## MVP davranışı
- Yayımlama, sınav oturumunu açmak değildir. DRAFT -> PUBLISHED sürüm geçişi, ExamRuns yönetiminden ayrıdır.
- Sunucu içi publishV2Exam_(ownerId, versionId) yalnız DEV için; aktif öğretmen, sahiplik, mevcut ve arşivlenmemiş sınav ve DRAFT sürüm requireV2OwnedDraft_ ile kontrol edilir. Kimlik sağlayıcı henüz bağlı değildir.
- Aynı ScriptLock altında sorular okunur, doğrulanır, ardından yalnız ilgili ExamVersions kaydı güncellenir. Soru ekleme de aynı kilidi kullanır.
- 1–200 soru bulunmalı. Sıra numaraları 1..N tam ve tekil olmalı. Yayımlama sırasında boşluk varsa reddedilir; otomatik yeniden sıralama yapılmaz.
- Her sorunun PK ve sürüm bağı, JSON seçenek yapısı, doğru seçenek ilişkisi, metin ve puan kuralları doğrulanır. Var olan normalize edilmiş kayıt değiştirilmez; uygunsuz kayıt reddedilir.
- POINTS_ONLY; maksimum puan soru puanlarının toplamıdır. Toplamın 100 olması zorunlu değildir. Hesaplanan toplam sonuç nesnesinde döndürülür; mevcut şemaya yeni alan eklenmez.
- Sürüm status=PUBLISHED ve published_at sunucu UTC ISO tarihi olarak tek tipli yazımda değiştirilir; diğer alanlar korunur. Geri okuma doğrulaması zorunludur.
- Tekrar yayımlama VERSION_NOT_DRAFT ile reddedilir. Ağ hatası sonrası kör yeniden deneme yapılmaz. Yayımlanmış sürüm düzenlenemez; sonraki iterasyonda yeni sürüm oluşturma.
- Öğrenciye soru gösterimi ayrı yetkilendirilmiş servis ve alan izin listesiyle yapılacaktır. Bu modül öğrenci erişimini başlatmaz.

## Saf soru bütünlüğü yardımcısı
summarizeV2PublishQuestions_(questions,versionId) yalnız ilgili sürümün kayıtlarını alır; I/O yapmaz.
Hatalar:
- PUBLISH_EMPTY_EXAM: boş dizi
- PUBLISH_QUESTION_LIMIT: 200 üzeri
- PUBLISH_INVALID_QUESTION: bozuk kayıt, boş/tekrarlı kimlik, başka sürüm, bozuk JSON, geçersiz ya da normalize edilmemiş soru verisi
- PUBLISH_INVALID_ORDINAL: sıra numarası 1..N dışında, tekrarlı ya da tam sayı değil
Başarılı dönüş: {question_count, max_score}. Girdi sırası değişmez.
