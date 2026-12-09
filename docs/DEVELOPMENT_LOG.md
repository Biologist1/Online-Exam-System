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
