# Mühendislik geliştirme günlüğü

Bu günlük gerçek işlem tarihlerini kullanır; önceki çalışmalar geriye dönük olarak açıkça belirtilir. Her önemli adımda amaç, yapılan işlem, kanıt, test durumu ve sonraki adım kaydedilir.

## LOG-001 — 2026-12-09
**Konu:** Mevcut V1 sisteminin incelenmesi ve sürüm kontrolünün başlatılması.

**Geriye dönük bağlam:** İlk sürüm bir üniversite bilişim dersinde uygulanmış, sınav sonuçları elektronik olarak kaydedilmiştir. Geliştirme başlangıcının kesin tarihi bu depo tarafından doğrulanmamaktadır.

**Bugün gerçekleştirilen işlemler:**
- Mevcut sunucu kaynak kodu ve Apps Script proje dosyalarının ekran görüntüsü incelendi.
- Öğrenci arayüzü, öğretmen paneli, ana sunucu kodu, posta ve raporlama modüllerinin varlığı tespit edildi.
- Tekrarlanan rapor dosyalarının üretilmesi ve veri bütünlüğü açısından iyileştirme gereksinimleri belirlendi.
- V2 için modüler mimari, güvenli oturum yönetimi ve sonuç kaydından ayrılmış raporlama yaklaşımı tasarlandı.
- GitHub deposu geliştirici tarafından oluşturuldu, README dosyası yapay zekâ desteğiyle hazırlandı ve commit edildi.

**Karar:** Üretimdeki V1 sürümü değiştirilmeden önce güvenli bir yerel yedek alınacak. Açık depoya yalnızca anonimleştirilmiş kaynaklar ve güvenli belgeler aktarılacak.

**Doğrulama:** Depo erişimi ve README commit işlemi doğrulandı. Uygulama koduna bu aşamada müdahale edilmedi; yeni özellik veya otomatik test henüz çalıştırılmadı.

**Sonraki adım:** Kaynak dosyalarının güvenli yerel yedeğini almak, yapılandırma bilgilerini ayırmak ve V1 temel sürümünü hazırlamak.

**Yapay zekâ katkısı:** Kaynak kodu incelemesi, mimari öneriler, dokümantasyon taslağı ve GitHub işlemleri için ChatGPT kullanıldı. Geliştiricinin gözden geçirmesi ve doğrulaması gereklidir.

## LOG-002 — 2026-12-09
**Konu:** Yerel geliştirme ortamının ön koşul kontrolü.

**Gerçekleşen:** Geliştirici Windows PowerShell üzerinde `node -v` komutunu çalıştırdı. Komut `CommandNotFoundException` hatası verdi. Node.js çalıştırılabilir dosyası mevcut terminalin PATH ortamında bulunamadı.

**Karar:** Apps Script kaynaklarının yerel kopyasını almadan önce Node.js LTS kurulumu veya mevcut kurulumun PATH düzeltmesi yapılacak. Kurulum için `winget install --id OpenJS.NodeJS.LTS -e` önerildi.

**Doğrulama ölçütü:** Yeni PowerShell oturumunda `node -v` ve `npm -v` komutlarının sürüm numarası döndürmesi.

**Durum:** Doğrulama bekleniyor. Üretim uygulamasında değişiklik yapılmadı.

## LOG-003 — 2026-12-09
**Konu:** Node.js kurulumu ve PATH tanılama.

**Gerçekleşen:** Winget kurulum çıktısında yükleyici özeti doğrulandı ve kurulumun başarılı olduğu bildirildi. Mevcut PowerShell oturumunda `node -v` komutu hâlâ CommandNotFoundException hatası verdi.

**Tanı:** Terminalin güncel PATH bilgisini almamış olması olasıdır; kesin neden henüz doğrulanmadı.

**Önerilen işlem:** Yeni PowerShell oturumu açmak, node ve npm.cmd sürümlerini kontrol etmek; gerekirse node.exe dosyasının varlığını kontrol etmek ve mevcut oturumun PATH bilgisini sistem ve kullanıcı değişkenlerinden yenilemek.

**Durum:** Kurulum aracı başarı bildirdi; çalıştırma doğrulaması bekleniyor. Üretim sınav sistemine müdahale edilmedi.

## LOG-004 — 2026-12-09
**Konu:** Node.js çalıştırma doğrulaması.

**Gerçekleşen:** Geliştirici sürüm çıktısını `v26.14.0` olarak bildirdi. Node.js komutunun çalıştığı doğrulandı.

**Sonraki kontrol:** `npm.cmd -v` ile paket yöneticisinin çalıştığını doğrulamak. Ardından clasp kurulumu yapılacak.

**Durum:** Node.js kontrolü başarılı; npm ve clasp henüz doğrulanmadı. Üretim uygulaması değiştirilmedi.

## LOG-005 — 2026-12-09
**Konu:** npm doğrulaması ve Clasp kurulum hazırlığı.

**Gerçekleşen:** Geliştirici npm sürüm çıktısını `11.21.3` olarak bildirdi. Node.js ve npm çalıştırma kontrolleri başarılı.

**Sonraki işlem:** `npm.cmd install -g @google/clasp` ile Clasp kurulumu ve `clasp.cmd --version` ile sürüm doğrulaması.

**Durum:** Node.js ve npm hazır. Clasp kurulumu henüz doğrulanmadı. Üretim sınav sistemi değiştirilmedi.

## LOG-006 — 2026-12-09
**Konu:** Clasp kurulumu ve Google hesabı yetkilendirme hazırlığı.

**Gerçekleşen:** Geliştirici Clasp sürümünü `3.4.1` olarak bildirdi. Node.js, npm ve Clasp çalıştırma kontrolleri başarılı.

**Sonraki işlem:** `clasp.cmd login` ile ilgili Google hesabının yetkilendirilmesi. Kimlik bilgileri, OAuth anahtarları ve üretim verileri GitHub'a aktarılmayacak.

**Durum:** Clasp kurulumu doğrulandı; Google hesabı yetkilendirmesi ve V1 kaynak kodu yedeklemesi bekleniyor. Üretim uygulaması değiştirilmedi.

## LOG-007 — 2026-12-09
**Konu:** Clasp OAuth yetkilendirme hatası.

**Gerçekleşen:** Geliştirici `No credentials found.` hatasını bildirdi. Google hesabı bağlantısı ve kaynak kodu yedeklemesi henüz doğrulanmadı.

**Çözüm planı:** `clasp.cmd login` ile yetkilendirme işlemini yeniden tamamlamak ve `clasp.cmd show-authorized-user` ile doğrulamak.

**Durum:** Yetkilendirme kontrolü bekleniyor. Üretim uygulaması değiştirilmedi. Hassas kimlik bilgileri depoya kaydedilmedi.

## LOG-008 — 2026-12-09
**Konu:** Clasp OAuth yetkilendirmesinin doğrulanması.

**Gerçekleşen:** Geliştirici `clasp.cmd show-authorized-user` komutunun başarılı giriş çıktısını bildirdi. Önceki `No credentials found.` hatası giderildi.

**Sonraki işlem:** Ayrı yerel V1 yedek klasörü oluşturmak, `clasp.cmd list-scripts` ile kaynak projeyi belirlemek ve doğru Script ID üzerinden kaynak dosyalarını indirmek.

**Güvenlik:** E-posta adresi, OAuth yapılandırması ve erişim bilgileri günlüğe eklenmedi. Üretim uygulamasında değişiklik yapılmadı. Kaynak kodunun indirilmesi henüz doğrulanmadı.

## LOG-009 — 2026-12-09
**Konu:** V1 kaynak projesinin belirlenmesi.

**Gerçekleşen:** `clasp.cmd list-scripts` komutu başarıyla üç proje listeledi. Bunların arasından Bilişim Online Sınav projesi adıyla eşleşen kaynak proje belirlendi. Google hesabı ve proje listeleme erişimi doğrulandı.

**Sonraki işlem:** Ayrı V1_Backup klasöründe `clasp.cmd clone-script` ile kaynak dosyalarını indirmek ve `Get-ChildItem -Force` ile dosya listesini doğrulamak.

**Güvenlik:** Üretim proje kimliği ve erişim bilgileri açık GitHub deposuna yazılmadı. Kaynak kodu aktarımı henüz doğrulanmadı. Üretim uygulaması değiştirilmedi.

## LOG-010 — 2026-12-09
**Konu:** V1 kaynak kodunun yerel ortamda yedeklenmesi.

**Gerçekleşen:** Geliştiricinin PowerShell dosya listesi, Clasp ile kaynakların ayrı V1_Backup klasörüne indirildiğini gösterdi. 22:48 yerel saatli yedi dosya listelendi: Kod.js (24696 bayt), Student.html (23881 bayt), Dashboard.html (9049 bayt), rapor.js (3059 bayt), Mail.js (922 bayt), appsscript.json (207 bayt), .clasp.json (276 bayt). Toplam 62090 bayt (yaklaşık 60,6 KiB).

**Karar:** V1 yedeği değiştirilmeden korunacak. Kaynak dosyalarının SHA-256 özetleri alınacak; inceleme için ayrı ZIP hazırlanacak. Açık depoya üretim kimlikleri, şifreler, gerçek sınav soruları ve öğrenci verileri aktarılmayacak.

**Doğrulama:** Yerel dosya listesi geliştirici tarafından bildirildi. Dosya içerikleri, hash çıktıları ve yayımlanmış sürümle birebir eşleşme henüz doğrulanmadı.

**Sonraki adım:** Kaynak dosyalarının güvenlik denetimi ve anonimleştirilmiş V1 temel sürümünün hazırlanması. Üretim uygulamasında değişiklik yapılmadı.

## LOG-011 — 2026-12-09
**Konu:** V1 kaynak arşivinin bütünlük ve statik kod denetimi.

**Gerçekleşen:** Yüklenen ZIP dosyası açıldı; yedi dosya ve toplam 62090 bayt doğrulandı. CRC kontrolü başarılı, SHA-256 özetleri hesaplandı. Node.js 22.16.0 üzerinde beş JavaScript sözdizimi kontrolü başarılı. Raporlama, erişim kontrolü, süre yönetimi, veri bütünlüğü, performans ve hata toleransı bakımından kaynak kodu incelendi. Açık depoya uygun özet `docs/V1_REVIEW.md` dosyasına işlendi.

**Karar:** Üretim kodu ve verileri açık depoya aktarılmayacak. Önce üretim erişimi güvenli hale getirilecek, ardından ayrı geliştirme ortamında sentetik verilerle temel sürüm hazırlanacak.

**Sınırlılık:** Canlı dağıtım sürümüyle eşleşme, kullanıcının yerel SHA-256 listesi ve işlevsel testler henüz doğrulanmadı. Üretim uygulaması değiştirilmedi. Statik inceleme ChatGPT desteğiyle yapıldı.
