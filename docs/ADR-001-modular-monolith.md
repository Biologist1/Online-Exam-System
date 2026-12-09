# ADR-001 — V2 modüler monolit mimarisi

Tarih: 2026-12-09 | Durum: Önerilen teknik karar; henüz uygulanmadı.

## Bağlam
V1 tarihsel kaynak kopyasında Kod.js sınav durumunu, oturumları, puanlamayı ve kayıtları birlikte yönetir. Kod.js içinde global kapsamda `excelRaporunuDriveaKaydet();` çağrısı (satır 429, v1.0.0-baseline) bulunur. rapor.js Drive, Sheets ve dışa aktarma servislerine; Mail.js MailApp servisine bağımlıdır. Bu yapı okuma işlemlerinden rapor üretimini ayırmayı ve birim testlerini güçleştirir. Gereksinimler: docs/V2_REQUIREMENTS.md.

## Değerlendirilen seçenekler
| Seçenek | Avantaj | Kısıt |
|---|---|---|
| Mevcut tek dosya ağırlıklı yapı | En az başlangıç değişikliği | Bağımlılık ve test zorluğu sürer |
| Modüler monolit, Apps Script + Sheets | Mevcut altyapıyı yeniden kullanma; ayrı sorumluluklar; yerel test | Servis kotaları, Sheets tutarlılık sınırları ve dağıtım modeli korunur |
| Ayrı Node.js API + ilişkisel veri tabanı | Daha güçlü veri kısıtları ve altyapı kontrolü | Sunucu, güvenlik, işletim ve geçiş maliyeti |

## Karar
İlk V2 iterasyonunda modüler monolit yaklaşımı kullanılacaktır. Tek Apps Script uygulaması içinde mantıksal modüller, açık sınırlar ve bağımlılık enjeksiyonu uygulanacaktır. Apps Script dosyaları kendi başına güvenlik sınırı oluşturmaz. Yalnızca gerekli RPC fonksiyonları dışarıya açılacak; diğer yardımcılar özel tutulacak, her erişilebilir işlem sunucu tarafında kimlik ve rol kontrolü yapacaktır. UI'daki rol veya istemci tarafından gönderilen kimlik güvenilir kabul edilmeyecektir. Kimlik sağlayıcı kararı ve yetki matrisi ayrı tasarımda doğrulanacaktır.

## Planlanan dizin yapısı
```
legacy/v1/         # tarihsel referans, dağıtılmaz
src/v2/           # Apps Script dağıtım kökü (ayrı test projesi)
  Api.js
  Auth.js
  ExamService.js
  AttemptService.js
  AnswerService.js
  GradingService.js
  ReportService.js
  NotificationService.js
  Repository.js
  Config.js
  Student.html
  Dashboard.html
  appsscript.json
tests/            # Node.js birim testleri, sahte servisler
  unit/
  integration/
docs/
```
Dosya adları taslak niteliğindedir. V2 kodu ve manifest henüz oluşturulmadı. Apps Script servisleri veri erişim adaptörleri arkasına alınır; Node testleri bu adaptörleri sahte nesnelerle değiştirir. Üretim kimlikleri, erişim bilgileri ve gerçek veriler Git dışında tutulur. DEV için ayrı Script, e-tablo ve rapor klasörü kullanılır; gerçek öğrencilere bildirim gönderilmez.

## Veri ve iş akışları
- Okuma: UI -> yetkilendirilmiş API -> veri erişimi -> yanıt. Durum sorgusu rapor, e-posta veya başka yan etki üretmez.
- Teslim: yetki/sınav durumu/süre kontrolü -> kilit altında tekil attempt kimliğiyle sonuç kaydı -> kilit serbest -> rapor ve bildirim işleri. Sheets tam ACID veri tabanı değildir; kesinti ve yeniden deneme senaryoları ayrıca test edilir. Sonuç kaydı ile iş kuyruğu arasındaki kesintiler için uzlaştırma tasarlanır.
- Rapor: sınav uygulaması kimliği başına bir XLSX dosyası hedeflenir. Yetkili açık talep veya kapanış sonrası kontrollü iş ilk dosyayı oluşturur; sonraki istekler kayıtlı fileId üzerinden içeriği günceller. Kilit, hata sonrası uzlaştırma ve tekrar denemeler tasarlanıp test edilmeden dosya tekilliği garanti edilmez. Drive dosyası içerik güncelleme seçeneği resmi Drive API files.update ile desteklenir.
- Bildirim: sonuç kaydından bağımsız iş, sınırlı tekrar denemesi ve hata kaydı. Dış e-posta servisinde kesin tek teslim garantisi varsayılmaz.

## Test yaklaşımı
İlk regresyon testi AT-02: V1 ve düzeltilmiş V2 davranışı, Drive çağrılarını sayan sahte adaptörle kıyaslanacak. 100 durum sorgusunda hedef 0 yeni rapor dosyasıdır. Sahte adaptör testi gerçek Drive dosya sayısını kanıtlamaz; ayrı DEV Apps Script ortamında entegrasyon testiyle doğrulanır. Ardından AT-09, AT-01, AT-03 ve diğer kabul testleri yürütülür. Apps Script çağrıları ve kotaları pilot yük testinde gözlenir.

## Sonuçlar ve sınırlar
Bu karar önerisi düşük yeniden geliştirme maliyetini önceler. 30 eşzamanlı öğrenci hedefi henüz ölçülmemiştir; Apps Script/Sheets kotaları ve erişim modeli değerlendirilmeden ölçeklenebilirlik garanti edilmez. Gerekirse ilişkisel veri tabanına geçiş ayrı ADR ile değerlendirilir. Gecikme eşikleri, yetkilendirme yöntemi ve veri saklama politikası açık kararlardır.

## Teknik referanslar (erişim: 2026-12-09)
- Google Apps Script Best Practices: https://developers.google.com/apps-script/guides/support/best-practices
- Google Apps Script Quotas: https://developers.google.com/apps-script/guides/services/quotas
- Google Drive API files.update: https://developers.google.com/workspace/drive/api/reference/rest/v3/files/update

Yapay zekâ katkısı: ChatGPT, V1 kod incelemesi ve gereksinimlerden hareketle bu mimari karar taslağını hazırladı. Uygulama ve test henüz gerçekleştirilmedi.
