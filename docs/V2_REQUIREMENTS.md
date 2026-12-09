# V2 — Yazılım gereksinimleri

Tarih: 2026-12-09 | Durum: İncelenecek taslak (henüz uygulanmadı)

## Kapsam
V1 tarihsel kaynak sürümü (`v1.0.0-baseline`) ve `docs/V1_REVIEW.md` temel alınarak güvenilir, test edilebilir ve tekrar kullanılabilir bir çevrim içi sınav sistemi hedeflenmektedir. V1 üretim sistemi değiştirilmeyecektir. İlk geliştirme aşamasında Apps Script ve Google Sheets altyapısının korunması önerilir; mimari karar sonraki aşamada kesinleştirilecektir. Testler ayrı ortamda sentetik veriyle yürütülür.

## İşlevsel gereksinimler
| ID | Gereksinim | Öncelik | Köken |
|---|---|---|---|
| FR-01 | Öğretmen ve öğrenci yetkilendirmesi | P0 | V1-02 |
| FR-02 | Sınav oluşturma ve düzenleme | P1 | V1-08 |
| FR-03 | Soru bankası yönetimi ve sınav sürümleme | P1 | V1-08 |
| FR-04 | Sınav başlatma ve bitirme | P0 | V1-03, V1-08 |
| FR-05 | Öğrenci sınav oturumu yönetimi | P0 | V1-02, V1-04 |
| FR-06 | Otomatik ve sürümlü cevap kaydı | P1 | V1-05 |
| FR-07 | Sunucu tarafında süre ve durum kontrolü | P0 | V1-03 |
| FR-08 | Sunucu tarafında otomatik puanlama | P0 | Korunacak V1 işlevi |
| FR-09 | Tekil sonuç kaydı ve güvenli yeniden deneme | P0 | V1-04 |
| FR-10 | Kontrollü Excel raporlama | P0 | V1-01 |
| FR-11 | Sonuç kaydından bağımsız e-posta bildirimi | P1 | V1-06 |
| FR-12 | Sınav olaylarının kaydı | P1 | Korunacak V1 işlevi |
| FR-13 | Sınav geçmişi ve arşivleme | P1 | V1-08 |

## Önerilen kabul testleri
| ID | Senaryo | Beklenen sonuç |
|---|---|---|
| AT-01 | Aynı teslim talebi aynı oturum için 10 kez yinelenir | Tek sonuç kaydı; önceki sonuç değiştirilmez |
| AT-02 | Sınav durumu 100 kez sorgulanır | 0 yeni rapor dosyası |
| AT-03 | Yetkisiz yönetim çağrıları yapılır | Talepler reddedilir; veri değişmez |
| AT-04 | Öğrenciye gönderilen soru yanıtı incelenir | Cevap anahtarı bulunmaz |
| AT-05 | 30 sentetik öğrenci eşzamanlı sınav akışı yürütür | Veri kaybı ve mükerrer sonuç sayısı ölçülür; hedef sıfır. Gecikme ve hata oranı ayrıca ölçülür; eşikler pilot öncesinde belirlenir |
| AT-06 | Sunucu cevap kaydını onayladıktan sonra bağlantı kesilir ve geri gelir | Onaylanan cevaplar geri yüklenir; onaylanmamış cevaplar için garanti verilmez |
| AT-07 | E-posta servisi hata verir | Sonuç kaydı korunur, bildirim hatası ayrı kaydedilir |
| AT-08 | Sunucu saatine göre sınav kapalıyken istemci teslim ister | Belirlenen teslim politikası uygulanır; yetkisiz durum değişikliği olmaz |
| AT-09 | Aynı sınav raporu tekrar istenir | Kontrolsüz dosya çoğalması olmaz; sürümleme politikası mimari tasarımda belirlenir |
| AT-10 | Telefon, tablet ve masaüstünde arayüz kontrol edilir | Temel sınav akışı kullanılabilir; klavye erişimi ve okunabilirlik değerlendirilir |

## Açık kararlar ve sınırlar
- P0: kritik; P1: yüksek öncelik. Hedefler ve kapsam öneridir, tamamlanmış özellik değildir.
- Kimlik doğrulama, geç teslim ve ek süre, rapor kimliği/sürümleme politikası, yük testi eşikleri ve saklama süreleri mimari tasarımda netleştirilecektir.
- Gerçek öğrenci bilgileri, gerçek sorular ve erişim bilgileri depoya konulmaz. Olay kayıtları tek başına akademik ihlal kanıtı sayılmaz.
- V1 etiketi tarihsel karşılaştırma noktasıdır; canlı dağıtımla eşleşme ve işlevsel güvenlik doğrulanmamıştır.

## İzlenebilirlik
Her uygulama değişikliği ilgili FR/AT kimlikleri, test koşulları ve gerçek test sonuçlarıyla ilişkilendirilir. İlk teknik öncelik raporlama yan etkisinin izole edilmesi ve AT-02 için tekrarlanabilir test hazırlanmasıdır.

Yapay zekâ katkısı: ChatGPT önceki denetim raporundan hareketle gereksinim ve test taslağını hazırladı. Taslak geliştiricinin değerlendirmesine açıktır; testler henüz çalıştırılmadı.
