# Mühendislik geliştirme günlüğü

Bu günlük gerçek işlem tarihlerini, teknik kararları, kanıtları, test durumunu ve sonraki adımları kaydeder. Yerel ve uzak çalışma ortamlarında yapılan işlemler ayrı belirtilir. Proje raporunda kullanılan araçlar ve katkılar ders kılavuzuna uygun olarak açıklanacaktır.

## LOG-163 — 2026-12-31

İki hesapla gerçek sınav provasını sonraya bıraktım. Bu adımı tamamlanmış testler arasında saymadım. Literatür taramasını Web of Science Core Collection, Scopus, YÖK Ulusal Tez Merkezi ve TR Dizin üzerinden kendim yürütmeye karar verdim. Her aramada tarihi, sorguyu, filtreleri ve bulunan kayıt sayısını ayrı tutacağım. Ön araştırmada karşıma çıkan yayınları dört veri tabanının sonuçlarına eklemedim. Henüz bu taramaların sonuç sayılarını kaydetmedim.

## LOG-162 — 2026-12-31

31 Aralık 2026 tarihinde Google Apps Script ekranındaki saatle 11.07.07’de testPortalDev çalıştırmasını tamamladım. DEV_HTML length=17789 queue=true presence=true ve DEV_READ_OK tables=10 teacher=false student=false modules=OK çıktılarını okudum. On tablonun okunabildiğini ve iki öğrenci modülünün HTML içinde bulunduğunu doğruladım. Etkin hesap için öğretmen eşleşmesi ve aktif öğrenci kaydı bulunmadı. Gerçek kullanıcı girişi, tarayıcıda PDF yükleme, sınıf yükü ve teslim akışı bu okuma testinin kapsamı dışında kaldı. Okuldaki dağıtımı değiştirmedim.

## LOG-161 — 2026-12-31

LOG-159 sonrasında Apps Script yürütme günlüğünü yeniden kontrol ettim. İlk çalıştırmanın 11.06.01’de MODULES hatasıyla sonuçlandığını gördüm. Öğrenci sayfasının HTML içeriğini önceden işlemek yerine kayıt kuyruğunu ve bağlantı bildirimini önce ham içerikte birleştirdim. Ardından HTML çıktısını oluşturdum. Düzeltmeyi hem DEV projesine hem de GitHub paketleme aracına aktardım.

## LOG-160 — 2026-12-31

45 sentetik öğrenciyle yerel ve sıralı bir deneme yaptım. Her öğrenci için altı cevabı kaydettim, aynı girişe döndüm ve teslim isteğini iki kez gönderdim. 45 sonuç satırı oluştu. Her birinde altı doğru, 14 boş ve 30 puan gördüm. Öğretmen paneli verisinde 45 teslimi doğruladım. Yeni 10 kontrolle dört test dosyasında toplam 81 yerel kontrol geçti. Google servislerini taklit ettiğim için bu sonuçlardan gerçek eşzamanlı kapasite çıkarımı yapmadım.

## LOG-159 — 2026-12-31

ChatGPT desteğiyle PortalDEV.gs dosyasını ayrı Online Exam System V2 - DEV projesine ekledim. Drive’a kaydedildi bildirimini gördüm. testPortalDev işlevini çalıştırmak istediğimde Google yetkilendirme ekranı açıldı. Bu nedenle gerçek bağlantı testi sonucunu alamadım. Okul uygulamasını ve mevcut dağıtımı değiştirmedim.

## LOG-158 — 2026-12-31

Öğretmen hazırlığı, sınav takibi ve öğrenci girişini doGet üzerinden tek uygulamada birleştirdim. Öğretmenin seçtiği kayıtlı öğrenci listesini ve soru biçimini kontrol ettim. Aynı isteğin yeniden gönderilmesinde ikinci bir oturum oluşturmamak için istek kimliğini kullandım. Öğretmenin PDF içeriğini GitHub’a eklemedim.

## LOG-157 — 2026-12-31

node tests/student.cjs komutuyla 24 kontrol çalıştırdım. Tekrar giriş, süre sınırı, yanlış kitapçık, cevap anahtarının ayrılması ve teslimden sonra soruların gizlenmesi gibi durumları sınadım. Diğer iki test dosyasını da yeniden çalıştırdım. Toplam 71 yerel kontrol geçti. Tarayıcı öğelerini ve Google servislerini taklit ettim. Gerçek tarayıcı, Apps Script dağıtımı ve eşzamanlı sınıf yükü doğrulamalarını yapmadım. Öğretmenin PDF taslağını yayımlanmış sürüme bağlama adımını henüz otomatikleştirmedim.

## LOG-156 — 2026-12-31

Geliştirme dalında StudentExam.html ile kayıt kuyruğunu ve bağlantı bildirimlerini birleştirdim. StudentGateway.js içinde etkin Google hesabı ile sınav kaydını eşleştirdim. Aynı öğrenci tekrar geldiğinde mevcut girişini kullanacak şekilde tasarladım. Sunucu tarafında özel görsel taslağı yayımlanmış sorularla karşılaştırıp öğrenciye yalnızca soru metnini, seçenekleri ve varsa görseli ilettim. Eski kişisel giriş kodlarını bu yeni akışa henüz bağlamadım.

## LOG-155 — 2026-12-31

ChatGPT desteğiyle öğrenci ekranını hazırladım. ULTRAFEN 56 denemesinin 20 soru kesitini yalnızca özel prova dosyasında kullandım. Kırk dakikalık sayacı, son beş dakika uyarısını, görsel büyütmeyi, yanıtı silmeyi, soruyu işaretlemeyi ve teslimden önce boş soru sayısını görmeyi ekledim. Çevrimdışı provada yanıtları aynı sekmede tuttum. Bu dosyadan öğretmene yanıt göndermedim.

## LOG-154 — 2026-12-31

ChatGPT desteğiyle geliştirdiğim paneli sekiz kurgusal öğrenciyle örnekledim. node tests/monitor.cjs ile 24 kontrol, node tests/attempt-sync.cjs ile 23 kontrol çalıştırdım. 47 yerel kontrolün tamamının geçtiğini gördüm. Sheets, etkin hesap, ekran öğeleri ve zamanlayıcılar için test taklitleri kullandım. Özel okul sürümüne dağıtım yapmadım. Gerçek tarayıcı davranışını, etkin hesap erişimini, alarm bağlantısını ve eşzamanlı sınıf yükünü henüz doğrulamadım.

## LOG-153 — 2026-12-31

Bağlantı sinyalini son cevap değişikliğinden ayırdım. Öğrenci tarafına 45 saniyelik bağlantı bildirimi, öğretmen paneline 15 saniyelik yenileme ekledim. İki dakikayı aşan sinyalleri gecikmiş olarak gösterdim. Önbellekte bildirim bulamadığımda bağlantı durumunu bilinmiyor olarak bıraktım. Sekmeden ayrılma ve alarm başlangıcı sayılarını ayrı izledim. Sekme olayını tek başına kopya kanıtı olarak yorumlamadım.

## LOG-152 — 2026-12-31

Okulda öğrenci isimlerini ve teslim durumlarını takip etmekte zorlandığım için öğretmen panelini hazırladım. Sınavı açan öğretmenin kimliğini etkin Google hesabı ve sınav sahipliği üzerinden kontrol ettim. Öğrencinin adını, sunucuda kayıtlı yanıt sayısını, son değişikliği ve teslim saatini aynı satıra yerleştirdim. Süresi dolup sonucu bulunmayan girişleri kontrol listesine ayırdım. Öğretmen yanıtına cevap anahtarını ve öğrenci e-postalarını eklemedim.

## LOG-151 — 2026-12-31

Geliştirme dalında node tests/attempt-sync.cjs komutuyla 23 yerel kontrol çalıştırdım ve tamamının geçtiğini gördüm. Teslim yanıtını kaybettirip isteği yinelediğimde tek sonuç elde ettim. Otomatik kayıt sürerken teslimi başlattığımda son değişikliği de sonuçta gördüm. Süre dolumu denemesinde sunucuda kalan altı doğru ve 14 boş yanıttan 30 puan elde ettim. Sheets, tarayıcı belleği, zamanlayıcı ve kilit davranışlarını taklit ettim. Bu denemeleri gerçek sınıf yükünde veya canlı dağıtımda yapmadım. Bir sonraki adımda öğretmen panelinde kayıt zamanını, cevap sayısını ve kesinleşen teslimleri göstereceğim.

## LOG-150 — 2026-12-31

AttemptQueue.html içinde değişen yanıtları aynı sekmenin oturum belleğinde tuttum. 15 saniyede bir yalnızca bekleyen değişiklikleri gönderdim. Bağlantı geri geldiğinde bekleyen isteği yeniden denedim. Teslim onayı ulaşana kadar teslimi beklemede tuttum. Süre dolduktan sonra yapılan ilk eşitlemede sunucunun daha önce kaydettiği cevapları puanlamayı seçtim. Sekmenin kapatılması durumunda henüz iletilmeyen yanıtların kurtarılmasını garanti edemiyorum. Hiçbir istemci dönmezse teslimi tamamlayacak bağımsız sunucu tetikleyicisini henüz bağlamadım.

## LOG-149 — 2026-12-31

Okul uygulamasında karşılaştığım onay sorununu V2 geliştirme ortamında ele aldım. AttemptSync.js içinde öğrencinin kendi açık sınavına öğretmen onayı beklemeden dönebilmesi için sunucunun doğruladığı öğrenci kimliğini ve sınav kaydını kontrol ettim. Eski bir yanıtın daha yeni kaydı ezmesini sürüm kontrolüyle engelledim. Son cevapları, sonucu ve teslim durumunu tek bir Sheets toplu yazma isteğinde birleştirdim. Aynı teslim tekrar geldiğinde mevcut kaydı döndürdüm. Bu modülü özel okul kopyasına bağlamadım.

## LOG-148 — 2026-12-31

ULTRAFEN 56 denemesini hem gömülü örnek olarak hem de dosya seçme akışı üzerinden Node.js ortamında sınadım. Her iki denemede dört sayfadan 20 soru elde ettim. Oluşturduğum kesitleri görsel olarak inceledim. Geçici bir anahtarla 20 × 5 = 100 puanı ve A–D dışındaki yanıtların reddedildiğini kontrol ettim. Gerçek cevap anahtarını doğrulamadım. Tarayıcı etkileşimlerini ve canlı sınava aktarımı henüz sınamadım.

## LOG-147 — 2026-12-31

İlk prototipte yalnızca metni aldığım için grafik ve görsel seçeneklerin kaybolduğunu gördüm. ChatGPT desteğiyle PDF sayfalarını çizdirip soru alanlarını görsel olarak ayıran bir önizleme ekledim. ULTRAFEN 56 için kesim sınırlarını ayrıca ayarladım. 20. sorunun yanındaki cevap anahtarı ve çözüm QR kodunu öğrenci kesitinin dışında bıraktım. Başka PDF’lerde otomatik sınırların öğretmen tarafından kontrol edilmesi gerekiyor.

Görselli öğretmen taslağını ayrı bir JSON biçiminde hazırladım. Eski V2 soru hizmeti bu yeni biçimi henüz doğrudan almıyor. Örnek PDF’yi ve soruları açık depoya eklemedim.

## LOG-146 — 2026-12-31

İki sayfalık, 20 soruluk sentetik bir PDF ile yerel test yaptım. Node.js ortamında tarayıcı öğelerini taklit ederek 20 sorunun ayrıştırıldığını, son sorunun ilk seçeneğinin beklediğim değerle eşleştiğini ve toplam puanın 100 olduğunu doğruladım. Eksik, fazla, boş veya geçersiz cevap anahtarını ve yedi hatalı soru örneğini denedim. Bu örneklerde taslak indirme adımının kapalı kaldığını gördüm.

Test ortamında Chromium başlatılamadığı için gerçek tarayıcıda dosya indirmeyi ve mobil görünümü doğrulayamadım. Bu sonuçları okul uygulamasından ayrı tuttum. Bir sonraki adımda kayıt ve teslim akışını bağlantı kesintisi altında sınayacağım.

## LOG-145 — 2026-12-31

Öğretmenin elindeki testi yeniden yazmadan sınava dönüştürebilmesi için ChatGPT desteğiyle yerel bir PDF aktarım prototipi hazırladım. PDF.js ile metni çıkardım ve soruları V2’deki validateV2QuestionInput_ işlevinin beklediği biçime dönüştürdüm. Öğretmenin metni düzenleyebileceği, cevap anahtarını ayrı girebileceği ve öğrenciye görünecek soru metinlerini kontrol edebileceği bir ekran tasarladım. İndirilen JSON dosyası cevap anahtarını içerdiği için bu dosyayı yalnızca öğretmen kullanımına ayırdım.

İlk sürümün kapsamını tek sütunlu, seçilebilir metin içeren testlerle sınırladım. Taranmış sayfalar için OCR ve soru görsellerinin aktarımını henüz eklemedim. Prototipi canlı sisteme bağlamadım.

## LOG-144 — 2026-12-31

22 ve 24 Aralık’taki okul uygulamasında karşılaştığım sorunları yeniden değerlendirdim. Bazı öğrenciler sınava girerken veya yanıtlarını teslim ederken öğretmen onayı istendiğini bildirdi. Bazı öğrenciler de sunucudan kayıt onayı alamadı. O sırada hangi yanıtların kalıcı olarak kaydedildiğini kesinleştiremedim. Sekme değişikliği ve tekrarlayan alarm kayıtlarında öğrencileri adlarıyla takip etmekte zorlandım.

Önceliği öğrencinin kaldığı yerden devam edebilmesine ve teslim sonucunu görebilmesine verdim. Bağlantı kesildiğinde kayıtlı yanıtların ve kalan sürenin korunmasını, aynı teslim isteği tekrarlandığında tek sonuç oluşmasını sınayacağım. Okulda kullandığım sürüm ile develop dalındaki kodun birebir aynı olduğunu henüz doğrulamadım.

## LOG-143 — 2026-12-22

00.58.30–00.58.36 arasında provaOtomatikTest işlevini çalıştırdım. Yürütme günlüğünde PROVA BAŞARILI | 6 doğru, 14 boş, 30 puan | Tek otomatik teslim sonucunu gördüm. Bu sonuçla sentetik sunucu testini doğruladım. Gerçek tarayıcıyı, zaman tetikleyicisini, güncel dağıtımı ve eşzamanlı öğrenci yükünü henüz doğrulamadım. Özel sınav sorularını, cevap anahtarlarını ve kişisel verileri açık depoya eklemedim. Genel V2 koduna entegrasyonu bu kayıt kapsamında yapmadım.

## LOG-142 — 2026-12-22

İlgili sınav grubuna kişisel giriş kodu ve sınav bağlantısı gönderme işlevini 00.57.16–00.57.27 arasında çalıştırdım. Yürütme günlüğünde 45 e-posta gönderildiğini gördüm. Alıcıların e-postaları teslim aldığını veya bağlantıyı açtığını doğrulamadım. Gönderim kayıtlarını ve adresleri depoya almadım.

## LOG-141 — 2026-12-22

Kişisel giriş kodu üretme işlevini 00.55.39–00.55.41 arasında çalıştırdım ve hata bildirilmediğini gördüm. Kodları tek tek bağımsız olarak denetlemedim; gerçek kodları depoya eklemedim.

## LOG-140 — 2026-12-22

00.55.06–00.55.09 arasında öğrenci aktarımını çalıştırdım. Yürütme günlüğünde 77 yeni öğrencinin aktarıldığını gördüm. Böylece bu aktarım için öğrenci e-postalarını elle girme gereksinimini ortadan kaldırdım.

## LOG-139 — 2026-12-22

Özel sınav kopyasına Classroom öğrenci aktarımını ekledim. Google Classroom API üzerinden sınıf listeleme işlevinin 00.54.11'de başarıyla tamamlandığını yürütme günlüğünden doğruladım. İki hedef sınıfı eşleştirdim. Sınıf kimliklerini ve öğrenci bilgilerini açık depoya almadım.

## LOG-138 — 2026-12-22

Prova tablosunda 6 doğru, 0 yanlış, 14 boş ve 30 puan gördüm. Teslim türünün Öğrenci olduğunu belirledim. Bu nedenle otomatik teslim beklentisiyle çalışan kontrolün başarısız olduğunu tespit ettim. Manuel teslimi ve puanlamayı gözlemledim; bu kayıtla otomatik teslimi doğrulamadım.

## LOG-137 — 2026-12-22

Deneme ekranında cevapların geri geldiğini, kalan sürenin korunduğunu ve yeni işaretlemelerin kaydedildiğini kullanıcı gözlemiyle doğruladım. Bu gözlem internet kesintisini kapsamıyor.

Özel sınav kopyası için bağımsız bir kurulum dosyası hazırladım. Sunucu saatine bağlı otomatik teslim, değişiklik olduğunda 15 saniyelik kayıt, sürüm denetimi, bağlantı dönüşünde yeniden gönderim ve kişisel giriş kodu ekledim. Mevcut dağıtımı ve genel DEV kodunu değiştirmedim.

Google hizmetlerini yerel olarak taklit ederek iki formda 30'ar sıralı oturum, tekrarlı teslim, oturum devri ve süre sonu kontrollerini geçtim. Öğrenci ekranı simülasyonunda bağlantı yokken girilen altı yanıt yeniden bağlantı ve sayfa yüklemesi sonrasında korundu. Örnek provada tek otomatik teslim ve 30 puan doğrulandı. Gerçek tarayıcı, Google tetikleyicisi, ayrı öğrenci hesabı ve eşzamanlı yük doğrulaması bekliyor. Özel sınav içeriğini depoya eklemedim.

## LOG-136 — 2026-12-22

Deneme sayacını 00.15.37’de 40 dakika olarak başlattım. Aynı deneme hesabıyla yeni bir oturum açmayı denediğimde öğretmen onayı gerektiği uyarısını gördüm. TestSonuclari sekmesinde bu hesaba ait tek bir satır bulunduğunu, teslim alanının boş kaldığını ve beş işaretli yanıtın konumlarıyla birlikte korunduğunu doğruladım. Onay sonrası devri ve yanıtların yeni oturumda ekrana yansımasını henüz sınamadım.

## LOG-135 — 2026-12-22

Apps Script ortamında recoveryServiceTest işlevini çalıştırdım. 00.10.42’de on kontrolün tamamı geçti. Beş işaretli ve 15 boş yanıtı okudum. Satır kopyası üzerinde kalan süreyi, yanıtların konumunu ve önceki duraklamayı kontrol ettim. Test sonunda kaynak satırın değişmediğini doğruladım.

Deneme ekranına özel bir oturum devri modülü hazırladım. Yerel simülasyonda onaysız girişin reddini, tek kullanımlık onayla devir işlemini, kayıtlı yanıtların korunmasını ve eski oturumun yeni giriş yolunda reddini kontrol ettim. Gerçek test tablosundaki oturum değişikliğini ve tarayıcıda yanıtların yüklenmesini henüz sınamadım.

## LOG-134 — 2026-12-22

Test tablosunda tek açık deneme kaydı ve beş işaretli yanıt gördüm. Taslağı değiştirmeden oturum devrini bellekte sınayan bir kurtarma provası hazırladım. Yerel ortamda tablo erişimini ve yardımcı bağımlılıkları taklit ederek 10 kontrolü geçtim. Eski oturumun reddini yalnızca satır kopyası üzerinde sınadım. Apps Script yürütmesini, kalıcı oturum devrini ve tarayıcıda cevapların geri yüklenmesini henüz doğrulamadım.

## LOG-133 — 2026-12-22

V1.2 denemesinde sireni duydum. TestOlaylari sekmesinde 00.07.17’de ayrılma ve siren döngüsünün başlaması, 00.07.26’da sınava dönüş, 00.07.30’da yeniden ayrılma ve ikinci siren başlangıcı kayıtlarını gördüm. Dokuz saniye iki olay arasındaki süredir. Sesin dönüş anında kesildiğini gösteren bağımsız bir kayıt yok. Bu kontrolü deneme ekranında yaptım.

## LOG-132 — 2026-12-22

Son beş dakika provasında sayacın devam ettiğini gözlemledim. Duraklamanın kesin süresini ayrıca ölçmedim. Güvenlik sirenini öğrenci geri dönene kadar tekrarlayacak biçimde yerel V1.2 kopyasında düzenledim. Tek ayrılış için tek ses kaynağı ve tek sayaç artışı olduğunu, dönüşte, sınav tamamlandığında ve sayfa kapanırken durdurma çağrısını simülasyonda kontrol ettim. Son beş dakika uyarısını değiştirmedim. Yeni siren döngüsünü henüz gerçek cihazda sınamadım.

## LOG-131 — 2026-12-22

Deneme sınavında öğrenci ekranını açtım ve sayacın göründüğünü doğruladım. Son beş dakika uyarısının sesini, onay sonrası devamı ve onaysız durumda 10 saniye sınırını henüz tarayıcıda sınamadım. Canlı dağıtımı değiştirmedim.

## LOG-130 — 2026-12-21

TimerService V2 için timerServiceTest işlevini Apps Script ortamında çalıştırdım. 23.55.59’daki yürütme çıktısında 18 kontrolün tamamının geçtiğini gördüm. Aynı anda bir oturumun 04:59, diğerinin 04:56 göstermesini, tekrar onayın süreyi uzatmamasını ve ikinci duraklamanın engellenmesini doğruladım. Simülasyonda duraklamasız, üç saniye duraklayan ve onay vermeyen oturumlar sırasıyla 2400, 2403 ve 2410. saniyelerde tamamlandı.

Bu test süre hesabını kapsadı. Öğrenci ekranındaki geri sayımı, uyarının zamanlamasını ve süre dolunca sunucuda teslimi henüz doğrulamadım.

## LOG-129 — 2026-12-21

Apps Script yürütme günlüğünde 14/14 başarılı test gördüm. Çıktının herkes için 10 saniyelik duraklama kullanan ilk test kümesine ait olduğunu belirledim. Oturuma özel duraklama hesaplayan V2 dosyasını hazırladım. Yerel Node.js ortamında yönetici doğrulamasını taklit ederek 18/18 kontrolü geçtim. Duraklamasız, üç saniyede onaylanan ve onaysız örneklerde bitişi sırasıyla 2400, 2403 ve 2410. saniyelerde doğruladım. V2 için Apps Script testi, ekran bağlantısı ve otomatik teslim henüz doğrulanmadı.

## LOG-128 — 2026-12-21

Düzelttiğim güvenlik modülünü deneme ekranında sınadım. Sekme değiştirdiğimde test düğmesine basmadan sireni duydum. TestOlaylari sekmesinde 23.50.38’de aynı oturum için ayrılma, odak kaybı ve SES_MOTORU_KONTROL kayıtlarını gördüm. Ses motoru “running | SIREN_PLANLANDI” durumunu bildirdi. Kaydı cihazdaki işitsel gözlemimle birlikte doğruladım. Bu deneyi yalnızca deneme ekranında gerçekleştirdim. Canlı sürüm ve diğer cihazlar için henüz doğrulama yapmadım.

## LOG-127 — 2026-12-21

Güvenlik modülünde kaldırılan test düğmesinden kalan geçersiz satırı ve ayrılma işlevinde eksik olan siren çağrısını belirledim. Yerel V1.1 kopyasında satırı kaldırdım, siren çağrısını ekledim ve ses durumunu aynı işlemde kayda gönderdim. Tarayıcı olaylarını ve ses motorunu taklit ederek tek ayrılışta üç tonun bir kez planlandığını, sayacın bir arttığını, dönüşte pencerenin açıldığını ve sınav dışında alarm tetiklenmediğini sınadım. Gerçek cihazda sesin duyulduğunu henüz doğrulamadım.

## LOG-126 — 2026-12-21

Sınava girişte ses motorunu etkinleştirmeyi denedim. Sekme geçişinde sireni yine duymadım. TestOlaylari sekmesinde 23.42.39’da ayrılma ve odak kaybını, 23.42.57’de dönüşü gördüm. SES_MOTORU_KONTROL kaydını bulamadığım için ses motorunun durumunu doğrulayamadım. Tarayıcının sesi engellediği sonucuna varmadım.

## LOG-125 — 2026-12-21

Ses testi düğmesini kullanmadan deneme sınavına girdim. Sekme değişikliğinde sireni duymadım, geri döndüğümde görsel uyarıyı gördüm. TestOlaylari sekmesinde 23.40.06’da odak kaybı ve ayrılma, 23.40.12’de dönüş kaydını doğruladım. Sesin neden duyulmadığını henüz belirlemedim. Bir sonraki denemede ses motorunun durumunu ve siren çağrısını ayrı olarak izleyeceğim.

## LOG-124 — 2026-12-21

Sekmeden ayrıldığımda ilk sesli uyarıyı duymadım. Deneme ekranına geçici bir ses testi düğmesi ekledim. Farklı tonları dinledikten sonra 750–1450 Hz arasında değişen üç tekrarlı sireni seçtim. Test düğmesine bastığımda sireni duyduğumu doğruladım. Sekmeden ayrılma anında yeni sirenin otomatik çalmasını henüz doğrulamadım.

## LOG-123 — 2026-12-21

Deneme ekranında beşinci ve altıncı soruları işaretledikten sonra test tablosunu kontrol ettim. Mevcut oturumun yanıt hücresinde beş işaretli ve 15 boş yanıt bulunduğunu, teslim alanının boş kaldığını doğruladım. Bu gözlemle tarayıcıdan taslak kaydını doğruladım. Kayıt aralığını ayrıca ölçmedim.

Sayfayı aşağı kaydırınca kayıt bildirimini göremediğimi fark ettim. Bildirimi sabit başlık panelinde sınav adının hemen altına taşımaya karar verdim. Kaydırma davranışını değişiklikten sonra yeniden sınayacağım.

## LOG-122 — 2026-12-21

autoSaveDatabaseTest işlevini 23.26.12–23.26.16 arasında ayrı test tablosunda çalıştırdım. İlk yazımın ve değiştirilen yanıtın hücreden geri okunarak doğrulandığını, aynı yanıt dizisi tekrar gönderildiğinde NO_CHANGE döndüğünü gözlemledim. Üç kontrol de geçti. İşlemden sonra tabloyu tekrar okudum. Başlık dahil sekiz satır vardı. Açık test oturumunda teslim ve yanıt hücrelerinin boş, oturum kimliğinin yerinde olduğunu doğruladım.

Bu deneyde sunucu işlevini doğrudan çağırdım. Tarayıcıdan 15 saniyelik kayıt döngüsünü ve bağlantı kesintisinden sonra kurtarmayı henüz sınamadım.

## LOG-121 — 2026-12-21

AutoSaveService.gs içindeki autoSaveServiceTest işlevini çalıştırdım. Tümü boş, tümü A, tümü E, dönüşümlü beş seçenek ve boşluklar içeren karma yanıt dizilerini metne çevirip yeniden diziye dönüştürdüm. Beş örneğin tamamında ilk diziyi kayıpsız elde ettim. Yürütme günlüğünde 23.24.25’te işlemin tamamlandığını gördüm.

Test tablosunda daha önce açtığım deneme oturumunun teslim ve yanıt hücrelerinin boş olduğunu kontrol ettim. Bu aşamada hücreye yazmayı, değişiklik yokken yazmayı atlamayı veya 15 saniyelik tarayıcı döngüsünü henüz doğrulamadım.

## LOG-120 — 2026-12-21

Otomatik kayıtta mevcut öğrenci satırının Yanıtlar hücresini kullanmaya karar verdim. Öğrenci ekranında 15 saniyede bir değişiklik kontrolü yapmayı, yalnızca değişen yanıtları göndermeyi ve sunucuda teslim edilmiş kayıtların üzerine yazmayı engellemeyi planladım. Yedekleme sırasında dosya, rapor veya yeni sonuç satırı oluşturmayacağım ve e-posta göndermeyeceğim.

Sınav süresini ortak başlangıçtan itibaren 40 dakika olarak belirledim. Sekme değişiminde süreyi durdurmayacağım. Son beş dakika uyarısı için öğrenci başına bir kez, onaya kadar en fazla 10 saniye duraklama öngördüm. Bu kararları henüz canlı dağıtımda doğrulamadım.

## LOG-119 — 2026-12-21

Deneme ekranında öğrenci oturumunu açtım ve sınav ekranına döndüğümde görsel uyarıyı gördüm. Test tablosunda oturumun açıldığını, ayrılma ve odak kaybının aynı saniyede, dönüşün beş saniye sonra kaydedildiğini doğruladım. Aynı geçişte oluşan iki olay kaydını iki ayrı ayrılma olarak yorumlamadım. Görsel uyarıyı ekran görünürlüğünü kaybettiği sırada kısa bir sesle desteklemeyi planladım. Sesli uyarıyı henüz test etmedim.

## LOG-118 — 2026-12-21

Deneme ekranına sekme değişimi ve odak kaybından sonra uyarı göstermeyi amaçlayan modülü ekledim. Deneme oturumları, teslimler ve olay kayıtları için ayrı işlevler hazırladım. Test sınavını başlatmak için testSinaviBaslat işlevini çalıştırdım. Yürütme günlüğünde “TEST SINAVI BAŞLATILDI” mesajını ve işlemin 23.04.30’da tamamlandığını gördüm.

Bu aşamada yalnızca başlatma komutunun başarıyla tamamlandığını doğruladım. Deneme ekranının açılmasını, uyarı sayacını, olay kaydını ve tarayıcıdan teslimi henüz sınamadım. Canlı dağıtımı güncellemedim.

## LOG-117 — 2026-12-21

puanlamaTesti işlevini çalıştırdım. Her iki form için tam doğru, karma ve tümü boş yanıtlarla altı sentetik kayıt oluşturdum. TestSonuclari sekmesinin 2–7. satırlarını geri okudum. Her kayıttaki 20 yanıtı öğretmen anahtarıyla karşılaştırarak doğru, yanlış, boş sayılarını ve puanı yeniden hesapladım. Her iki grupta da 100, 75 ve 0 puanları doğruladım. Altı oturum kimliğinin birbirinden farklı olduğunu gördüm.

Bu adımda test işlevinin hesaplamasını ve Google E-Tablolar'a kaydı doğruladım. İşlev doğrudan satır eklediği için bu deney öğrenci ekranından teslimi, submitExam çağrısını veya tekrarlı teslim denetimini kapsamıyor.

## LOG-116 — 2026-12-21

Öğretmen anahtarındaki cevap dizilerini yerel ortamda inceleyip kısa tekrarlar saptadım. Sınav içeriğini ve cevap dizilerini depoya eklemedim. Yerel kod kopyasında Google hizmetlerini taklit ederek PDF anahtarından ürettiğim yanıtları submitExam işleviyle değerlendirdim. Her formda toplamı 20 olan 231 doğru, yanlış ve boş sayısı kombinasyonunun her biri için bir örnek kullandım. 462 örneğin tamamında sayımlar ve doğru başına 5 puan hesabı beklentimle eşleşti. Canlı dağıtımı veya Google E-Tablolar'a yazımı bu deneyde sınamadım.

## LOG-115 — 2026-12-21

Apps Script editöründe soruHavuzuTesti işlevini çalıştırdım. Yürütme günlüğünde her iki grubun da testi geçtiğini gördüm. Her formda 20 soru, her soruda beş dolu seçenek ve geçerli bir cevap indeksi bulunduğunu doğruladım. Her formda A, B, C, D ve E seçeneklerinin dörder kez doğru cevap olarak işaretlendiğini gördüm. Soru metinlerinin başındaki ve sonundaki boşlukları kaldırıp Türkçe küçük harfe dönüştürdüğümde 40 benzersiz metin elde ettim.

Bu testte cevapların konu bakımından doğruluğunu, puanlama işlevini veya sonuçların tabloya yazılmasını sınamadım.

## LOG-114 — 2026-12-21

Deneme kayıtlarını gerçek sınav sonuçlarından ayrı tutmak için TestModu.gs dosyasında testKurulumuYap işlevini çalıştırdım. Yürütme günlüğünde işlemin 22.48.51’de başladığını ve 22.48.55’te tamamlandığını gördüm. Oluşturduğum ayrı Google E-Tablolar dosyasında TestSonuclari sekmesinin 10, TestOlaylari sekmesinin 5 sütun başlığını ve Europe/Istanbul saat dilimini doğruladım.

Bu adımda yalnızca test tablosunu hazırladım. Öğrenci ekranını henüz bu tabloya bağlamadım. Deneme oturumunu, puanlamayı ve teslim kaydını sonraki adımlarda sınayacağım.

## LOG-113 — 2026-12-21

Kurulumu çalıştırdım ve yürütmenin tamamlandığını gördüm. İki grubun sonuç sekmelerindeki onar sütunu, olay kaydındaki beş sütunu ve İstanbul saat dilimini kontrol ettim. Web uygulamasını kendi hesabım altında çalışacak ve Google hesabıyla erişilebilecek şekilde dağıttım. Dağıtım açıklamasında V1.1 adını kullandım. Apps Script üzerinde 1 numaralı sürümün etkin olduğunu doğruladım.

Yayımlanan bağlantıyı sınav gününden önce kendi hesabımla açtım. “Bugün planlanmış bir sınav bulunmuyor.” mesajını gördüm. Sorular görüntülenmedi. Sınavı başlatmadım. Ayrı bir öğrenci hesabıyla giriş, canlı cevap teslimi ve puanın tabloya yazılması adımlarını henüz sınamadım. Google hesabıyla erişim, beyan edilen e-posta adresini ve grup üyeliğini doğrulamıyor.

## LOG-112 — 2026-12-21

Google hesabıma yeniden erişince eski sınav dağıtımını ve V2 geliştirme ortamını koruyarak ayrı bir Apps Script projesi oluşturdum. İki formu ve V1 öğrenci ekranını içeren kodu editöre aktardım. Editörün işlev listesinde özel işlevleri göremeyince yönetici hesabını denetleyen kurulumuYap, sinaviBaslat ve sinaviBitir işlevlerini ekledim. Editördeki metni aktardığım kaynakla karşılaştırdım ve üç işlevin menüde bulunduğunu doğruladım.

Kurulumu başlattığımda Google, uygulamanın doğrulanmadığını bildirdi. İzin aşamasında durdum. Sonuç tablosunun oluşturulduğunu, yetki kontrollerinin Google ortamındaki davranışını ve öğrenci erişimini henüz doğrulamadım. Web uygulamasını dağıtmadım ve sınavları açmadım.

## LOG-111 — 2026-12-21

**Konu**  
İki ayrı sınav için V1 öğrenci ekranını özel bir Apps Script kopyasına uyarladım. V2 geliştirme dalındaki ExamRuns çalışmasını ayrı tuttum.

**Uygulama**  
80 soruluk havuzdan her konu için grup başına iki soru seçtim. İki formda ortak soru bulunmadığını ve seçeneklerin kaynaktaki sırayı koruduğunu kontrol ettim. Her formu 20 soru ve doğru başına 5 puan olacak şekilde düzenledim. Soru setini sunucunun İstanbul tarihine bağladım. Her uygulamayı öğretim elemanının başlatıp kapatacağı şekilde tasarladım. Yeni girişleri kapattıktan sonra mevcut oturumların cevaplarını iletmesi için 90 saniye tanıdım. Grup kayıtlarını ayrı sekmelere ayırdım. Gerçek soru setlerini, cevap anahtarlarını ve öğrenci kayıtlarını depoya yüklemedim.

**Doğrulama ve sınırlar**  
Google hizmetlerini yerel ortamda taklit ederek iki grup için kapalı sınavı, yanlış gün talebini, aynı oturumla dönüşü, ikinci oturumun reddini, eksik cevap dizisini, tekrarlı teslimi ve kapanış süresini kontrol ettim. 20 doğru ile 100, 18 doğru, bir yanlış ve bir boş ile 90 puan elde ettim. Google hesabı yeniden doğrulama istediği için canlı dağıtımı ve gerçek Sheets yazımını henüz doğrulamadım. E-posta beyanı öğrenci kimliğini veya sınıf üyeliğini doğrulamıyor. Önceki dağıtımı değiştirmedim.

**Sonraki adım**  
Özel kopyayı Google ortamında kurup öğrenci ekranını ve kayıtları denetleyeceğim.

## LOG-110 — 2026-12-11
**Konu:** Ara rapor geliştirme kapsamının kapatılması ve final dönemi planı.

**Karar:** Geliştiricinin talebiyle ara rapor için yeni işlev geliştirme, başarılı yayımlama entegrasyonu (LOG-109) sonrasında durduruldu. Mevcut V2 DEV sürümü ara raporun teknik dayanağıdır. V1 ve üretim dağıtımı değiştirilmez.

**Doğrulanmış durum:** 12 tablo/82 alan, 161/161 yerel birim testi (LOG-108), Users INSERT 9 kontrol, atomik yazma 3 kontrol, taslak oluşturma 10 kontrol (regresyon LOG-104), soru ekleme 13 kontrol (LOG-103), yayımlama 13 kontrol (LOG-109). Raporlama ve kilit deneyleri önceki günlüklerde yer alır. Başarısız deneyler ve düzeltmeler LOG-100–103 içinde korunur. Bu kontroller ayrı deneylerdir; üretime hazır sistem veya tüm kabul testlerinin tamamlandığı anlamına gelmez.

**Final kapsamı:** ADIM 5.9 ExamRuns yönetiminden devam; öğrenci katılımı/oturum ve süre, cevap kaydı, puanlama/tekil sonuç, kimlik doğrulama, olay kaydı ve gözetim uyarıları, öğretmen/öğrenci arayüzleri, rapor ve e-posta entegrasyonu, yük/güvenlik/eşzamanlılık/kesinti ve uçtan uca kabul testleri. Ara raporda mevcut prototip, gerçek bulgular, sınırlılıklar ve açık işler ayrı gösterilir. Yeni uygulama kodu bu kapanış adımında eklenmedi.

## LOG-109 — 2026-12-11
**Konu:** Gerçek DEV sınav yayımlama entegrasyon testi.

**Gerçekleşen:** Uzak PublishService.js blob cdc03146abc874c54118c052a127a5b1534abc58 içinde PUBLISHED ve UTC tarih geçişi doğrulandı. testDevExamPublication 15:43:01'de başladı, 15:43:51'de EXAM_PUBLICATION_OK döndürdü, 15:43:52'de tamamlandı (Europe/Istanbul). passed=13, fixtureCleanup=true. Kontroller: fixture_users, empty_exam_rejected, other_teacher_rejected, student_rejected, published_summary, published_utc_timestamp, published_preserves_fields, exact_version_readback, other_draft_preserved, repeat_publication_rejected, question_add_after_publish_rejected, questions_and_versions_preserved, no_exam_run_created. Toplam deney yaklaşık 51 saniye sürdü; tek yayımlama gecikmesi değildir.

**Sonuç ve sınır:** Yayımlama işlevi gerçek DEV koşusunda başarılı. Kimlik sağlayıcı, eşzamanlı yarış testi ve belirsiz yazım sonrası uzlaştırma açık. Yayımlama öğrenci erişimi veya oturum açma sağlamaz. Sıradaki adım FR-04/FR-07 için ExamRuns durum ve zaman sözleşmesi, ardından oluşturma/açma/kapama servisleri.

## LOG-108 — 2026-12-11
**Konu:** Kilitli yayımlama servisi birim testleri ve gerçek DEV entegrasyon hazırlığı.

**Gerçekleşen:** 4269f05..83a0356 fast-forward başarılı. PublishService.js yerel durum geçişi const published = {...version, status: 'PUBLISHED', published_at: new Date().toISOString()}; ile tamamlandı. node --check başarılı. node --test tests/unit: tests=161, pass=161, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=330.1759. Önceki 144 ve yeni 17 test başarılı. Hedef sürüm, ilgili soruların puan toplamı, yetki ve veri bütünlüğü retleri, kilit zaman aşımı, API hatası ve hedef/diğer sürüm geri okuma uyuşmazlıkları kontrol edildi. src/v2/PublishChecks.js (a1b0083) eklendi ve uzak kaynak yeniden okundu. 13 gerçek kontrol: üç sentetik kullanıcı, iki taslak (biri boş), iki soru, boş sınav ve yetki retleri, 25 puan özeti, UTC zaman, alanların korunması, fiziksel durum doğrulaması, diğer taslak, tekrar yayımlama ve yayımlama sonrası soru ekleme retleri, veri korunması ve ExamRuns oluşturulmaması. Temizlik yalnız eşleşen sentetik kayıtlar için, API tipli okuma kontrolü altında yapılır.

**Sınır:** 330.1759 ms toplam yerel test süresidir. Yerel PublishService.js henüz push edilmedi; gerçek yayımlama entegrasyonu çalıştırılmadı. Test başlangıçta boş hedef tablolar ve başka yazıcı olmaması koşuluyla çalışır. Belirsiz yazımda temizleme reddedilebilir. Gerçek kimlik, eşzamanlılık ve idempotans açık. Sonraki adım: commit/rebase/push, DEV aktarımı ve testDevExamPublication.

## LOG-107 — 2026-12-11
**Konu:** Yayımlama ön kontrolü uzak kaynak doğrulaması ve kilitli yayımlama servisi hazırlığı.

**Gerçekleşen:** 9d9f04c yerel commit rebase sonrası 4269f05 olarak develop dalına aktarıldı; git status --short boş. Uzak PublishService.js blob 784c3e04d743c9e3fbeee1a80dc53df78e5c79d7 içinde puan toplamı doğrulandı. publishV2Exam_ iskeleti eklendi (198e296): aynı ScriptLock altında aktif öğretmen/sahiplik/DRAFT ve puanlama politikası kontrolü, ilgili sürümün sorularının bütünlük özeti, API kayıt listesinden hedef satırın tespiti, yetki kontrolündeki sürüm ile yazma öncesi sürümün karşılaştırılması, tek tipli batchUpdate, hedef ve diğer sürümlerin tüm alanlarının geri okuma doğrulaması. Durum ve UTC tarih güncellemesi PUBLISH_TRANSITION_NOT_IMPLEMENTED yer tutucusuyla bekliyor. publish-service.test.cjs (05e0938) 17 yeni senaryo: başarılı hedef sürüm yayımlama, timeout, 12 yazım öncesi ret, API hatası ve iki geri okuma uyuşmazlığı.

**Sınır:** Yeni testler henüz çalıştırılmadı; fiziksel yayımlama yer tutucu nedeniyle gerçekleşmez. Yayımlama öğrenciye erişim vermez; gerçek kimlik, eşzamanlı yazma ve belirsiz ağ hatası uzlaştırması açık. Sonraki adım: durum geçişi kaydının tamamlanması, hedef 161 birim testi ve gerçek DEV entegrasyonu.

## LOG-106 — 2026-12-11
**Konu:** Sınav yayımlama öncesi soru bütünlüğü ve API okuma regresyonu birim testleri.

**Gerçekleşen:** d2257f6..39b55e5 fast-forward başarılı. PublishService.js içindeki puan toplamı yerel olarak questions.reduce((sum, q) => sum + q.points, 0) ile tamamlandı. node --check başarılı. node --test tests/unit: tests=144, pass=144, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=303.3634. Önceki 119, 9 API okuma regresyonu ve 16 yayımlama ön kontrolü başarılı. Boş sınav, 200 soru sınırı, 20000 maksimum örnek puan, kimlik/sürüm ilişkileri, sıra tekilliği ve kesintisizliği, seçenek JSON, doğru cevap, puan ve normalize edilmiş metin kontrolü geçti. Girdi sırası korunuyor.

**Sınır:** Saf bütünlük kontrolüdür; henüz gerçek PUBLISHED durum yazımı yapılmadı. PublishService.js değişikliği yerel çalışma ağacındadır. 303.3634 ms toplam yerel test koşusu süresidir. Sonraki adım commit/push, ardından kilitli yayımlama durum geçişi ve entegrasyon testleri.

## LOG-105 — 2026-12-11
**Konu:** Sınav sürümü yayımlama sözleşmesi ve saf bütünlük kontrolü hazırlığı.

**Gerçekleşen:** docs/V2_PUBLISH_CONTRACT.md (c5fcf07) ile DRAFT→PUBLISHED geçişinin ExamRuns oturum açma işleminden ayrı olması, 1–200 soru, kesintisiz 1..N ordinal, tekil kimlik ve sürüm bağı, geçerli ve normalize edilmiş seçenek/cevap/puan, POINTS_ONLY toplamı, aynı ScriptLock ve UTC published_at kuralları tanımlandı. Toplam puan mevcut şemaya eklenmeden hesaplanacak; yayımlama tekrarları reddedilecek. PublishService.js (9b8e942) saf summarizeV2PublishQuestions_ doğrulama iskeleti ve publish-summary.test.cjs (f078668) 16 yeni birim testi eklendi. Puan toplama yer tutucusu henüz tamamlanmadı.

**Sınır:** Bu aşama yayımlama için girdi kontrolüdür; fiziksel durum güncellemesi, öğrenciye erişim ve kimlik doğrulaması henüz uygulanmadı. Yeni testler henüz çalıştırılmadı. Soru sırası boşluğu varsa yayımlama reddi ve tekrar yayımlama reddi MVP tasarım kararıdır. Sonraki adım: puan toplamı ve 144 hedef birim testi; ardından kilitli yayımlama servisi.

## LOG-104 — 2026-12-11
**Konu:** API okuma düzeltmesi sonrası gerçek DEV regresyon kontrolü.

**Gerçekleşen:** testDevRepositoryRead 15:24:15–15:24:31, REPOSITORY_READ_OK (15:24:30), tableCount=12, invalidTableRejected=true, tüm 12 tabloda rows=0. testDevDraftExamCreation 15:24:57–15:25:19, DRAFT_EXAM_CREATION_OK (15:25:18), passed=10, fixtureCleanup=true. Kontroller: fixture_users, active_teacher_creates_draft, exam_exact_readback, version_exact_readback, linked_ids_and_timestamp, student_rejected, inactive_teacher_rejected, missing_owner_rejected, invalid_input_rejected, rejected_calls_preserve_records. Süreler sırasıyla yaklaşık 16 ve 22 saniye, toplam deney süresi. LOG-103 ile birlikte önceki iki okuma hatası düzeltilmiş koşulda tekrarlanmadı.

**Sınır:** Sonuçlar paylaşılan yürütme günlüklerine dayanır. 128 birim testi koşusunun çıktısı henüz paylaşılmadı. Gerçek kimlik doğrulama, eşzamanlılık ve belirsiz ağ sonucu uzlaştırması açık. Sıradaki modül: sürüm yayımlama, soru bütünlüğü ve güvenli öğrenci görünümü.

## LOG-103 — 2026-12-11
**Konu:** Okuma tutarsızlığı ve alan maskesi düzeltmesi sonrası gerçek soru ekleme entegrasyonu.

**Gerçekleşen:** testDevQuestionCreation 15:10:34'te başladı, 15:11:05'te QUESTION_CREATION_OK döndürdü ve 15:11:06'da tamamlandı (Europe/Istanbul). passed=13, fixtureCleanup=true. Kontroller: fixture_users, two_draft_versions, question_1_ordinal, question_2_ordinal, question_3_ordinal, exact_question_readback, literal_math_and_json, other_teacher_rejected, student_rejected, invalid_points_rejected, published_fixture_verified, published_version_rejected, rejections_preserve_questions. İki taslak sınav ve üç soru aynı yürütmede başarıyla oluşturuldu; önceki INVALID_PRIMARY_KEY ve INVALID_ARGUMENT hataları bu koşuda tekrarlanmadı. Toplam deney süresi yaklaşık 32 saniye, tek yazma gecikmesi değil.

**Sınır:** Sonuç paylaşılan yürütme günlüğüne dayanır; 128 birim testi çıktısı henüz paylaşılmadı. Test sentetik PUBLISHED fixture kullanıyor, gerçek yayımlama servisi henüz yok. Gerçek kullanıcı kimlik doğrulaması, eşzamanlı ekleme ve belirsiz yazım uzlaştırması açık. Önceki taslak sınav entegrasyonunun düzeltme sonrası bağımsız regresyonu henüz bildirilmedi.

**Sonraki adım:** Taslak sınav ve repository regresyonlarını doğrulamak, ardından gerçek sınav yayımlama sözleşmesi ve servisini geliştirmek.

## LOG-102 — 2026-12-11
**Konu:** Sheets API alan maskesi sözdizimi hatası.

**Gerçekleşen:** 15:04:20 testDevQuestionCreation başladı; 15:04:37 Sheets.Spreadsheets.get, readV2ApiRows_ DataRepository.gs:24, INVALID_ARGUMENT (Request contains an invalid argument) ile başarısız oldu. Kaynak incelemesinde fields parametresinin kapanış parantezlerinden birinin eksik olduğu belirlendi (dört kapanış yerine üç). Resmî alan maskesi ve spreadsheets.get belgeleri kontrol edildi: https://developers.google.com/workspace/sheets/api/guides/field-masks ve https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/get . DataRepository.js düzeltildi (babb356), uzak kaynak yeniden okundu. api-repository-read.test.cjs taklit API çağrısı tam fields parametresini doğrulayacak şekilde güçlendirildi (05f5af9). Test sayısı değişmedi.

**Sınır:** Önceki taklit testler fields sözdizimini kontrol etmiyordu. 128 testlik koşunun çıktısı henüz paylaşılmadı; yeni düzeltmenin birim ve gerçek DEV sonucu bekliyor. Soru entegrasyonu başarısız durumda; veri temizliğine veya üretim verisine müdahale edilmedi. Sonraki adım: birim testlerini çalıştır, DataRepository.js aktar, testDevQuestionCreation ve taslak sınav regresyonunu yürüt.

## LOG-101 — 2026-12-11
**Konu:** Sheets API ve SpreadsheetApp veri okuma tutarsızlığı; düzeltme ve regresyon hazırlığı.

**Kanıt:** 15:00:39 yürütme başlangıcı; 15:00:55 DEV_PK_DIAGNOSTIC: table=Exams,rowNumber=2,nativeLastRow=2,nativeKeyType=string,nativeKeyBlank=true,nativeNonblankCells=0,apiKeyType=string,apiKeyValid=true,keysEqual=false. 15:00:57 INVALID_PRIMARY_KEY. Aynı satırda native veri okuması boş, API anahtarı geçerli. Önbellek tutarsızlığıyla uyumlu; altyapının iç önbellek davranışı doğrudan gözlenmedi.

**Düzeltme adayı:** DataRepository.js (309f643) API ile yazılan tabloları Sheets.Spreadsheets.get, ranges ve userEnteredValue alan maskesiyle okur. Gerçek formulaValue reddedilir, literal stringValue korunur, sayı/boolean tipleri korunur; API başlığı, boş/tekrarlı PK ve iç boş satır reddi korunur. Users mevcut native insert/flush/read yolunda kaldı. ExamService.js (58abd75) ve QuestionService.js (c398ef1) yeni satır indeksini doğrulanmış API kayıt sayısından türetir; native getLastRow veri sayımı kullanılmaz. Header/kapasite için native metadata kullanımı sürüyor. 9 regresyon testi api-repository-read.test.cjs (04c1933) eklendi. API referansları: https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/get ve https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/cells .

**Sınır:** Düzeltme henüz yerel/DEV testinden geçmedi. Hedef 128 birim testi, ardından testDevQuestionCreation 13 kontrol ve testDevDraftExamCreation regresyonu. API grid okuması veri büyüdükçe maliyetli olabilir; performans ve eşzamanlılık ayrı ölçülecek. Kullanıcı tablosu için API geçişi yapılmadı; üretim veya gerçek öğrenci verisi üzerinde işlem yapılmadı.

## LOG-100 — 2026-12-11
**Konu:** Gerçek soru entegrasyonu sırasında birincil anahtar okuma hatası.

**Gerçekleşen:** 14:58:19 testDevQuestionCreation, QuestionChecks.gs:60 → createV2DraftExam_ (ExamService.gs:76/78) → readV2Rows_ (DataRepository.gs:27/30) zincirinde INVALID_PRIMARY_KEY ile başarısız oldu. 13 entegrasyon kontrolünün tamamlandığına dair sonuç yok. Bağımsız Sheets API okumasında Users A1:G8, Exams A1:E8, ExamVersions A1:H8, Questions A1:G8 yalnız başlık satırlarını içeriyor; tüm grid için bağımsız doğrulama yapılmadı. Veri silme/değiştirme yapılmadı.

**Hipotez:** Aynı yürütmede Advanced Sheets API yazımı ile SpreadsheetApp getLastRow/getValues okumalarının farklı önbellek durumlarını yansıtması mümkün; kesin neden henüz belirlenmedi. DataRepository.js (96286d9) yalnız geçersiz PK halinde tablo, satır, native anahtar tipi/boşluğu ve hücre sayısını, aynı hücrenin API anahtar tipi/geçerliliği ve eşitliğini DEV_PK_DIAGNOSTIC olarak kaydedecek; değerler loglanmaz. Mevcut PK reddi korunur. Bu tanı değişikliği henüz yürütülmedi.

**Sonraki adım:** DEV'e tanı kodunu aktar, testDevQuestionCreation tekrar çalıştır, hata ve tanı çıktısını karşılaştır. Kanıt olmadan PK doğrulaması gevşetilmeyecek. 119 önceki birim testi başarılı; yeni entegrasyon başarısız ve yeniden doğrulama gerekli.

## LOG-099 — 2026-12-11
**Konu:** Soru ekleme uzak kaynak doğrulaması ve gerçek DEV entegrasyon hazırlığı.

**Gerçekleşen:** 82fa061 yerel commit rebase sonrası 6eb5e86 olarak develop dalına aktarıldı; git status --short boş. Uzak QuestionService.js blob 104fdf19f21b5cbef4e33f6d08ffa6bcc60fd8e9 içinde max(ordinal)+1 hesabı doğrulandı. src/v2/QuestionChecks.js (8195eba) eklendi ve yeniden okundu. testDevQuestionCreation 3 sentetik kullanıcı, 2 taslak sınav, 3 soru ve toplam 13 kontrol içeriyor: bağımsız sürüm sıraları 1,2 ve 1; gerçek değer/JSON geri okuması; literal matematik metninin formül olmaması; sahiplik, öğrenci ve geçersiz puan reddi; ikinci sürümün test amaçlı PUBLISHED yapılması ve yeni soru reddi; mevcut soru kayıtlarının korunması. Temizlik yalnız başlangıçta boş olan dört hedef tabloda, bütün kayıtlar beklenen sentetik değerlerle eşleştiğinde yapılır; bilinmeyen veya yinelenen kayıtlar varsa reddedilir.

**Sınır:** Test henüz DEV'e aktarılmadı veya çalıştırılmadı. PUBLISHED durumu yalnız sentetik fixture güncellemesidir; gerçek yayımlama servisi henüz geliştirilmedi. Test başka DEV yazıcıları ve doğrudan Sheet düzenlemesi yokken yürütülmelidir. Belirsiz yazım sonucu varsa temizleme durabilir. Gerçek kimlik doğrulaması, eşzamanlı soru ekleme ve öğrenci görünümü henüz doğrulanmadı.

## LOG-098 — 2026-12-11
**Konu:** Kilitli soru ekleme servisinin birim testleri.

**Gerçekleşen:** e940fb6..ecbda06 fast-forward başarılı. QuestionService.js içindeki QUESTION_ORDINAL_NOT_IMPLEMENTED yer tutucusu const ordinal = Math.max(0, ...ordinals) + 1; ile yerel olarak tamamlandı. node --check başarılı. node --test tests/unit: tests=119, pass=119, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=560.4585. Önceki 99 ve yeni 20 test başarılı. İlk soru ve aynı sürüme göre maksimum sıra hesabı, aktif öğretmen ve sahiplik, sürüm ve arşiv kontrolü, sıra/kimlik çakışması, kapasite, literal metin ve JSON, kilit zaman aşımı, API hatası ve geri okuma uyuşmazlığı kontrolleri geçti.

**Sınır:** Taklit servislerle yerel test yapılmıştır. 560.4585 ms toplam test koşusu süresidir, gerçek soru yazma gecikmesi değildir. Yerel QuestionService.js değişikliği henüz uzak depoya aktarılmadı. Gerçek Sheets yazımı, gerçek kimlik doğrulaması, eşzamanlı soru ekleme, öğrenci arayüzü ve belirsiz ağ sonucu sonrası uzlaştırma henüz doğrulanmadı.

**Sonraki adım:** QuestionService.js commit/push, ardından sentetik DEV kullanıcıları, taslak sınav ve sorularla gerçek entegrasyon testi.

## LOG-097 — 2026-12-11
**Konu:** Soru doğrulaması uzak kaynak kontrolü ve kilitli soru ekleme servisi hazırlığı.

**Gerçekleşen:** 8034ba8 yerel commit rebase sonrası e940fb6 olarak develop dalına aktarıldı; git status --short boş. Uzak QuestionService.js blob a5de015a2821ca7edd8bee2f67534527bd36ae9d puan doğrulamasını içeriyor. requireV2OwnedDraft_ ve addV2Question_ iskeleti eklendi (b55b5c3): aktif öğretmen, mevcut sürüm/sınav, sahiplik, arşiv ve DRAFT kontrolü; aynı sürümde ordinal tip/tekillik kontrolü; UUID, kapasite, JSON seçenekler, tek tipli batchUpdate ve API geri okuma. Soru sıra hesabı QUESTION_ORDINAL_NOT_IMPLEMENTED yer tutucusuyla bekliyor. tests/unit/question-add.test.cjs (0763ec2) ile 20 yeni senaryo tanımlandı. Sıra numarası aynı sürümde max(ordinal)+1, boş listede 1; farklı sürümdeki numaralar hesaplamaya katılmaz.

**Sınır:** Yer tutucu nedeniyle fiziksel soru ekleme tamamlanmadı, 20 yeni test henüz çalıştırılmadı. Gerçek kimlik doğrulaması, soru gösterim güvenliği, eşzamanlılık ve belirsiz yazım uzlaştırması açık. Sıradaki iş sıra hesabı ve toplam 119 birim testi; ardından gerçek DEV soru ekleme entegrasyonu.

## LOG-096 — 2026-12-11
**Konu:** Çoktan seçmeli soru girdi doğrulaması birim testleri.

**Gerçekleşen:** 591beb2..5dbc599 fast-forward başarılı. QuestionService.js puan kontrolü Number.isInteger ve 1–100 dahil sınırları ile yerel olarak tamamlandı. node --check başarılı. node --test tests/unit: tests=99, pass=99, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=519.6984. Önceki 79 test ve yeni 20 soru doğrulama testi geçti. Çok satırlı metin, işaretli sayılar, literal formül benzeri metin, seçenek sayısı, seçenek kimliği/metni tekilliği, doğru seçenek ilişkisi, puan sınırları ve geçersiz girdi kontrolleri doğrulandı.

**Sınır:** Saf girdi doğrulamasıdır; gerçek Sheets yazımı, XSS güvenli öğrenci arayüzü ve dışa aktarım güvenliği henüz test edilmedi. QuestionService.js değişikliği yerel çalışma ağacındadır. 519.6984 ms bütün Node test koşusuna aittir.

**Sonraki adım:** QuestionService.js commit/push; ardından aktif öğretmen, sahiplik, mevcut ve arşivlenmemiş sınav, DRAFT sürüm ve otomatik soru sırası kontrolü altında fiziksel soru ekleme.

## LOG-095 — 2026-12-11
**Konu:** FR-03 çoktan seçmeli soru yönetimi sözleşmesi ve girdi doğrulama hazırlığı.

**Gerçekleşen:** V2_DATA_MODEL ve mevcut sınav servisi incelendi. docs/V2_QUESTION_CONTRACT.md (f999913, 29eef6e) ilk MVP kurallarını belirler: 2–5 seçenek, A–E tekil seçenek kimlikleri, 4000/1000 karakter sınırları, 1–100 tam sayı puan, sürüm başına 200 soru, yalnız sahip olunan DRAFT sürümde ekleme. Negatif sayılar ve matematiksel ifadeler için formül benzeri başlangıçlar literal stringValue olarak saklanacak; seçenekler JSON, dışa aktarım güvenliği ayrıca ele alınacak. QuestionService.js (1cccc36) saf doğrulama iskeleti ve question-validation.test.cjs (83daf83) 20 yeni test oluşturuldu. Puan kontrolü yer tutucusu yerel olarak tamamlanacak.

**Sınır:** Soru ekleme, sahiplik ve sürüm kontrolü, fiziksel yazım, öğrenciye güvenli veri sunumu henüz uygulanmadı. Yeni testler çalıştırılmadı. Soru görselleri ve diğer soru türleri bu iterasyonda yoktur. Sonraki adım 99 birim testi ve gerçek soru ekleme servisi.

## LOG-094 — 2026-12-11
**Konu:** Gerçek DEV taslak sınav oluşturma entegrasyon testi sonuçları.

**Gerçekleşen:** testDevDraftExamCreation yürütmesi 14:45:07'de başladı, 14:45:26'da DRAFT_EXAM_CREATION_OK döndürdü ve 14:45:27'de tamamlandı (Europe/Istanbul). passed=10, fixtureCleanup=true. Kontroller: fixture_users, active_teacher_creates_draft, exam_exact_readback, version_exact_readback, linked_ids_and_timestamp, student_rejected, inactive_teacher_rejected, missing_owner_rejected, invalid_input_rejected, rejected_calls_preserve_records.

**Sonuç:** Aktif öğretmen için gerçek DEV Exams ve ExamVersions kayıtları tek batch isteğinde oluşturuldu; değer ve tip geri okumaları ile ortak kimlik ve zaman ilişkisi doğrulandı. Öğrenci, pasif öğretmen, bulunmayan kullanıcı ve geçersiz girdi reddedildi; mevcut sınav kayıtları korundu. Test, sentetik kayıtların temizlendiğini bildirdi. Yaklaşık 20 saniye toplam deney süresidir; tek sınav oluşturma gecikmesi değildir. Sonuç paylaşılan yürütme günlüğüne dayanır.

**Sınır:** Gerçek kullanıcı kimlik doğrulaması, eşzamanlı sınav oluşturma ve belirsiz ağ hatası sonrası idempotans/uzlaştırma henüz doğrulanmadı. Üretim dağıtımı yapılmadı. Sonraki adım: Questions veri sözleşmesi, çoktan seçmeli soru doğrulaması ve yalnız DRAFT sürüme soru ekleme.

## LOG-093 — 2026-12-11
**Konu:** Atomik sınav oluşturma uzak kaynak doğrulaması ve gerçek DEV entegrasyon hazırlığı.

**Gerçekleşen:** e247a8f yerel commit rebase sonrası f61357c olarak develop dalına aktarıldı; git status --short boş. Uzak ExamService.js blob 9291cd73f6d28ec235028da3b0d248254a4a501d, batchUpdate çağrısı doğrulandı. src/v2/ExamChecks.js (3f709f3) oluşturuldu ve uzak kaynak yeniden okundu. testDevDraftExamCreation üç sentetik kullanıcı ve bir taslak sınavla 10 kontrol içeriyor: kullanıcı fixture, aktif öğretmen oluşturma, Exams ve ExamVersions gerçek geri okuma, kimlik/zaman ilişkisi, öğrenci/pasif öğretmen/eksik kullanıcı/geçersiz girdi reddi, reddedilen çağrılar sonrası veri korunması. Başlangıçta üç hedef tablo boş olmalı. Temizlikte bütün tabloların kayıtları beklenen sentetik değerlerle eşleştirilir; beklenmeyen veya sonucu belirsiz kayıtlar varsa temizleme reddedilir. Eşleşme sonrası tek batchClear isteği ve boşluk kontrolü kullanılır.

**Sınır:** Test yalnız DEV ortamı ve başka yazıcı olmadığı koşul için tasarlanmıştır; henüz aktarılmadı veya çalıştırılmadı. Doğrudan Sheet düzenlemesi kilit tarafından engellenmez. Belirsiz yazım durumunda kayıtlar inceleme için kalabilir. Kimlik doğrulama, eşzamanlı sınav oluşturma ve yeniden deneme/idempotans henüz tamamlanmadı.

## LOG-092 — 2026-12-11
**Konu:** Taslak sınav oluşturma servisinin bütünleşik birim testleri.

**Gerçekleşen:** a2c4833..cc31aea fast-forward başarılı. Yerel ExamService.js içinde DRAFT_BATCH_NOT_IMPLEMENTED yer tutucusu Sheets.Spreadsheets.batchUpdate({requests}, ss.getId()) çağrısıyla değiştirildi. node --check başarılı. node --test tests/unit: tests=79, pass=79, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=489.3337. Önceki 67 ve yeni 12 test başarılı. Tek batch ile iki ilişkili kayıt, geçersiz girdi, lock timeout, üç öğretmen reddi, üç kimlik/ilişki çakışması, kapasite, API hatası ve geri okuma uyuşmazlığı senaryoları geçti.

**Sınır:** Sheets/LockService/Utilities taklitleri kullanılmıştır; 489.3337 ms toplam yerel test süresidir, gerçek API gecikmesi değildir. Yerel servis değişikliği henüz uzak depoya aktarılmadı. Gerçek sınav oluşturma, kimlik doğrulaması, eşzamanlılık ve belirsiz ağ sonucu sonrası uzlaştırma henüz doğrulanmadı.

**Sonraki adım:** ExamService.js commit/push, ardından sentetik öğretmen ve ilişkili sınav kayıtlarıyla gerçek DEV entegrasyon testi.

## LOG-091 — 2026-12-11
**Konu:** Taslak sınav oluşturma servisinin bütünleştirilmesi.

**Gerçekleşen:** c5999c4 yerel commit rebase sonrası a2c4833 olarak develop dalına gönderildi; git status --short boş. Uzak ExamService.js içeriğinde buildV2DraftRecords_ doğrulandı (blob 7ebd3fe48c21600508037c936d7a3f595f5d0033). createV2DraftExam_ iskeleti eklendi (0d27a05): girdi doğrulaması, ScriptLock, aktif öğretmen, UUID/UTC, PK ve yetim sürüm çakışması, kapasite, tipli iki satır isteği ve Sheets Values.batchGet ile geri okuma. Son boş alan API tarafından atlanırsa boş string ile karşılaştırılır. Tek batch çağrısı DRAFT_BATCH_NOT_IMPLEMENTED yer tutucusuyla bekliyor. tests/unit/exam-create.test.cjs (f0ab4ed) 12 senaryo: başarılı iki ilişkili yazım, geçersiz girdi, timeout, üç öğretmen reddi, üç kimlik/ilişki çakışması, kapasite, batch hatası ve geri okuma uyuşmazlığı.

**Durum:** Yeni testler henüz çalıştırılmadı. Yer tutucu nedeniyle iskelet fiziksel yazma yapmaz. Geliştirici tek batch çağrısını tamamlayacak; ardından 79 birim testi ve gerçek DEV entegrasyonu. Kimlik doğrulama, ağ kesintisi sonrası uzlaştırma ve eşzamanlı sınav oluşturma henüz doğrulanmadı.

## LOG-090 — 2026-12-11
**Konu:** İlişkili sınav ve ilk sürüm kayıtlarının birim testleri.

**Gerçekleşen:** ed11e91..78c4d37 fast-forward başarılı. buildV2DraftRecords_ yerel ExamService.js dosyasına eklendi; Exams ve ExamVersions nesneleri ortak exam_id ve UTC oluşturulma tarihi kullanıyor. İlk sürüm 1, DRAFT, POINTS_ONLY; archived_at ve published_at boş. node --check başarılı. node --test tests/unit: tests=67, pass=67, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=305.4888. Önceki 64 ve yeni 3 test başarılı.

**Sınır:** Bu fonksiyon yalnız kayıt nesneleri oluşturur; fiziksel yazma, UUID üretimi ve iş akışı kilidi henüz uygulanmadı. Kaynak değişikliği yerel çalışma ağacındadır. 305.4888 ms toplam yerel test süresidir.

**Sonraki adım:** ExamService.js commit/push; ardından createV2DraftExam_ için tek kilit altında öğretmen kontrolü, sunucu kimlik üretimi, PK ve kapasite kontrolü, iki tabloya tek batchUpdate ve geri okuma doğrulaması.

## LOG-089 — 2026-12-10
**Konu:** Tipli batch satır isteği birim testleri ve sınav kayıt eşleme hazırlığı.

**Gerçekleşen:** 9929fef..ed11e91 fast-forward başarılı; node --check DataRepository.js hata vermedi. node --test tests/unit: tests=64, pass=64, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=225.5913. Yeni altı tipli satır isteği testi ve önceki 58 test geçti. tests/unit/exam-records.test.cjs (eee6c99) ile iki ilişkili taslak kaydın şemaya uyumu, ortak exam_id, değişen kimlik ve zamanların korunması ve girdinin değiştirilmemesi için üç yeni test hazırlandı.

**Sınır:** Yerel toplam süre gerçek API gecikmesi değildir. buildV2DraftRecords_ henüz uygulanmadı; yeni üç test çalıştırılmadı. Fiziksel sınav oluşturma, gerçek kimlik doğrulaması ve yeniden deneme uzlaştırması henüz açık.

## LOG-088 — 2026-12-10
**Konu:** Atomik sınav kaydı için tipli API satır isteği hazırlığı.

**Gerçekleşen:** tests/unit/batch-row.test.cjs (320cd54) altı birim testi içeriyor. DataRepository.js içine saf buildV2UpdateRowRequest_(sheetId, rowIndex, fields, record) yardımcısı eklendi (fa9109d); uzak kaynak tekrar okundu. Şema sırası, tam alan kümesi, sıfır tabanlı koordinatlar ve başlık satırına yazmama kontrolü; metin, sonlu sayı, boolean için stringValue/numberValue/boolValue kullanılır. Formül benzeri metin formulaValue olarak gönderilmez. Yardımcı yalnız istek nesnesi üretir; veri yazmaz, kilit almaz ve iş kuralı doğrulamaz.

**Sınır:** Gerçek Sheets veri dönüşümü, boş string davranışı, kapasite, yetki/FK/PK kontrolü ve atomik sınav oluşturma henüz bu yardımcı üzerinden sınanmadı. Altı yeni birim testi henüz çalıştırılmadı. Sonraki adım tüm yerel testlerin yürütülmesi; ardından createV2DraftExam_ servisinin hazırlanması.

## LOG-087 — 2026-12-10
**Konu:** Gerçek DEV atomik batchUpdate deney sonuçları.

**Gerçekleşen:** testDevAtomicBatch 23:35:16'da başladı, 23:35:20'de ATOMIC_BATCH_OK döndürdü ve 23:35:21'de tamamlandı (Europe/Istanbul). passed=3, checks=[valid_batch_both_written, invalid_batch_rejected, invalid_batch_no_partial_write], fixtureCleanup=true. İki geçerli alt yazım birlikte uygulandı, hatalı ikinci alt istek içeren batch reddedildi ve ilk alt yazım uygulanmadı. Geçici sekmelerin temizlendiği yürütme günlüğünde bildirildi.

**Sonuç:** DEV Advanced Sheets v4 erişimi ve deney koşullarında batch atomikliği doğrulandı. Yaklaşık 5 saniye tüm deneyin yürütme süresidir, tek API çağrısı gecikmesi değildir. Sonuç kullanıcı tarafından paylaşılan yürütme günlüğüne dayanır. Ağ kesintisi, eşzamanlı yazım, yeniden deneme ve gerçek sınav kayıtlarının bütünlüğü henüz sınanmadı.

**Sonraki adım:** Exams ve ExamVersions için tek batchUpdate isteğinde iki satır hazırlayan, açık veri tiplerini kullanan iç yardımcı ve testleri; ardından createV2DraftExam_ iş akışı.

## LOG-086 — 2026-12-10
**Konu:** Öğretmen canlı gözetim paneli için ek özellik talebi (FR-12).

**Talep:** Öğrencinin sınav sekmesini değiştirmesi veya sınav sayfasında kopyalama/yapıştırma yapması halinde öğretmene görsel uyarı ve kısa bip sesi. Olay sayısı ve zaman damgası Events tablosu üzerinden izlenebilir. Ses aç/kapat, yeni olay kimliğine göre tek uyarı, tekrar sorgulamada aynı bipin çalmaması önerilir. Öğrenci otomatik cezalandırılmaz; olaylar tek başına akademik ihlal kanıtı değildir.

**Plan:** Visibility API ve clipboard olayları; yalnızca sınav sayfasındaki olay türü ve zaman kaydı (pano içeriği kaydedilmez). Öğretmen paneli sesli uyarısı tarayıcı etkileşimi gerektirebilir. Apps Script sorgulama gecikmesine bağlı yakın gerçek zamanlı bildirim; kesin anlık teslim veya tüm cihaz davranışlarını algılama garantisi yok. Öğrenciye izleme hakkında önceden bilgi verilir. Kimlik/erişim kontrolü ve olay hız sınırlaması entegrasyon aşamasında tasarlanır.

**Durum:** Özellik henüz uygulanmadı; öğretmen kontrol paneli aşamasına alındı. Mevcut teknik öncelik LOG-085 atomik batch altyapısı testidir; sonuç henüz paylaşılmadı.

## LOG-085 — 2026-12-10
**Konu:** Öğretmen önkoşulu uzak kaynak doğrulaması ve atomik batch altyapısı.

**Gerçekleşen:** 63b70d4 yerel commit rebase sonrası 0e3b1c5 olarak uzak develop dalına gönderildi; git status --short boş. ExamService.js uzak içerik yeniden okundu (blob f17d03cafdd983bcf80b2819e7ee258704581969). LF/CRLF uyarısı aktarımı engellemedi. Google Sheets batchUpdate resmi belgeleri (https://developers.google.com/workspace/sheets/api/guides/batch ve https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets/batchUpdate) atomik alt istek uygulamasını doğruluyor. Apps Script advanced Sheets v4 manifest kaydı eklendi (619793f; Drive v3 korundu). BatchChecks.js (5f5839f) iki geçici DEV sekmesinde geçerli iki alt yazım, hatalı ikinci alt istek ve kısmi yazım olmaması için 3 kontrol içeriyor; geçici sekmeler temizlenir.

**Sınır:** Test henüz çalıştırılmadı. Advanced Sheets yetkilendirmesi veya Cloud API etkinleştirmesi gerekebilir. Ağ kesintisinde işlem sonucu belirsiz kalabilir; API atomikliği idempotans değildir. Gerçek sınav oluşturma fonksiyonu henüz yoktur. Test sırasında başka DEV yazıcısı çalıştırılmamalıdır.

## LOG-084 — 2026-12-10
**Konu:** Aktif öğretmen ve yabancı anahtar önkoşulu birim testleri.

**Gerçekleşen:** fc9b43e..4cf2d82 senkronizasyonu başarılı. requireV2ActiveTeacher_ yerel ExamService.js dosyasına eklendi; geçersiz owner ID, eksik kullanıcı, aktif olmayan öğretmen ve öğretmen dışındaki roller reddedilir. node --check başarılı. node --test tests/unit: tests=58, pass=58, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=258.2415. Dağılım: 20 Users doğrulaması, 13 Users INSERT, 15 sınav girdi doğrulaması, 8 owner kontrolü ve 2 tarihsel V1 raporlama regresyonu. V1 simülasyonunda 100 rapor/geçici sekme/sleep; adayda her biri 0.

**Sınır:** Owner testlerinde repository taklit edilmiştir; gerçek Sheets üzerinde sınav FK entegrasyonu ve gerçek kullanıcı kimlik doğrulaması henüz test edilmedi. Süre bütün Node test koşusuna aittir. Yeni owner fonksiyonu henüz uzak kaynakta değildir. Sınav kaydı yazımı henüz uygulanmadı.

**Sonraki adım:** ExamService.js commit/push, ardından aynı kilit altında sınav ve ilk sürüm kayıtlarının yazılması için Sheets API batchUpdate yaklaşımı.

## LOG-083 — 2026-12-10
**Konu:** Sınav girdi doğrulama kaynak aktarımı ve öğretmen önkoşulu test hazırlığı.

**Gerçekleşen:** 82f5881 yerel commit rebase sonrası fc9b43e olarak uzak develop dalına gönderildi; git status --short boş. ExamService.js uzak içeriği yeniden okundu (blob 2f68de284fe7b27c535807c1b560d5dd7cfb9dee), süre kuralı mevcut. tests/unit/exam-owner.test.cjs (23d8f02) ile 8 yeni test tanımlandı: aktif öğretmen, eksik kayıt, pasif öğretmen, öğrenci, boolean olmayan active, bilinmeyen rol, geçersiz kimlik ve repository hatasının iletilmesi.

**Durum:** requireV2ActiveTeacher_ henüz uygulanmadı. Öğretmen önkoşulu veri bütünlüğü kontrolüdür; güvenilir kimlik doğrulaması veya AT-03 tamamlanmış değildir. Yeni testler henüz çalıştırılmadı. Sonraki adım: sunucu içi owner kontrolü ve 56 birim testinin çalıştırılması.

## LOG-082 — 2026-12-10
**Konu:** Sınav girdi doğrulaması birim testleri.

**Gerçekleşen:** b689934..bb0a018 senkronizasyonu başarılı. ExamService.js süre kontrolü Number.isInteger ve 60–10800 dahil sınırları ile tamamlandı. node --check hata vermedi. Üç birim test dosyası birlikte yürütüldü: tests=48, pass=48, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=108.1737. Yeni 15 sınav girdisi kontrolü ve önceki 33 Users kontrolü geçti.

**Ek kanıt:** Daha önceki Users INSERT aktarımının terminal çıktısı da paylaşıldı: 0047582 yerel commit, rebase sonrası bf97644 uzak develop, temiz git status; DEV clasp push 23:17:56'da 10 dosya. Bunlar LOG-077/079'daki uzak kaynak ve entegrasyon sonucunu destekler.

**Sınır:** ExamService.js süre kontrolü henüz yerel değişikliktir. 108.1737 ms toplam Node test süresi, gerçek servis gecikmesi değildir. Sınav oluşturma, öğretmen FK/rol kontrolü ve gerçek kimlik doğrulaması henüz uygulanmadı.

**Sonraki adım:** ExamService.js commit/push ve aktif öğretmen önkoşulu testleri.

## LOG-081 — 2026-12-10
**Konu:** FR-02/FR-03 taslak sınav oluşturma sözleşmesi ve girdi doğrulama hazırlığı.

**Gerçekleşen:** V2_DATA_MODEL ve V2_REQUIREMENTS incelendi. docs/V2_EXAM_DRAFT_CONTRACT.md (c9ff6e1) ile başlık, süre, aktif öğretmen FK, DRAFT ilk sürüm, POINTS_ONLY puanlama, sunucu UUID/UTC tarih ve iki tablo yazma kuralları tanımlandı. src/v2/ExamService.js (17a9e6b) başlık doğrulama iskeleti; tests/unit/exam-draft-validation.test.cjs (d4dabb5) 15 test senaryosu. Süre doğrulaması yerel olarak tamamlanacak. Sınırlar ilk MVP tasarım tercihidir.

**Durum:** Sınav oluşturma, FK kontrolü, Sheets batch yazımı ve gerçek yetkilendirme henüz uygulanmadı. Yeni testler henüz çalıştırılmadı. Bir sonraki iş süre doğrulaması, 15 yeni + 33 mevcut birim testi ve aktif öğretmen kontrolü.

## LOG-080 — 2026-12-10
**Konu:** Users entegrasyon testi sonrasında bağımsız veri kontrolü.

**Gerçekleşen:** DEV Core Database metadata okumasında Users sekmesi, sheetId=0, 1000 satır/26 fiziksel sütun, 1 sabit başlık satırı doğrulandı. Ayrı Sheets bağlantısıyla Users!A1:G3 ham değerleri okundu; yalnız yedi şema başlığı döndü, testin kullandığı 2 ve 3. satırlar boş. LOG-079 fixtureCleanup sonucu bağımsız olarak desteklendi. Tüm tablo taraması yapılmadı; test alanı doğrulandı. Veri değiştirilmedi.

**Karar:** Ara rapor öncesi MVP önceliği kapsamında sonraki iş taslak sınav oluşturma. Exams ve ExamVersions ayrı tutulacak; owner_id varlığı ve aktif TEACHER rolü kontrol edilecek. Sunucu tarafında güvenilir kullanıcı kimliği doğrulanana kadar bu kontroller gerçek yetkilendirme sayılmayacak. Eşzamanlılık ve kesinti sonrası uzlaştırma sistem entegrasyonu aşamasına bırakıldı.

## LOG-079 — 2026-12-10
**Konu:** Gerçek DEV Users INSERT entegrasyon testi sonuçları.

**Gerçekleşen:** testDevUsersInsert yürütmesi 23:20:50'de başladı, 23:21:01'de USERS_INSERT_OK sonucu verdi ve 23:21:02'de tamamlandı (Europe/Istanbul; günlük saniye çözünürlüğü). passed=9, fixtureCleanup=true. Kontroller: insert_teacher, insert_inactive_student, exact_readback_types_and_values, duplicate_pk, duplicate_identity, invalid_role, formula_rejected, unsupported_table, rejections_preserve_two_records.

**Sonuç:** Gerçek DEV Sheets ortamında iki sentetik kullanıcı yazıldı; metin, baştaki sıfırlar, ISO tarih ve boolean tipleri korundu; PK/UQ ve geçersiz girişler reddedildi. Test kendi kayıtlarının temizlendiğini bildirdi. LOG-076 ile birlikte Users doğrulama/INSERT kapsamında 33 yerel ve 9 entegrasyon kontrolü başarılı. Yaklaşık 12 saniye bütün test yürütmesidir, tek INSERT gecikmesi değildir.

**Sınır:** Sonuç yürütme günlüğüne dayanmaktadır; bağımsız tablo kontrolü henüz yapılmadı. Gerçek eşzamanlı INSERT, kesinti sonrası uzlaştırma ve kimlik doğrulama açık kalmaktadır. Üretime geçilmedi.

**Sonraki adım:** MVP kapsamında Exams ve ExamVersions kayıtlarının doğrulama sözleşmesi, owner_id yabancı anahtarı ve öğretmen rolü kontrolü; ardından taslak sınav oluşturma akışı.

## LOG-078 — 2026-12-10
**Konu:** Gerçek DEV Users INSERT entegrasyon testi hazırlığı.

**Gerçekleşen:** src/v2/InsertChecks.js eklendi (905a74708f7adf6a31595a9802fc9c1c3afb59dd), uzak içerik yeniden okundu. testDevUsersInsert işlevi boş Users tablosu şartıyla gerçek INSERT yolunu kullanır. İki sentetik kayıt; başında sıfır bulunan kimlik metinleri, UTC ISO tarih, boolean true/false, PK/UQ, rol, formül ve tablo reddi, reddedilen talepler sonrası kayıtların değişmemesi olmak üzere 9 kontrol. Temizlik ayrı kilit altında yalnız tam eşleşen sentetik kayıtları temizler, bilinmeyen/uyuşmayan kayıt varsa durur.

**Sınır:** Test başka DEV yazıcıları olmadan elle yürütülmelidir; eşzamanlı INSERT testi değildir. Beklenmeyen dönüşüm veya hata halinde test kaydı kalabilir, otomatik silme yapılmaz. Test henüz Apps Script ortamına aktarılmadı veya çalıştırılmadı. Üretim değişmedi.

## LOG-077 — 2026-12-10
**Konu:** INSERT uzak kaynak doğrulaması ve dal ayrımı.

**Gerçekleşen:** develop dalındaki DataRepository.js yeniden okundu; tek insertV2Record_ tanımı ve LOG-076 birim testlerine konu olan kilit, PK/UQ, veri yazma ve geri okuma kontrolleri mevcut. Uzak dosya blob kimliği db8326ba8312f1a7a5d8d17dcf0c7392d1468d1d. Yerel push terminal çıktısı paylaşılmadığından commit kimliği veya çalışma ağacının temizliği hakkında çıkarım yapılmadı.

**Dal ayrımı:** main dalındaki günlük LOG-026, develop dalındaki günlük bu kayıt öncesinde LOG-076 ile sonlanmaktadır. Aktif geliştirme ve test kayıtları develop dalında tutulur; main dalına birleştirme yapılmadı.

**Sonraki adım:** Gerçek DEV Users INSERT entegrasyon testi. Üretim yazımı, gerçek eşzamanlı INSERT ve kesinti sonrası uzlaştırma doğrulanmadı.

## LOG-076 — 2026-12-10
**Konu:** Users INSERT ve doğrulama birim testleri.

**Gerçekleşen:** git pull --rebase --autostash origin develop ile cb92285..29d0f70 senkronizasyonu başarılı, yerel değişiklikler geri uygulandı. node --check hata vermedi. node --test tests/unit/user-validation.test.cjs tests/unit/user-insert.test.cjs sonucunda tests=33, pass=33, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=83.3015. Önceki 20 doğrulama ve yeni 13 INSERT senaryosu başarılı.

**Sonuç:** Taklit Sheets ve LockService ile PK/UQ reddi, geçerli yazma, kayıt koruma, kilit kapsamı, flush sırası ve hata durumunda kilidin bırakılması doğrulandı. Geri okuma hatasında yazılmış kaydın kalabileceği test sözleşmesinde açıkça gösterildi; otomatik rollback yoktur. 83.3015 ms yerel toplam test süresidir, gerçek Sheets performansı değildir.

**Durum:** INSERT kaynak kodu henüz yerel çalışma kopyasında; uzak kaynak ve gerçek DEV Sheets yazımı henüz doğrulanmadı. Sonraki adım: yerel değişikliği commit/push, uzak kaynak kontrolü, gerçek DEV entegrasyon testi. Eşzamanlılık, kesinti sonrası uzlaştırma ve yetkilendirme açık kalmaktadır.

## LOG-075 — 2026-12-10
**Konu:** Users INSERT yerel düzenleme ve birim test hazırlığı.

**Gerçekleşen:** İlk yerel düzenlemede fiziksel yazma kodu identity_subject kontrol bloğuna yanlış yerleşti; tam fonksiyonla düzeltme sırasında iki insertV2Record_ tanımı oluştu (139 ve 209. satırlar). İki tanımın eşitliğini denetleyen ve geçici yedek alan PowerShell düzeltmesi sonrasında kullanıcı tek tanım bulunduğunu bildirdi. Tek tanım sayısı doğrulandı; kalan yerel kaynak bütünü henüz görülmedi. Bundan sonra elle Not Defteri düzenlemesi yerine GitHub ve kontrollü PowerShell işlemleri tercih edilecek.

**Test:** tests/unit/user-insert.test.cjs eklendi (047376ebd66b3d6ed683b6bb121122e4b1dc70fb), uzak kaynak yeniden okundu. 13 senaryo; gerçek yerel Schema.js ve DataRepository.js kaynakları VM'de sahte Sheets/LockService ile çalıştırılır. Geçerli ekleme, mevcut kayıt koruma, PK/UQ, apostrof ve formül reddi, geçersiz rol, desteklenmeyen tablo, kilit zaman aşımı, yazma/flush hataları, değer/formül geri okuma hataları. Kilit bırakılması ve yazma sırası kontrol edilir. Hata sonrası otomatik rollback varsayılmaz.

**Durum:** Testler henüz çalıştırılmadı, uzak DataRepository.js henüz INSERT içermiyor. Yerel değişiklik korunarak rebase/autostash ile test dosyası çekilecek; sözdizimi ve iki test dosyası çalıştırılacak. Gerçek Sheets yazımı, eşzamanlılık ve yetkilendirme henüz doğrulanmadı.

## LOG-074 — 2026-12-10
**Konu:** Users doğrulama kaynak kodu aktarımı ve INSERT geliştirmesi.

**Gerçekleşen:** Yerel b9c7e33 commit'i oluşturuldu; develop dalı a1f4e84 ile rebase edildi ve 4e73c55 commit'i uzak develop dalına aktarıldı. DataRepository.js uzak içeriği yeniden okundu; doğrulama fonksiyonu mevcut ve önceki inceleme/test sözleşmesiyle uyumlu. Yerel 20/20 test sonucu LOG-073'te kayıtlıdır.

**Karar:** Users INSERT için tablo kapsamı ve kayıt doğrulaması, ScriptLock, mevcut PK/UQ kontrolü, tek satır yazımı, flush ve tip/değer geri okuması. Metin alanları düz metin biçiminde, active boolean olarak saklanacak. Başlangıç apostrofu ilk DEV iterasyonunda reddedilecek; veri dönüşümü olasılığı gerçek yazma testinde gözlenecek. Google Apps Script Range.setValues ve Lock.releaseLock resmi belgeleri incelendi (https://developers.google.com/apps-script/reference/spreadsheet/range, https://developers.google.com/apps-script/reference/lock/lock).

**Durum:** INSERT kaynak kodu henüz uzak depoya eklenmedi. Geliştirici yerel iskelette PK ve UQ kontrolünü tamamlayacak; henüz yazma testi yok. Otomatik geri alma, eşzamanlı insert ve yetkilendirme ayrıca ele alınacak.

## LOG-073 — 2026-12-10
**Konu:** Users kayıt doğrulaması yerel birim testleri.

**Gerçekleşen:** Yerel develop dalı test dosyası ve LOG-072 ile senkronize edildi. node --check src/v2/DataRepository.js hata vermedi. Node.js test runner ile node --test tests/unit/user-validation.test.cjs yürütüldü: tests=20, pass=20, fail=0, cancelled=0, skipped=0, todo=0, duration_ms=77.2376. Geçerli öğretmen ve pasif öğrenci, rol, boolean, boş metin, PK ve identity_subject biçimi, e-posta, geçersiz ve kanonik olmayan tarih, beş formül/kontrol karakteri senaryosu, eksik/fazla alan ve geçersiz nesne tipleri başarılı.

**Sonuç:** Test edilen yerel doğrulama davranışları başarılı. 77.2376 ms toplam yerel test süresidir; Sheets yazma veya ağ performansı değildir. Test edilen kaynak henüz uzak depoya commit edilmedi; uzak kaynakla eşleşme daha sonra doğrulanacak. Formül kontrolleri sınanan girdiler için geçerlidir; tüm dışa aktarma güvenliği, PK/UQ tekilliği, yazma, kilit rekabeti ve yetkilendirme henüz doğrulanmadı.

**Sonraki adım:** Yalnız DataRepository.js değişikliğini commit etmek, develop ile rebase ederek göndermek, uzak kaynak doğrulaması ve ardından Users için kilitli INSERT uygulamasına geçmek.

## LOG-072 — 2026-12-10
**Konu:** Users kayıt doğrulaması ve yerel birim test hazırlığı.

**Gerçekleşen:** Yerel düzenlemede eksik kapanış parantezi nedeniyle node --check Unexpected end of input verdi; fonksiyon kapanışı düzeltilince kullanıcı kontrolün hata vermediğini bildirdi. İlk rol/boolean doğrulaması git diff üzerinden incelendi. Sonraki genişletilmiş doğrulama için git diff --stat 70 eklenen satır bildirdi; son kaynak içeriği henüz uzak depoya aktarılmadı, bu çıktı tek başına doğruluğu kanıtlamaz.

**Test:** tests/unit/user-validation.test.cjs eklendi (50265c40f6f30e51c97e3c81454ea77294dd86e9); uzak kaynak yeniden okundu. Node test runner ve VM ile gerçek Schema.js ve yerel DataRepository.js yüklenir, Google servisleri çağrılmaz. 20 test: geçerli öğretmen ve pasif öğrenci, rol/boolean, metin, anahtar biçimleri, e-posta, UTC tarih, formül başlangıçları ve kontrol karakterleri, eksik/fazla alan, geçersiz kayıt tipleri. Sonuçlar henüz ölçülmedi.

**Sonraki adım:** Yerel düzenlemeyi koruyarak git pull --ff-only origin develop, node --check ve node --test tests/unit/user-validation.test.cjs yürütmek. Testler geçmeden commit/push veya DEV aktarımı yapılmayacak. INSERT ve tekillik kontrolü henüz uygulanmadı.

## LOG-071 — 2026-12-10
**Konu:** DataRepository güvenli INSERT sözleşmesi.

**Karar:** İlk yazma yolu yalnız Users tablosuyla sınırlandırılacak. insertV2Record_(tableName, record) iç sunucu fonksiyonu olacak; diğer tabloların yazılması FK/UQ ve iş kuralları tanımlanmadan açılmayacak. Şemadaki yedi alanın eksiksiz ve fazlasız olması, PK user_id ve UQ identity_subject, TEACHER/STUDENT rolü, boolean active, geçerli UTC ISO 8601 created_at, temel e-posta biçimi ve metin girdilerinin formül riskine karşı doğrulanması hedeflenir. Kimlik ve zaman değerleri nihai servis tarafından sunucuda üretilir; bu ilk DEV sözleşmesinde sentetik sabitler kullanılır. Tekillik kontrolü ve yazma aynı ScriptLock kapsamındadır; flush ve değer geri okuması kilit bırakılmadan yapılır. Kullanıcı metni düz metin olarak saklanacak; muhafazakar formül başlangıcı reddi ilk DEV kapsamı için seçildi. Silme veya otomatik geri alma yapılmayacak; belirsiz yazma sonucu ayrı uzlaştırma gerektirir.

**Kabul ölçütleri:** Geçerli sentetik kayıt ekleme ve tipleriyle geri okuma, yinelenen PK ve identity_subject reddi, eksik/fazla alan ve geçersiz rol/boolean/zaman/e-posta reddi, formül riskli metin reddi, desteklenmeyen tablo reddi, reddedilen işlemlerde satır sayısının korunması. Eşzamanlı insert ve kesinti ayrı senaryolardır.

**Durum:** Sözleşme tanımlandı; INSERT kodu eklenmedi. Geliştirici ilk doğrulama fonksiyonunu yerel kaynakta uygulayacak; kod incelemesi ve testlerden önce DEV'e yazma yolu aktarılmayacak. Yetkilendirme henüz mevcut değildir; üretim dağıtımı yapılmaz.

## LOG-070 — 2026-12-10
**Konu:** DataRepository birincil anahtar arama testinin tamamlanması.

**Gerçekleşen:** DEV aktarımında cd ve if komutlarının aynı satırda ayırıcı olmadan birleşmesi nedeniyle ilk deneme başarısız oldu; çalışma dizini düzeltilerek test yürütüldü. testDevRepositoryLookup 22:26:40–22:26:45 arasında tamamlandı. 22:26:44 çıktısı REPOSITORY_LOOKUP_OK, passed=6; existing_key, missing_key, invalid_key, unknown_table, read_preserves_data, duplicate_key; fixtureCleanup=true.

**Sonuç:** Altı senaryonun tamamı gerçek DEV ortamında sentetik Users kayıtları ile başarılı. Test kendi geçici kayıtlarının içeriğini temizlediğini bildirdi. PK okuma kontrolü doğrulandı; yazma yolu henüz uygulanmadı. Bu tek tablo üzerindeki kontrollü testtir, genel veri bütünlüğü veya performans garantisi değildir.

**Sonraki adım:** Kilit altında güvenli kayıt ekleme; şema alanları, PK tekilliği, hücre formülü riski ve veri tipi kontrolleri. İlk kapsam Users tablosu; diğer tablolar için FK, UQ ve iş kuralları ayrı doğrulanacak.

## LOG-069 — 2026-12-10
**Konu:** Birincil anahtar arama kodunun uzak depoya aktarılması ve test hazırlığı.

**Gerçekleşen:** Yerel develop dalı git pull --rebase origin develop ile çakışmasız senkronize edildi; git push origin develop 38e1911..052dcd0 aralığını aktardı. DataRepository.js uzak kaynağında findV2Record_ fonksiyonu yeniden okundu ve LOG-068 incelemesiyle eşleşti. RepositoryChecks.js eklendi (a3a307977780b8e70fe49f1401c71f9651f143ce), uzak kaynak yeniden okundu.

**Deney:** testDevRepositoryLookup sadece DEV ve boş Users tablosunda iki geçici sentetik kayıt oluşturur; mevcut kimlik, bulunmayan kimlik, geçersiz kimlikler, bilinmeyen tablo, okumanın veri değerlerini koruması ve yinelenen PK reddi olmak üzere altı kontrol yürütür. Script kilidi altında kendi iki test satırının içeriğini temizler; başlığı silmez. Zaman alanı metin biçiminde ayarlanır ve biçimlendirme temizlik sonrasında kalabilir. Üretim verisi kullanılmaz. Test sırasında doğrudan Sheet düzenlemesi yapılmamalıdır.

**Durum:** Gerçek yürütme henüz yapılmadı. Test düzeneği doğrudan Sheets yazımı kullanır; güvenli repository insert/update, FK/UQ, yetkilendirme ve kesinti sonrası temizlik henüz doğrulanmadı. Sonraki adım: iki kaynak dosyasını DEV'e aktarmak ve testDevRepositoryLookup sonucunu incelemek.

## LOG-068 — 2026-12-10
**Konu:** Birincil anahtarla kayıt arama fonksiyonunun yerel kod incelemesi.

**Gerçekleşen:** JavaScript fonksiyonunun önce PowerShell'e yapıştırılması sözdizimi hatası oluşturdu. Ardından geliştirici, sağlanan fonksiyonu Not Defteri üzerinden src/v2/DataRepository.js dosyasına ekledi. Paylaşılan git diff çıktısında findV2Record_(tableName,id) fonksiyonunun boş, string olmayan ve başında/sonunda boşluk bulunan kimlikleri reddettiği; readV2Rows_ üzerinden tabloyu okuduğu; şemanın ilk alanını birincil anahtar olarak kullandığı; strict eşitlik ile find araması yaptığı ve eşleşme yoksa null döndürdüğü görüldü. Dosya sonunda satır sonu eksikliği işlevsel hata değildir.

**Durum:** Statik inceleme olumlu. Fonksiyon yerel çalışma kopyasındadır; bu kayıt sırasında kaynak değişikliği henüz commit/push edilmemiş ve çalışma zamanı test edilmemiştir. Sonraki adım: yerel sözdizimi kontrolü, uzak develop ile fast-forward senkronizasyonu, kaynak commit/push ve sentetik kayıtlarla pozitif/negatif testler.

## LOG-067 — 2026-12-10
**Konu:** DataRepository ilk DEV okuma testi.

**Gerçekleşen:** İlk clasp push denemesinde çalışma dizini Git deposuydu; .clasp.json bulunamadı, proje kimliği kontrolü aktarımı engelledi. DEV dizinine geçildikten sonra 16:48:13–16:48:22 testDevRepositoryRead tamamlandı. REPOSITORY_READ_OK, tableCount=12, invalidTableRejected=true ve 12 tablonun her birinde rows=0 bildirildi.

**Sonuç:** Boş şema okuma ve bilinmeyen tablo reddi gerçek DEV ortamında doğrulandı. Yaklaşık 9 saniye bütün şemayı tarayan smoke testin süresidir; tek kayıt sorgusunun gecikmesi değildir. Dolu tablo, anahtar arama, yazma, FK/UQ, yetkilendirme ve eşzamanlılık henüz doğrulanmadı.

**Sonraki adım:** Birincil anahtarla kayıt arama fonksiyonunun geliştirici tarafından uygulanması; sentetik Users kaydı ile mevcut ve bulunmayan kimlik, tekillik ve güvenli yazma kontrolleri.

## LOG-066 — 2026-12-10
**Konu:** Şema idempotans testi ve DataRepository başlangıcı.

**Gerçekleşen:** initializeDevCoreSchema ikinci yürütmesi 16:27:15–16:27:30 arasında tamamlandı. SCHEMA_VERIFIED: 12 tablo, 82 alan, her tabloda 0 veri satırı. SCHEMA_INITIALIZED: created=[], initialized=[], preserved listesinde 12 tablo, Europe/Istanbul. Boş şemada tekrar kurulum kabul ölçütleri sağlandı; dolu kayıtların korunması henüz test edilmedi.

**Kod:** src/v2/DataRepository.js salt okunur temel modülü eklendi (f89a07a852910321a8d59c5771417d6c513a8126); uzak kaynak yeniden okundu. getV2Table_ yalnız şemadaki tablo adlarını kabul eder ve başlık doğrular. readV2Rows_ başlığı hariç tutar, boş tabloda [] döndürür, veri formüllerini ve geçersiz/tekrarlanan birincil anahtarları reddeder, satırları alan adıyla nesneye dönüştürür. testDevRepositoryRead 12 tabloyu ve bilinmeyen tablo reddini kontrol eder; kayıt içeriği günlüğe yazılmaz.

**Sınırlılıklar:** Henüz DEV ortamında çalıştırılmadı; boş olmayan tablo, PK hataları, formüller, performans, FK/UQ, yazma, yetkilendirme ve eşzamanlı veri tutarlılığı test edilmedi. İlk okuma tasarımı tablo taramasıdır; doğrudan istemciye açılmaz. Sonraki adım: DEV smoke test, geliştiricinin birincil anahtar arama fonksiyonunu yazması ve sentetik kayıtlarla doğrulaması.

## LOG-065 — 2026-12-10
**Konu:** V2 fiziksel şemanın ilk kurulumu ve bağımsız doğrulaması.

**Gerçekleşen:** initializeDevCoreSchema 16:24:58–16:25:12 arasında tamamlandı. 16:25:11 SCHEMA_VERIFIED: 12 tablo, 82 sütun, her tabloda 0 veri satırı. SCHEMA_INITIALIZED: Europe/Istanbul; created ve initialized listelerinde Users, Exams, ExamVersions, Questions, ExamRuns, Enrollments, Attempts, Answers, Results, Events, Reports, Jobs; preserved=[].

**Bağımsız doğrulama:** Sheets metadata 12 beklenen sekmeyi, Europe/Istanbul saat dilimini ve her sekmede bir dondurulmuş başlık satırını doğruladı. V2_DATA_MODEL.md üzerinden türetilen 82 başlık ile her sekmenin ilk satırı birebir eşleşti; kontrol edilen ikinci satırlar boş. Tam veri satırı sayısı Apps Script çıktısından alınmıştır. Fiziksel grid her sekmede 1000x26; 82 sayısı toplam şema alanıdır, tahsisli grid sütunu değildir.

**Sonuç:** İlk kurulum kabul ölçütleri başarılı. Tekrar çalıştırma ve mevcut kayıtları koruma davranışları henüz sınanmadı. PK/FK/UQ ve yetki kontrolleri henüz uygulanmadı.

**Sonraki adım:** initializeDevCoreSchema fonksiyonunu ikinci kez çalıştırıp created=[], initialized=[], preserved listesinde 12 tablo ve değişmeyen şema doğrulamasını gözlemek. Ardından DataRepository modülünün okuma/yazma tasarımı ve sentetik kayıt testleri.

## LOG-064 — 2026-12-10
**Konu:** DEV Core bağlantı testi ve fiziksel şema kurulum hazırlığı.

**Gerçekleşen:** 16:23:06–16:23:07 testDevCoreConnection tamamlandı. CORE_CONNECTED; doğru başlık; tek Sayfa1, usedRows=0, usedColumns=0; expectedTables=12, expectedColumns=82. Apps Script çalışma zamanı e-tablo saat dilimini America/Los_Angeles olarak bildirdi; önceki connector metadata Etc/GMT göstermişti. Kurulumda gerçek Apps Script değerini Europe/Istanbul olarak ayarlama ve yeniden okuma kararı alındı; UTC ISO 8601 depolama kuralı değişmedi.

**Kod:** Schema.js initializeDevCoreSchema fonksiyonu eklendi (6f6b3e8971d228faacf51129205c313b5c86c47e), uzak içerik yeniden okundu. Script lock altında mevcut düzen önceden doğrulanır; yalnız tek ve boş Sayfa1 Users olarak yeniden adlandırılır; eksik tablolar oluşturulur; boş tablolara başlık yazılır; geçerli başlıklı tablolar korunur. Beklenmeyen sekme veya başlık hatasında işlem reddedilir. Sekme/satır silme ve veri temizleme yoktur. Script ve e-tablo zaman dilimi kontrolü ve son şema doğrulaması eklenmiştir. Referans: https://developers.google.com/apps-script/reference/spreadsheet/spreadsheet#setSpreadsheetTimeZone(String) ve https://developers.google.com/apps-script/reference/spreadsheet/sheet.

**Kabul:** İlk kurulumda 12 tablo/82 sütun/0 veri satırı, Europe/Istanbul; ikinci çalıştırmada created=[] ve initialized=[], 12 korunmuş tablo; bağımsız Sheets doğrulaması. Kurulum işlemi Sheets üzerinde atomik değildir, yarıda kesilirse geçerli kısmi düzen üzerinden yeniden denenebilir; gerçek tekrar çalıştırma henüz test edilmedi. PK/FK/UQ, yetkilendirme ve veri erişim işlemleri henüz uygulanmadı.

## LOG-063 — 2026-12-10
**Konu:** V2 Core Database ve şema tanımı.

**Gerçekleşen:** Yeni özel Google Sheets dosyası Online Exam System V2 - DEV Core Database olarak doğrulandı. Eski veri tabanından farklı kimlikli; tek Sayfa1 sekmesi, 1000x26 grid, tr_TR locale, Etc/GMT zaman dilimi. A1:L5 aralığı boş; bütün sekmenin boşluğu DEV bağlantı kontrolünde getLastRow/getLastColumn ile doğrulanacak. Kimlik Git dışında V2_DATABASE_ID Script Property olarak tutulacak.

**Kod:** src/v2/Schema.js dosyasındaki 12 tablo ve 82 sütun doğrudan V2_DATA_MODEL.md tanımlarından türetildi. openDevCoreDatabase_ DEV ortamını, ayrı kimliği ve beklenen başlığı denetler. testDevCoreConnection ve verifyDevCoreSchema salt okunur kontrollerdir. Uzak kaynak yeniden okundu. Commitler: 2ef23e6f83693cf3094a73d15844caaa6f222d10 ve fc0d0e4a563e2b11b36d68df797d3acc0864154a.

**Durum:** Fiziksel 12 tablo henüz kurulmadı; veri erişim ve bütünlük kuralları geliştirilmedi. Yeni e-tablosuna yazma yapılmadı. Eski SPREADSHEET_ID ve rapor prototipi korunuyor.

**Sonraki adım:** V2_DATABASE_ID eklenmesi, Schema.js senkronizasyonu, testDevCoreConnection çıktısının doğrulanması; ardından güvenli ve yeniden çalıştırılabilir şema kurulum fonksiyonu.

## LOG-062 — 2026-12-10
**Konu:** Deney 006 kapanışı ve veri katmanına geçiş.

**Gerçekleşen:** cleanupDevConcurrencyTest 16:16:28 tamamlanma bildirimi ve removedTestTriggers=0 çıktısı verdi. Gönderilen günlükte başlangıç ve bilgi satırlarının saatleri bir saniye ters sıralı olduğundan yürütme süresi çıkarılmadı. Temel rapor deneyleri kapatıldı.

**Karar:** Sonuclar sekmesi ve mevcut raporlama prototipi korunacak; 12 tabloluk V2 fiziksel şema ayrı DEV e-tablosunda kurulacak. Mevcut SPREADSHEET_ID değişmeyecek; yeni veri katmanı için ayrı V2_DATABASE_ID yapılandırması kullanılacak. Böylece prototipin tek sekme önkoşulu bozulmayacak. docs/V2_DATA_MODEL.md ve ADR-001 yeniden incelendi. İlk iterasyonda Questions sürüme bağlıdır; bağımsız soru bankası kapsam dışıdır.

**Sonraki adım:** Boş özel DEV V2 veri tablosu oluşturmak, bağlantıyı ayrı yapılandırmak, 12 sekmenin başlıklarını veri modeline göre kurmak ve şema doğrulaması yapmak. Henüz fiziksel şema, veri erişim kodu veya uygulama düzeyi kısıtlar uygulanmadı.

## LOG-061 — 2026-12-10
**Konu:** Deney 006 — Eşzamanlı ilk rapor oluşturma sonuçları.

**Gerçekleşen:** batchId=e37d8796-ae4c-4c3f-af51-1880575ed787; reportKey=DEV-CREATE-e37d8796-ae4c-4c3f-af51-1880575ed787; initialMatchingFiles=0 (LOG-060). Talep A requestId=c95ee922-d998-4640-865a-91e1e02c6243; lockRequestedMs=1796908378951, lockAcquiredMs=1796908379038, lockReleaseStartedMs=1796908381859, waitMs=87, kritik süre=2821 ms; CREATED. Talep B requestId=e9fd3249-b7b9-4400-9508-74d3619a8a26; lockRequestedMs=1796908379266, lockAcquiredMs=1796908381933, lockReleaseStartedMs=1796908386397, waitMs=2667, kritik süre=4464 ms; UPDATED. İki yürütme tamamlandı; aynı yeni dosya kimliği, matchingFiles=1 ve rows=3 bildirildi. Talepler arası 315 ms, B talebi A kilit ediniminden 228 ms sonra; B kilit edinimi A bırakma başlangıcından 74 ms sonra.

**Bağımsız Drive doğrulaması:** Klasörde tam iki XLSX: önceki DEV-TEST-001.xlsx ve yeni DEV-CREATE-e37d8796-ae4c-4c3f-af51-1880575ed787.xlsx. Yeni raporun kimliği iki yürütmedeki kimlikle eşleşti; 5400 bayt, MD5 c91959d6faeb1504cd4dc32f2e70b9ff, oluşturma 16:13:01.143, değiştirme 16:13:04.897 (yerel saat). Önceki dosya kimliği, 5400 bayt boyutu, 2c27a689f68c9c0df8143430081e428c MD5 özeti ve 15:56:39.490 değiştirme zamanı aynen korundu. Her iki dosya paylaşılmamış durumda.

**Sonuç:** LOG-058 kabul ölçütlerinin tamamı sağlandı. Aynı script içinde iki eşzamanlı ilk oluşturma talebi tek yeni dosyayla sonuçlandı. Yüksek yük, farklı script projeleri ve dış müdahaleler hakkında genelleme yapılmaz. Tetikleyici/batch temizliği henüz doğrulanmadı. Deney 007/008 entegrasyona ertelendi.

**Sonraki adım:** cleanupDevConcurrencyTest yürütmesi ve sonrasında V2 veri modeli temelinde veri erişim katmanı geliştirmesi. Üretim sistemi değiştirilmedi.

## LOG-060 — 2026-12-10
**Konu:** Deney 006 — İlk rapor oluşturma yarışının hazırlanması.

**Gerçekleşen:** scheduleDevFirstCreateTest yürütmesi 16:09:58 başlangıçlı, 16:10:01 tamamlanma bildirimli. 16:10:00 günlüğünde batchId=e37d8796-ae4c-4c3f-af51-1880575ed787, triggerCount=2, reportKey=DEV-CREATE-e37d8796-ae4c-4c3f-af51-1880575ed787, initialMatchingFiles=0, startLocal=2026-12-10 16:12:58.882 kaydedildi.

**Durum:** Hazırlık başarılı. İki tetikleyicinin teslimi, gerçek kilit rekabeti, CREATED/UPDATED sonuçları ve dosya tekilliği henüz doğrulanmadı.

**Sonraki adım:** Her iki devConcurrentTrigger yürütmesinin tam günlüklerini toplamak; aynı batch ve rapor anahtarı, farklı requestId, kilit zamanları ve dosya kimliklerini karşılaştırmak. Drive üzerinden eski raporun korunmasını ve yeni raporun tekilliğini bağımsız olarak doğrulamak.

## LOG-059 — 2026-12-10
**Konu:** Deney 006 — DEV kaynak senkronizasyonu.

**Gerçekleşen:** Yerel develop dalında git pull --ff-only origin develop komutu Already up to date çıktısı verdi. ReportService.js ve ConcurrencyChecks.js DEV dizinine kopyalandı. Script kimliği kontrolü ardından clasp push komutu Script is already up to date çıktısı verdi.

**Durum:** Komut çıktıları kaynak senkronizasyonunda bekleyen değişiklik olmadığını gösteriyor. DEV editöründeki yeni fonksiyonun görünürlüğü ve gerçek yürütme henüz doğrulanmadı.

**Sonraki adım:** ConcurrencyChecks.gs içindeki scheduleDevFirstCreateTest fonksiyonunu bir kez çalıştırmak; batchId, reportKey, initialMatchingFiles, triggerCount ve startLocal değerlerini kaydetmek. Deney 007 ve 008 entegrasyon aşamasına ertelendi; Deney 006 sonrasında veri erişim katmanına geçilecek.

## LOG-058 — 2026-12-10
**Konu:** Deney 006 — Eşzamanlı ilk rapor oluşturma deneyinin tasarımı.

**Gerçekleşen:** ReportService.js dosyasında doğrulanmış rapor anahtarına göre dosya adı ve Script Properties anahtarı ayrıştırıldı. Varsayılan DEV-TEST-001.xlsx ve DEV_REPORT_FILE_ID davranışı korundu. ConcurrencyChecks.js dosyasında scheduleDevFirstCreateTest fonksiyonu, her deney için benzersiz DEV-CREATE-<UUID> rapor anahtarı ve iki tek seferlik tetikleyici oluşturacak şekilde mevcut test düzeneği genişletildi. Tetikleyiciler aynı anahtarı gerçek raporlama fonksiyonuna iletir. Yeni raporun bulunmadığı hazırlık aşamasında kontrol edilir. Uzak kaynak içerikleri yeniden okundu. Kaynak commitleri 905a6bdeca9775bf3930aa013fab0c4fdcefaeb8 ve 7df51f9c337e7844937094b5b52733783ceb16cb.

**Kabul ölçütleri:** Başlangıçta yeni rapor anahtarına ait 0 dosya; aynı batchId ve reportKey ile iki farklı requestId; ölçülen kilit rekabeti; tam bir CREATED ve bir UPDATED sonucu; iki sonuçta aynı yeni fileId ve matchingFiles=1; bağımsız Drive sorgusunda yeni anahtara ait tek XLSX. Mevcut DEV-TEST-001.xlsx korunmalı. Eski dosya dahil klasörde iki dosya bulunması beklenir. Deney öncesi mevcut dosya metadata kontrolü: 5400 bayt; MD5 2c27a689f68c9c0df8143430081e428c; değiştirme zamanı 2026-12-10T12:56:39.490Z (UTC).

**Sınırlılıklar:** Kaynak değişikliği henüz DEV ortamında yürütülmedi. 10000 ms kilit sınırı korunduğundan ikinci talep zaman aşımına uğrayabilir; bu durumda iki başarılı işlem kriteri karşılanmaz. Tetikleyici teslim zamanları kesin değildir. Yeni anahtar yalnız sentetik DEV raporları içindir; gerçek sınav oturumu veri modeli veya genel üretim servisi değildir. Mevcut dosya silinmedi; üretim sistemi değiştirilmedi.

## LOG-057 — 2026-12-10
**Konu:** Deney 005 — Kilit zaman aşımı sonrası kurtarma ve kapanış.

**Gerçekleşen:** cleanupDevTimeoutTest yürütmesi 15:56:28 başlangıçlı, 0.734 s süreli ve Tamamlandı durumunda; removedTestTriggers=0 çıktısı alındı. Ardından testDevReport yürütmesinde DEV, Sonuclar, 8 sütun, 3 kayıt, UPDATED, matchingFiles=1 ve önceki rapor kimliği görüldü. requestId=4be707d1-fc7d-49e4-8c95-5515bd97b831; lockRequestedMs=1796907397172, lockAcquiredMs=1796907397241, lockReleaseStartedMs=1796907400771, waitMs=69. Kritik işlem süresi 3530 ms.

**Bağımsız doğrulama:** Drive klasöründe tek DEV-TEST-001.xlsx dosyası bulundu; kimlik korundu, boyut 5400 bayt, son değiştirme zamanı 15:56:39.490 (yerel saat), MD5 2c27a689f68c9c0df8143430081e428c. Zaman aşımı aşamasında dosyanın değişmediği LOG-055 ile, ayrı başarılı kurtarma yürütmesinin dosyayı güncellediği bu kayıtla doğrulandı. MD5 değişikliği tek başına öğrenci verisinin değiştiği anlamına gelmez.

**Sonuç:** Deney 005'in altı kabul ölçütü sağlandı; temizlik aşaması tamamlandı. Kontrollü kilit zaman aşımı sonrasında manuel yeni talep başarılı. Otomatik yeniden deneme, genel servis kesintisi ve yüksek yük henüz test edilmedi. Üretim sistemi değiştirilmedi.

**Sonraki adım:** Deney 006 için mevcut rapora dokunmadan ayrı DEV test raporu kimliği ile eşzamanlı ilk oluşturma senaryosunu tasarlamak; iki talebin aynı dosyaya yönelmesi ve tek CREATE işlemi hedeflenecek.

## LOG-056 — 2026-12-10
**Konu:** Deney 005 — Kurtarma aşamasında yanlış fonksiyon seçimi.

**Gözlem:** 15:51:20 başlangıçlı cleanupDevConcurrencyTest yürütmesi removedTestTriggers=0 çıktısıyla tamamlandı. 15:51:49 tarihinde testDevConcurrentReport fonksiyonu Prepare a fresh concurrency test first hatası verdi. Bu fonksiyonlar Deney 004 düzeneğine aittir; Deney 005 kurtarma testi yerine geçmez.

**Düzeltme:** Önce cleanupDevTimeoutTest, ardından testDevReport fonksiyonu çalıştırılacak. Zaman aşımı deneyi yeniden başlatılmayacak.

**Durum:** Deney 005 için temizlik ve kurtarma doğrulaması bekleniyor. Yanlış fonksiyon seçimi rapor servisinin kurtarma başarısızlığı olarak değerlendirilmedi.

## LOG-055 — 2026-12-10
**Konu:** Deney 005 — Beklenen kilit zaman aşımı ve Excel bütünlüğü.

**Ölçümler:** Aynı batchId=4c825a77-5739-4c9a-90cc-649ae77202a2 deneyinde HOLDER acquiredMs=1796906872557, releaseStartedMs=1796906892589, heldMs=20032; CONTENDER requestId=305fcf8a-62d6-49a1-96cd-df3c8e4bc644, lockRequestedMs=1796906872759, lockTimeoutMs=1796906882824, waitMs=10065, status=REPORT_LOCK_TIMEOUT ve EXPECTED_TIMEOUT, observedMs=1796906882828. İkinci talep kilit alımından 202 ms sonra başladı ve bırakma başlangıcından 9765 ms önce zaman aşımına uğradı. 10000 ms hedefinden 65 ms (%0,65) sapma ölçüldü.

**Bağımsız doğrulama:** Drive metadata ve klasör sorgusu DEV-TEST-001.xlsx dosyasının kimliğinin korunduğunu, klasörde tek dosya bulunduğunu, boyutun 5400 bayt, MD5 özetinin dd9bde43919d5c734bd40bf736653253 ve değiştirme zamanının 15:32:20.786 (yerel saat) olarak değişmeden kaldığını doğruladı. LOG-052 referansıyla eşleşti.

**Sonuç:** Kontrollü kilit zaman aşımı ve mevcut raporun korunması kriterleri sağlandı. Genel hata toleransı, servis kesintisi ve otomatik yeniden deneme bu deneyle kanıtlanmış değildir. Tetikleyici temizliği ve ayrı kurtarma yürütmesi bekleniyor. Üretim sistemi değiştirilmedi.

**Sonraki adım:** cleanupDevTimeoutTest ile deney durumunu temizlemek; ardından testDevReport fonksiyonunu ayrı çalıştırarak kilit alımını, UPDATED sonucunu ve dosya tekilliğini doğrulamak.

## LOG-054 — 2026-12-10
**Konu:** Deney 005 — Kontrollü kilit zaman aşımı deneyinin başlatılması.

**Gerçekleşen:** scheduleDevTimeoutTest yürütmesi 15:44:51–15:44:55 arasında tamamlandı. Fonksiyon çıktısında batchId=4c825a77-5739-4c9a-90cc-649ae77202a2, triggerCount=2, holdMs=20000, timeoutMs=10000 ve startLocal=2026-12-10 15:47:52.374 değerleri görüldü.

**Durum:** Hazırlık ve tetikleyici oluşturma doğrulandı. HOLDER ve CONTENDER yürütmeleri, beklenen zaman aşımı, dosya bütünlüğü ve kurtarma henüz doğrulanmadı. Gerçek tamamlanma zamanı Google servislerinin çalışma süresine bağlıdır.

**Sonraki adım:** İki devTimeoutTrigger yürütmesinin tamamlanmış günlüklerini incelemek, kurtarma çalıştırmasından önce mevcut Excel dosyasının MD5 özeti, değiştirme zamanı, kimliği ve klasördeki dosya sayısını doğrulamak. Üretim sistemi değiştirilmedi.

## LOG-053 — 2026-12-10
**Konu:** Deney 005 test düzeneğinin DEV ortamına aktarılması.

**Gerçekleşen:** Geliştiricinin terminal çıktısına göre clasp push işlemi 15:42:30'da tamamlandı. appsscript.json, ConcurrencyChecks.js, Config.js, DevChecks.js, ReportService.js ve TimeoutChecks.js dosyaları aktarıldı.

**Sonraki işlem:** scheduleDevTimeoutTest fonksiyonu bir kez çalıştırılacak; iki tek seferlik tetikleyici, 20000 ms kilit tutma süresi, 10000 ms kilit bekleme sınırı ve ortak başlangıç zamanı kontrol edilecek. Deney bitiminde HOLDER ve CONTENDER günlükleri karşılaştırılacak. Raporun dosya kimliği, MD5 özeti ve değiştirme zamanı kurtarma çalıştırmasından önce bağımsız olarak doğrulanacak.

**Durum:** Kaynak aktarımı doğrulandı. Zaman aşımı, dosyanın değişmeden korunması ve kurtarma testi henüz doğrulanmadı. Üretim sistemi değiştirilmedi.

## LOG-052 — 2026-12-10
**Konu:** Deney 005 — Kilit zaman aşımı ve hata toleransı test düzeneği.

**Gerçekleşen:** ReportService.js içindeki 10000 ms waitLock çağrısı tryLock ile değiştirilerek kilit alınamadığında kritik bölgeye girmeden REPORT_LOCK_TIMEOUT hata kodu ve ölçüm çıktısı üretilmesi sağlanacak şekilde kod düzenlendi. TimeoutChecks.js dosyasında iki tek seferlik DEV tetikleyicisi, ortak başlangıç, 20000 ms kilit tutan HOLDER ve gerçek rapor fonksiyonunu çağıran CONTENDER rolleri tanımlandı. CONTENDER aynı deney kimliğine ait kilit alım işaretini doğrular; yalnız beklenen hata kodunu kabul eder. Uzak dosyalar yeniden okunarak doğrulandı. Kaynak commitleri 0a6e06d7e80e5eb2a20acb7e3c316c6b4fdb495f ve 0d1c6b5e835fcb8b7325433c9d3a44a1375e1861.

**Deney öncesi referans:** DEV-TEST-001.xlsx, 5400 bayt, MD5 dd9bde43919d5c734bd40bf736653253, son değiştirme zamanı 15:32:20.786 (yerel saat). LOG-049 klasörde tek dosya olduğunu doğrulamıştı. Dosya kimliği depoya eklenmedi.

**Kabul ölçütleri:** Aynı deneyde HOLDER kilidi tutarken CONTENDER kilit istemeli; yaklaşık 10 saniyelik bekleme sonunda REPORT_LOCK_TIMEOUT ve EXPECTED_TIMEOUT alınmalı, zaman aşımı HOLDER bırakma başlangıcından önce olmalı. Bağımsız Drive sorgusunda dosya kimliği, dosya sayısı, MD5 ve değiştirme zamanı referansla aynı kalmalı. Bu kontrol tamamlandıktan sonra cleanupDevTimeoutTest ve ayrı bir testDevReport kurtarma yürütmesi ile kilidin serbest olduğu ve mevcut raporun güncellenebildiği doğrulanmalı.

**Sınırlılık:** Kod henüz DEV ortamına aktarılmadı veya yürütülmedi. Zaman tetikleyicileri kesin zamanda çalışmayabilir; çakışma ölçümle doğrulanacaktır. Bu deney gerçek servis kesintisini veya genel sistem hata toleransını değil, kontrollü kilit zaman aşımını kapsar. Üretim sistemi değiştirilmedi.

## LOG-051 — 2026-12-10
**Konu:** Deney 004 — Test düzeneğinin kapatılması.

**Gerçekleşen:** cleanupDevConcurrencyTest fonksiyonu 15:36:04'te tamamlandı. removedTestTriggers=0 çıktısı, mevcut kullanıcıya ait devConcurrentTrigger test tetikleyicilerinin temizlik sırasında kalmadığını gösterdi. Fonksiyon deney batch özelliğini de kaldırır.

**Sonuç:** LOG-050'de doğrulanan iki eşzamanlı rapor güncellemesi deneyinin temizlik aşaması tamamlandı. 10 saniyelik kilit zaman aşımı sınırına yakın bekleme gözlemi nedeniyle bir sonraki deney, kilit alınamadığında mevcut raporun korunması ve sonraki isteğin çalışabilmesi üzerine odaklanacaktır.

**Sınırlılık:** Bu kontrol yalnızca ilgili test tetikleyicilerini kapsar. Üretim sistemi değiştirilmedi.

## LOG-050 — 2026-12-10
**Konu:** Deney 004 — Eşzamanlı rapor güncellemelerinde kilit davranışının doğrulanması.

**Kanıt:** Aynı batchId=335063df-2c15-4656-9cde-3b62153c296b ve startMs=1796905927567 değerlerine sahip iki farklı istek tamamlandı. A (3c6fc601-5bde-4f6e-a4c1-5fa8014bcde4): lockRequestedMs=1796905927640, lockAcquiredMs=1796905927702, lockReleaseStartedMs=1796905937154, waitMs=62. B (d6db2fe3-ce70-426b-aa72-22cad2092e21): lockRequestedMs=1796905927737, lockAcquiredMs=1796905937221, lockReleaseStartedMs=1796905942507, waitMs=9484. Her iki yürütme UPDATED, matchingFiles=1, rows=3 ve aynı rapor kimliği döndürdü. LOG-049 bağımsız Drive klasör sorgusu tek XLSX dosyası olduğunu doğruladı.

**Analiz:** Kilit talepleri arasındaki fark 97 ms. B, A kilidi aldıktan 35 ms sonra kilit istedi. A kritik bölge süresi (kilit alımından bırakma başlangıcına) 9452 ms, B için 5286 ms. B kilidi A'nın bırakma başlangıcından 67 ms sonra aldı. Ölçülen kritik bölgeler çakışmadı. İkinci talebin bekleme süresi 10000 ms kilit zaman aşımı sınırının yalnızca 516 ms altında kaldı.

**Sonuç:** İki eşzamanlı mevcut rapor güncellemesi senaryosunda ortak deney kimliği, gerçek kilit rekabeti, iki başarılı güncelleme, aynı dosya kimliği ve bağımsız dosya tekilliği ölçütleri sağlandı. Tetikleyici temizliği henüz doğrulanmadı.

**Sınırlılıklar:** Tek deney, üç sentetik kayıt, aynı script ve mevcut tek rapor; eşzamanlı ilk dosya oluşturma, farklı kullanıcılar, yüksek yük, zaman aşımı ve kesinti sonrası uzlaştırma test edilmedi. Bulut günlüklerinin gösterim zamanları yerine kodun sayısal zaman damgaları kullanıldı. 10 saniyelik kilit bekleme sınırına yakınlık nedeniyle zaman aşımı davranışı ayrı test edilmelidir; genel eşzamanlılık güvenliği veya ölçeklenebilirlik garantisi verilmez. Üretim sistemi değiştirilmedi.

**Sonraki adım:** cleanupDevConcurrencyTest fonksiyonunu bir kez çalıştırıp kalan test tetikleyicilerinin sayısını kontrol etmek; ardından kilit zaman aşımı/hata toleransı testini planlamak.

## LOG-049 — 2026-12-10
**Konu:** Deney 004 — İki otomatik yürütmenin tamamlanması ve dosya tekilliği.

**Gözlem:** Yürütmeler ekranında 15:30:20 başlangıçlı devConcurrentTrigger 122.997 s, 15:30:22 başlangıçlı devConcurrentTrigger 129.569 s süreyle Tamamlandı olarak bildirildi. Toplam yürütme süreleri farkı 6.572 s olup ortak başlangıç öncesi beklemeyi de içerir; doğrudan kilit bekleme süresi değildir.

**Bağımsız doğrulama:** Drive sorgusunda DEV rapor klasöründe tek DEV-TEST-001.xlsx dosyası bulundu; önceki dosya kimliği korundu, boyut 5400 bayt ve son değiştirme zamanı 15:32:20.786 (yerel saat) olarak doğrulandı.

**Durum:** İki otomatik yürütmenin tamamlanması ve dosya tekilliği doğrulandı. İki ayrı yürütmenin batchId/requestId, lockRequestedMs, lockAcquiredMs, lockReleaseStartedMs, waitMs ve UPDATED çıktıları henüz paylaşılmadığından kritik bölgedeki kilit çakışması kesinleştirilmedi. Tetikleyici temizliği de henüz doğrulanmadı. Üretim sistemi değiştirilmedi.

## LOG-048 — 2026-12-10
**Konu:** Deney 004 — İki otomatik yürütmenin gözlenmesi.

**Gözlem:** Geliştiricinin paylaştığı Yürütmeler tablosunda devConcurrentTrigger için 15:30:20 ve 15:30:22 başlangıçlı iki ayrı zaman odaklı yürütme Çalışıyor durumunda görüldü. Otomatik test düzeneğinin iki bağımsız yürütme başlattığı doğrulandı. Planlanan ortak başlangıç 15:32:07.567.

**Durum:** Yürütmelerin eşzamanlı aktif olduğu gözlendi; aynı batchId, kritik bölgedeki kilit çakışması, rapor sonuçları ve tetikleyici temizliği henüz doğrulanmadı. Tamamlanmış iki yürütme günlüğü üzerinden ölçümler karşılaştırılacak. Üretim sistemi değiştirilmedi.

## LOG-047 — 2026-12-10
**Konu:** Deney 004 — Otomatik eşzamanlılık testinin başlatılması.

**Gerçekleşen:** scheduleDevConcurrencyTest yürütmesi 15:29:07–15:29:10 arasında tamamlandı. batchId=335063df-2c15-4656-9cde-3b62153c296b, triggerCount=2 ve startLocal=2026-12-10 15:32:07.567 çıktıları alındı. İki tek seferlik tetikleyicinin oluşturulduğu fonksiyon çıktısıyla doğrulandı.

**Durum:** Hazırlık aşaması başarılı. Tetikleyicilerin teslimi, iki bağımsız yürütmenin çakışması, kilit ölçümleri, rapor tekilliği ve tetikleyicilerin temizlenmesi henüz doğrulanmadı. Üretim sistemi değiştirilmedi.

**Sonraki adım:** Yürütmeler ekranından aynı batchId değerine sahip iki devConcurrentTrigger günlüğünü almak; kilit zamanlarını karşılaştırmak ve Drive klasörünü bağımsız olarak doğrulamak.

## LOG-046 — 2026-12-10
**Konu:** Deney 004 — Manuel yürütme sınırlılığı ve otomatik test düzeneği.

**Gözlem:** Apps Script Yürütmeler ekranında testDevConcurrentReport için 14:15:42 (93.004 s) ve 14:53:16 (78.713 s) başlangıçlı iki tamamlanmış yürütme görülüyor. Başlangıçlar farklı deneylere ait ve yürütmeler çakışmıyor. Son deneyin iki farklı sekmesinden alınan günlükler aynı istek kimliğine ait. Eşzamanlılık kabul kriteri doğrulanmadı; bunun nedeni editör kısıtı mı yoksa manuel başlatma sırası mı, belirlenmedi.

**Düzeltme:** ConcurrencyChecks.js dosyasına iki tek seferlik zaman tetikleyicisini oluşturan scheduleDevConcurrencyTest, ortak başlangıcı kullanan devConcurrentTrigger ve yalnız bu test tetikleyicilerini temizleyen cleanupDevConcurrencyTest fonksiyonları eklendi. Tetikleyicilerin en erken çalışma zamanı yaklaşık 60 saniye sonrası, ortak başlangıç 180 saniye sonrası olarak seçildi. Geç kalan tetikleyici için zaman penceresi denetlenir. Her tetikleyici kendi kaydını finally bloğunda temizlemeye çalışır. Google zaman tetikleyicilerinin kesin teslim zamanı garanti edilmediğinden gerçek çakışma yine ölçümle kanıtlanacaktır. Referans: https://developers.google.com/apps-script/reference/script/clock-trigger-builder ve https://developers.google.com/apps-script/guides/triggers/installable .

**Durum:** Kaynak değişikliği d3348c3bdc402dc9e19ac20d2d88042ba7b0b9f5 commit'inde ve uzak dosya üzerinden doğrulandı. DEV aktarımı, yetkilendirme, tetikleyici yürütmeleri ve kilit ölçümleri henüz yapılmadı. Web uygulaması dağıtımı veya üretim değişikliği yapılmadı.

## LOG-045 — 2026-12-10
**Konu:** Deney 004 — Saat dilimi doğrulaması ve ilk talep ölçümleri.

**Gerçekleşen:** prepareDevConcurrencyTest çıktısında scriptTimeZone ve spreadsheetTimeZone Europe/Istanbul olarak doğrulandı. Ortak başlangıç 14:54:30.485 (1796903670485) olarak belirlendi. İlk talep b8e1c8cd-5b9e-41dd-aab8-57206749a912 için lockRequestedMs=1796903670562, lockAcquiredMs=1796903670690, lockReleaseStartedMs=1796903674719, waitMs=128 ölçüldü. Kilit alımından bırakma başlangıcına kadar 4029 ms geçti. Rapor sonucu UPDATED, matchingFiles=1, rows=3; önceki rapor kimliği korundu.

**Durum:** Saat dilimi kontrolü ve ilk yürütme başarılı. İkinci bağımsız talebin günlüğü henüz paylaşılmadığından gerçek kilit çakışması ve eşzamanlılık kabul kriterleri doğrulanmadı. İlk talebin 128 ms beklemesi tek başına eşzamanlılık kanıtı değildir. Üretim sistemi değiştirilmedi.

## LOG-044 — 2026-12-10
**Konu:** Deney 004 test düzeneğinin DEV ortamına aktarılması.

**Gerçekleşen:** Geliştiricinin terminal çıktısında `clasp.cmd push` işleminin 13:55:48'de tamamlandığı görüldü. Aktarılan dosyalar appsscript.json, ConcurrencyChecks.js, Config.js, DevChecks.js ve ReportService.js.

**Deney protokolü:** DEV Apps Script editörü iki ayrı tarayıcı sekmesinde açılacak. `prepareDevConcurrencyTest` bir kez çalıştırılarak iki saat dilimi denetlenecek ve 90 saniye sonrasına ortak başlangıç belirlenecek. Süre dolmadan iki bağımsız `testDevConcurrentReport` yürütmesi başlatılacak. İstek kimlikleri, kilit talep ve alım zamanları, kilit bırakma başlangıçları, bekleme süreleri, rapor kimliği ve dosya sayısı karşılaştırılacak. Başarı için gerçek kilit çakışması gözlenmeli ve iki yürütme aynı dosyayı güncellemelidir.

**Durum:** Kaynak aktarımı doğrulandı; deney, çalışma zamanı saat dilimleri ve gerçek kilit davranışı henüz doğrulanmadı. Editör iki bağımsız yürütmeye izin vermezse alternatif DEV test düzeneği değerlendirilecektir. Üretim sistemi değiştirilmedi.

## LOG-043 — 2026-12-10
**Konu:** Manifest aktarımı ve Deney 004 — eşzamanlı rapor güncelleme testinin tasarımı.

**Gerçekleşen:** Hedef DEV kimliği koşuluyla yapılan push, manifest üzerine yazma onayı sonrasında 13:52:02'de dört dosyanın aktarılmasıyla tamamlandı. Saat dilimi ayarının çalışma zamanındaki değeri henüz doğrulanmadı. ReportService.js dosyasına istek kimliği, kilit talep/alım/bırakma başlangıcı ve bekleme süresi ölçümü eklendi. ConcurrencyChecks.js dosyasında iki bağımsız manuel çalıştırmayı ortak başlangıç zamanında buluşturan test fonksiyonları hazırlandı. Her iki dosyanın uzak depo içeriği okundu. Bekleme yalnızca deney düzeneğinde, kilit alınmadan önce yapılır. Yeni tetikleyici veya web dağıtımı oluşturulmadı.

**Kabul ölçütleri:** Hazırlık fonksiyonunda script ve e-tablo saat dilimleri Europe/Istanbul olmalı. İki ayrı istek ortak başlangıç değerini kullanmalı; ikinci kilit talebi birinci kilidin bırakılmaya başlanmasından önce gerçekleşmeli ve ikinci kilit alımı birinci bırakma başlangıcından sonra olmalı. Her iki çağrı UPDATED, matchingFiles=1 ve aynı dosya kimliği ile tamamlanmalı; bağımsız Drive sorgusu tek dosya göstermeli. Gerçek çakışma oluşmazsa deney sonuçsuz kabul edilip tekrarlanacak.

**Sınırlılık:** Deney önceden var olan tek raporun iki eşzamanlı güncellemesini kapsar; boş klasörde eşzamanlı ilk oluşturma, farklı kullanıcılar, yük ve kesinti senaryoları ayrıca test edilmelidir. Kod henüz DEV'e aktarılmadı veya çalıştırılmadı. Üretim sistemi değiştirilmedi.

## LOG-042 — 2026-12-10
**Konu:** DEV manifest senkronizasyonu ve saat dilimi standardizasyonu.

**Gerçekleşen:** `clasp.cmd pull` terminal çıktısına göre appsscript.json, Config.js, DevChecks.js ve ReportService.js dosyaları yerel DEV klasörüne çekildi. Manifestte Advanced Drive Service v3 (userSymbol=Drive, serviceId=drive), V8 ve STACKDRIVER ayarları görüldü. Saat dilimi America/New_York olarak tespit edildi; DEV e-tablo saat dilimi Europe/Istanbul olarak daha önce doğrulanmıştı.

**Karar:** Yerel saatle yürütülen sınavlarda tarih/saat işlemlerinin tutarlılığı için manifestin hedef saat dilimi Europe/Istanbul olarak belirlendi. `src/v2/appsscript.json` dosyası develop dalına eklendi ve uzak içerik okunarak doğrulandı. Diğer manifest ayarları korundu. Bu değişiklik tek başına sınav süre yönetiminin doğruluğunu garanti etmez; mutlak zaman temelli süre denetimleri ayrıca test edilecektir.

**Durum:** Manifest sürüm kontrolüne alındı. Düzeltilmiş manifestin DEV projesine aktarımı ve gerçek ortamda saat dilimi doğrulaması henüz yapılmadı. Üretim sistemi değiştirilmedi.

## LOG-041 — 2026-12-10
**Konu:** Deney 003 — Değişen kaynak verinin aynı XLSX dosyasına yansımasının son doğrulaması.

**Gerçekleşen:** Geliştirici testDevReport fonksiyonunu yeniden çalıştırdı. Yürütme günlüğünde 13:41:52'de UPDATED, matchingFiles=1, rows=3 ve önceki raporla aynı fileId bilgisi alındı; tamamlanma 13:41:53 olarak bildirildi. Bağımsız Drive sorgusu DEV klasöründe bir XLSX dosyası bulunduğunu doğruladı. Dosya oluşturma zamanı değişmedi (10 Aralık 00:04:46.287); son güncelleme 13:41:52.139 (yerel saat), boyut 5400 bayt, MD5 özeti önceki sürümden farklı.

**İçerik doğrulaması:** Excel okunabilir içerik çıktısı TEST-001=75, TEST-002=90, TEST-003=65 puanlarını; TEST-003 için 13 doğru, 4 yanlış, 3 boş değerlerini içeriyor. Aritmetik ortalama (75+90+65)/3=76,6667. Dört kabul kriterinin tamamı sağlandı: aynı dosya kimliği, tek dosya, güncellenmiş 65 puan ve 76,67 ortalama.

**Sınırlılık:** Yürütme günlüğünde başlangıç 13:41:51, ilk bilgi 13:41:50 olduğundan güvenilir süre ölçümü yapılamadı. Deney yalnızca üç sentetik kayıt ve tek raporla, sıralı isteklerde yürütüldü. Eşzamanlılık, hata toleransı ve farklı sınav oturumları henüz doğrulanmadı. Üretim sistemi değiştirilmedi.

**Sonraki adım:** Advanced Drive v3 etkinleştirilmesinden sonra DEV manifestini yerel ortama çekmek ve dağıtım bağımlılığını depoda sürümlemek; ardından rapor prototipinin hata ve eşzamanlılık testlerini tasarlamak.

## LOG-040 — 2026-12-10
**Konu:** Deney 003 — Tekrar yürütme ve sentetik veri düzeltmesi.

**Gerçekleşen:** testDevReport 13:35:39–13:35:43 arasında tamamlandı. UPDATED, matchingFiles=1, rows=3 ve önceki dosya kimliği doğrulandı. Drive metadata kontrolünde dosya boyutu 5400 bayt, son değiştirme zamanı 13:35:41.798 (yerel saat) ve klasörde tek dosya bulunduğu görüldü. Excel içeriğinde TEST-003 puanı hâlâ 60 idi; kaynak Sonuclar!E4:H4 aralığı da [13,4,3,60] döndürdü.

**Düzeltme:** Bağımsız DEV veri deposunda Sonuclar!H4 hücresinin mevcut sayısal değeri ve TEST-003 satırı kontrol edildi. Sheets API ile yalnızca H4 değeri 60'tan 65'e değiştirildi. Tekrar okumada [13,4,3,65] doğrulandı. Rapor dosyasına doğrudan müdahale edilmedi. Görsel biçim kontrolü yapılmadı; hücre değeri dışında biçimlendirme değişikliği talep edilmedi.

**Durum:** Dosya tekilliği tekrar doğrulandı. Düzeltilmiş puanın Excel'e yansıması için testDevReport yeniden çalıştırılmalı. Kaynak ortalaması 76,67; rapor ortalaması son okumada 75. Üretim sistemi değiştirilmedi.

## LOG-039 — 2026-12-10
**Konu:** Deney 003 — Değişen verinin Excel raporuna yansıması.

**Gerçekleşen:** testDevReport 00:08:47–00:08:51 arasında tamamlandı. UPDATED, matchingFiles=1 ve rows=3 çıktıları alındı. Önceki dosya kimliği korundu. Drive klasöründe tek dosya bulundu; XLSX boyutu 5401 bayttan 5400 bayta, MD5 özeti de önceki sürüme göre farklı bir değere değişti. Son değiştirme zamanı 00:08:49.418 (yerel saat).

**İçerik doğrulaması:** TEST-003 kaydının doğru/yanlış/boş değerleri 12/5/3 yerine 13/4/3 olarak Excel'e yansıdı. Puan 60 olarak kaldı; kaynak Sonuclar!E4:H4 aralığı da [13,4,3,60] döndürdü. Rapor kaynak verisini doğru aktardı ancak test verisindeki puan alanı 65 olarak güncellenmemişti. Ortalama 75 olarak kaldı.

**Sonuç:** Aynı dosyaya değişen içeriğin yazılması ve dosya tekilliği doğrulandı. Planlanan puan ve ortalama kabul kriterleri henüz sağlanmadı (2/4 kriter). Puanlama doğrulaması bu raporlama prototipinin sorumluluğunda değildir; ayrı puanlama modülünde ele alınacaktır.

**Sonraki adım:** Sentetik H4 hücresini 65 olarak düzeltmek, testDevReport fonksiyonunu tekrar çalıştırmak ve dosya kimliği, tekillik, puan ve ortalamayı doğrulamak. Üretim sistemi değiştirilmedi.

## LOG-038 — 2026-12-10
**Konu:** Deney 002 — DEV Excel raporu güncelleme ve tekillik kontrolü.

**Gerçekleşen:** `testDevReport` yürütmesi 00:05:07–00:05:11 arasında başarıyla tamamlandı. Çıktı: environment=DEV, action=UPDATED, matchingFiles=1, rows=3. Drive metadata kontrolünde aynı dosya kimliğiyle DEV-TEST-001.xlsx dosyasının doğru DEV klasöründe bulunduğu, XLSX MIME türünde ve 5401 bayt boyutunda olduğu doğrulandı. Oluşturma zamanı 00:04:46.287, son değiştirme zamanı 00:05:09.985 (yerel saat). Klasör sorgusunda tek dosya bulundu. Dosyanın okunabilir içerik çıktısında sekiz veri alanı ve üç sentetik kayıt (75, 90, 60 puan) doğrulandı.

**Sınırlılık:** İlk CREATED yürütme günlüğü paylaşılmadı; ilk oluşturma zamanı metadata ile doğrulandı. Aynı veriyle tekrar güncelleme gözlendi; değişen veriyle içerik yenilenmesi, eşzamanlı talepler ve kesinti sonrası uzlaştırma henüz test edilmedi. Bu deney genel amaçlı V2 rapor servisi veya üretim testi değildir.

**Sonraki adım:** Sentetik TEST-003 kaydını tutarlı olarak değiştirip aynı raporun güncellenmesi ve içerik değişikliğinin doğrulanması. Üretim sistemi değiştirilmedi.

## LOG-037 — 2026-12-10
**Konu:** Raporlama prototipinin DEV ortamına aktarılması.

**Gerçekleşen:** Geliştiricinin terminal çıktısına göre `clasp.cmd push` işlemi 00:01:02'de tamamlandı. appsscript.json, Config.js, DevChecks.js ve ReportService.js dosyaları aktarıldı.

**Sonraki işlem:** DEV Apps Script projesinde Advanced Drive Service v3 (Drive) etkinleştirilecek ve `testDevReport` iki kez çalıştırılacak. İlk çalıştırmada CREATED, ikinci çalıştırmada UPDATED, her iki çalıştırmada matchingFiles=1 ve aynı fileId beklenmektedir. Üç sentetik kayıt korunmalıdır.

**Durum:** Kaynak aktarımı terminal çıktısıyla doğrulandı. Drive servisinin etkinleştirilmesi, yetkilendirme, Excel içeriği ve dosya tekilliği henüz doğrulanmadı. Servis etkinleştirildikten sonra manifestin yerel kopyası senkronize edilecek. Üretim sistemi değiştirilmedi.

## LOG-036 — 2026-12-09
**Konu:** DEV raporlama prototipi ve dosya tekilliği algoritması.

**Gerçekleşen:** REPORT_FOLDER_ID ayarının kaydedildiği bildirildi. `src/v2/ReportService.js` dosyası develop dalına eklendi (`21c8b061b2db06c8ea2bdf06663c981bcad706de`). Uzak dosya erişimi doğrulandı. Prototip yalnızca DEV ortamını, tek Sonuclar sekmesini ve üç belirli sentetik kayıt kimliğini kabul eder. Script lock altında belirlenen rapor adı ve kayıtlı dosya kimliği kontrol edilir. İlk talepte XLSX oluşturulur; tekrar talepte Drive API v3 files.update kullanılarak aynı dosyanın içeriği güncellenir. Çift dosya veya kayıtlı kimlik uyuşmazlığında işlem durdurulur. Global çağrı, geçici e-tablo ve bekleme çağrısı eklenmedi.

**Teknik referans:** Google Drive API files.update ve Apps Script Advanced Drive Service resmi belgeleri. https://developers.google.com/workspace/drive/api/reference/rest/v3/files/update ; https://developers.google.com/apps-script/advanced/drive

**Test planı:** DEV hedefi doğrulandıktan sonra kaynak aktarımı, Advanced Drive v3 servisinin etkinleştirilmesi, testDevReport fonksiyonunun iki kez çalıştırılması; CREATED/UPDATED çıktılarının aynı fileId ve matchingFiles=1 değerleriyle karşılaştırılması. XLSX içeriği ve güncelleme etkisi ayrıca doğrulanacak.

**Durum:** Prototip kaynak dosyası depoda. Çalıştırma, servis izinleri ve gerçek Excel üretimi henüz doğrulanmadı. Sabit sentetik veri kümesine özgü deneysel kod, genel amaçlı rapor servisi değildir. Üretim sistemi değiştirilmedi.

## LOG-035 — 2026-12-09
**Konu:** DEV rapor klasörünün oluşturulması.

**Gerçekleşen:** Google Drive üzerinde Online Exam System V2 - DEV Reports adlı ayrı bir klasör oluşturuldu; klasör türü ve adı metadata üzerinden doğrulandı. Klasör kimliği depoya kaydedilmedi.

**Karar:** REPORT_FOLDER_ID özelliği DEV Script Properties üzerinden tanımlanacak. İlk rapor deneyinde sadece sentetik veriler ve bu klasör kullanılacak. Aynı raporun tekrar istenmesi durumunda mevcut dosya kimliği korunması hedefleniyor.

**Durum:** Klasör oluşturuldu; özellik ayarı, rapor modülü ve Excel oluşturma/güncelleme testleri henüz doğrulanmadı. Üretim verileri değiştirilmedi.

## LOG-034 — 2026-12-09
**Konu:** DEV Apps Script ile Google Sheets bağlantısının doğrulanması.

**Gerçekleşen:** Geliştirici Apps Script editöründe `testDevConnection` fonksiyonunu çalıştırdı. Yürütme 23:55:14'te başladı; 23:55:15'te `{"environment":"DEV","sheet":"Sonuclar","columns":8,"rows":3}` çıktısı alındı ve 23:55:16'da işlem tamamlandı.

**Doğrulama:** Ortam, e-tablo başlığı, sekme şeması ve üç sentetik sonuç kaydına erişim doğrulandı. Bu test salt okunur bağlantı kontrolüdür; rapor oluşturma, performans veya yetkilendirme testi değildir.

**Sonraki işlem:** Raporlama işlemlerini bağımsız bir DEV Drive klasörüne sınırlandırmak; kontrollü rapor oluşturma ve aynı dosyanın güncellenmesi için entegrasyon testi hazırlamak. Üretim sistemi değiştirilmedi.

## LOG-033 — 2026-12-09
**Konu:** İlk V2 kaynak dosyalarının DEV ortamına aktarılması.

**Gerçekleşen:** Yerel .clasp.json dosyasındaki Script ID ile bağımsız DEV proje kimliğinin eşleştiği `True` çıktısıyla doğrulandı. `clasp.cmd push` işlemi saat 23:53:31'de başarıyla tamamlandı. Aktarılan dosyalar: appsscript.json, Config.js ve DevChecks.js.

**Sonraki işlem:** DEV Apps Script editöründe `testDevConnection` fonksiyonunu çalıştırmak. Beklenen sonuç: DEV ortamı, Sonuclar sekmesi, 8 sütun ve 3 sentetik kayıt. İlk çalıştırmada gerekli Google servis izinleri verilecek.

**Durum:** Hedef kimlik kontrolü ve kaynak aktarımı doğrulandı. Veri bağlantısı testi henüz çalıştırılmadı. Üretim sistemi değiştirilmedi. Bu işlem web uygulaması dağıtımı değildir.

## LOG-032 — 2026-12-09
**Konu:** DEV kaynak dosyalarının aktarım öncesi kontrolü.

**Gerçekleşen:** `clasp.cmd status` çıktısında DevChecks.js, Config.js ve appsscript.json dosyalarının aktarılacak dosyalar arasında bulunduğu, .clasp.json dosyasının aktarım dışında kaldığı görüldü.

**Güvenlik kontrolü:** Push öncesinde yerel .clasp.json içindeki Script ID'nin bağımsız DEV projesinin kimliğiyle eşleşmesi kontrol edilecek. Proje kimliği depoya yazılmadı.

**Durum:** Dosya listesi doğrulandı. Hedef kimlik kontrolü, push işlemi ve salt okunur bağlantı testi henüz doğrulanmadı. Üretim sistemi değiştirilmedi.

## LOG-031 — 2026-12-09
**Konu:** DEV yapılandırması ve salt okunur bağlantı testi.

**Gerçekleşen:** Geliştirici Script Properties ayarlarını kaydettiğini bildirdi. `src/v2/Config.js` ve `src/v2/DevChecks.js` dosyalarında küçük yapılandırma ve bağlantı testi örnekleri hazırlandı; develop dalında iki commit oluşturuldu ve dosyalar uzak depodan okunarak doğrulandı. Yapılandırma DEV dışındaki ortamı reddeder, e-tablo kimliğinin biçimini kontrol eder. Bağlantı kontrolü e-tablo adını ve Sonuclar sekmesinin sekiz sütun başlığını doğrular; yalnızca ortam, sekme adı ve satır/sütun sayısını kaydeder.

**Sınırlılık:** Ortam ve başlık denetimleri tek başına yetkilendirme veya üretim izolasyonu garantisi değildir. Script Properties değerleri doğrudan doğrulanmadı; kod DEV projesine henüz aktarılmadı ve çalıştırılmadı. Test örneği geliştirici tarafından incelenip yürütülecektir.

**Sonraki adım:** develop dalını yerelde güncellemek, iki dosyayı ayrı DEV klasörüne kopyalamak, .clasp.json içindeki hedef proje kimliğini kontrol ederek yalnızca DEV'e push etmek, Apps Script editöründen testDevConnection fonksiyonunu çalıştırmak. Üretim sistemi değiştirilmedi.

## LOG-030 — 2026-12-09
**Konu:** Sentetik test veri deposunun doğrulanması.

**Gerçekleşen:** Geliştirici ayrı DEV e-tablosunu oluşturdu. Google Drive bağlantısı üzerinden Sonuclar!A1:H4 aralığı okundu. Sekiz sütun başlığı ve üç sentetik sonuç satırı doğrulandı. Test puanları 75, 90 ve 60; ortalama 75.

**Karar:** DEV yapılandırması Apps Script Script Properties üzerinden APP_ENV=DEV ve SPREADSHEET_ID özellikleriyle tanımlanacak. E-tablo ve Script kimlikleri depoya eklenmeyecek. İlk bağlantı testi yalnızca okuma işlemi gerçekleştirecek.

**Durum:** Sentetik veri deposu doğrulandı. Script Properties ayarlarının kaydedilmesi ve Apps Script üzerinden bağlantı testi henüz doğrulanmadı. Üretim sistemi ve test e-tablosu içeriği bu işlemde değiştirilmedi.

## LOG-029 — 2026-12-09
**Konu:** Bağımsız DEV Apps Script ortamının oluşturulması.

**Gerçekleşen:** Windows PowerShell ortamında OnlineExamProject/DEV dizini oluşturuldu. `clasp.cmd create-script --title "Online Exam System V2 - DEV" --type standalone` komutu yeni bir bağımsız Apps Script projesi oluşturdu ve appsscript.json dosyasını klonladı. Başarılı oluşturma çıktısı geliştirici tarafından paylaşıldı.

**Karar:** İlk entegrasyon deneyi için ayrı bir Google Sheets dosyasında V1 raporlama şemasıyla uyumlu Sonuclar sekmesi ve üç sentetik sonuç satırı kullanılacak. Nihai 12 sekmeli V2 veri modeli henüz uygulanmayacak. DEV proje ve veri deposu kimlikleri Git dışında tutulacak.

**Durum:** DEV proje oluşturma işlemi terminal çıktısıyla doğrulandı; test e-tablosu, yapılandırma, rapor modülü ve gerçek entegrasyon testi henüz tamamlanmadı. Üretim sistemi değiştirilmedi.

## LOG-028 — 2026-12-09
**Konu:** Deney 001 yerel tekrarlanabilirlik doğrulaması.

**Yöntem:** Geliştirici Windows PowerShell ortamında `node --test tests/unit/report-side-effects.test.cjs` komutunu çalıştırdı.

**Sonuç:** 2 test başarılı, 0 başarısız. V1: 100 rapor, 100 geçici e-tablo ve 100 bekleme çağrısı; deneysel koşul: üç ölçütte de 0. V1 test süresi 44.8181 ms, deneysel koşul 38.7938 ms, toplam test süresi 184.1257 ms. Önceki deneyle sayaç sonuçları eşleşti.

**Sınırlılık:** Sayaçlar taklit servis çağrılarını ölçmektedir; gerçek Drive dosyası veya Apps Script gecikmesi ölçülmedi. Sonuçlar kalıcı V2 düzeltmesi veya AT-09 tekil rapor doğrulaması değildir.

**Sonraki adım:** Geliştiricinin ayrı DEV Apps Script projesi ve sentetik test e-tablosunu oluşturması. Üretim sistemi ve tarihsel V1 kaynağı değiştirilmedi.

## LOG-027 — 2026-12-09
**Konu:** Deney 001 — AT-02 raporlama yan etkisinin izole regresyon testi.

**Yöntem:** `v1.0.0-baseline` kaynaklarıyla yerel ZIP içindeki Kod.js ve rapor.js blob kimliklerinin eşleştiği doğrulandı. Node.js v22.16.0, node:test ve vm kullanılarak, sentetik sonuç satırı bulunan sahte Apps Script servisleriyle iki koşulda 100'er ayrı çalışma bağlamı oluşturuldu. İlk koşul V1 kodunu değiştirmeden, ikinci koşul yalnızca global `excelRaporunuDriveaKaydet();` satırını bellek içindeki kopyadan çıkararak çalıştırıldı.

**Ölçülen sonuçlar:** V1: 100 XLSX oluşturma, 100 geçici e-tablo oluşturma ve 100 bekleme çağrısı. Deneysel koşul: her üç ölçütte 0. Her iki senaryoda 100 durum sorgusu OPEN döndürdü. Otomatik test sonucu: 2 başarılı, 0 başarısız. Bunlar gerçek Drive dosya sayıları değil, sahte servis çağrısı sayaçlarıdır.

**Kanıt:** `tests/unit/report-side-effects.test.cjs`, develop commit `71cc7dd942980692c2592a9024dda0bcc532cf9f`. Test taslağı oluşturulup izole çalışma ortamında yürütüldü; geliştiricinin kendi bilgisayarında tekrar çalıştırması beklenmektedir.

**Karar:** V1 tarihsel kaynaklarına dokunulmayacak. Geliştirme testleri ve sonraki günlük kayıtları develop dalında tutulacak; main dalı bu deneyle değiştirilmedi. Deneysel tek satır değişikliği henüz V2 uygulama kodu değildir. AT-02 gerçek DEV ortamında ayrıca doğrulanmalıdır. AT-09 rapor tekilliği henüz test edilmedi.

**Sonraki adım:** Geliştiricinin testi yerel ortamda yeniden çalıştırması, ardından global çağrının kaldırıldığı ayrı V2 uygulama yolunun ve kontrollü rapor üretiminin tasarlanması. Üretim sistemi değiştirilmedi.

## LOG-026 — 2026-12-09
**Konu:** V2 mantıksal veri modeli ve teknoloji seçiminin korunması.

**Gerçekleşen:** PostgreSQL ve bağımsız Node.js backend alternatifi değerlendirildi. İlk iterasyonda mevcut Apps Script + Google Sheets mimarisinin korunması kararlaştırıldı. V1 kaynak kodundaki üç sekme ve ayrı sonuç/oturum yazma işlemleri yeniden incelendi. 12 mantıksal tablo, anahtar ilişkileri, tekillik kuralları ve durum geçişleri `docs/V2_DATA_MODEL.md` belgesinde tasarlandı.

**Karar:** Sınav tanımı, değişmez soru sürümü, uygulama, katılım yetkisi, oturum, cevap, sonuç, rapor ve iş kuyruğu ayrılacak. Sonuç oturum başına tek yetkili kayıt olacak. Sheets'in sağlamadığı ilişkisel kısıtlar uygulama katmanında kontrol edilecek. Veri tabanı göçü bu iterasyona alınmadı.

**Doğrulama:** Veri modeli taslağı depoya kaydedildi. Gerçek sekmeler, V2 kodu ve testler henüz oluşturulmadı. Kimlik sağlayıcı, süre dolumu politikası ve saklama süreleri açık kararlar olarak kayıtlıdır. Üretim sistemi değiştirilmedi.

**Sonraki adım:** Ayrı DEV ortamı hazırlamak ve AT-02 için raporlama yan etkisini ölçen regresyon testini kurmak.

## LOG-025 — 2026-12-09
**Konu:** V2 sistem mimarisi ve teknik karar kaydı.

**Gerçekleşen:** V1 kaynak dosyaları ve V2 gereksinim taslağı GitHub üzerinden yeniden incelendi. Global rapor çağrısı ve servis bağımlılıkları tespit edildi. mevcut yapı, modüler monolit ve bağımsız Node.js API seçenekleri karşılaştırıldı; `docs/ADR-001-modular-monolith.md` belgesi hazırlandı. Google'ın Apps Script uygulama önerileri, servis kotaları ve Drive dosya güncelleme belgeleri teknik referans olarak eklendi.

**Karar önerisi:** İlk iterasyonda Apps Script ve Sheets altyapısı korunarak API, yetkilendirme, sınav, oturum, cevap, puanlama, raporlama, bildirim ve veri erişim sorumlulukları ayrılacak. Sınav uygulaması başına tek XLSX dosyası hedeflenecek. DEV ortamı üretimden ayrı tutulacak.

**Doğrulama:** Mimari belge GitHub'a kaydedildi. Bu aşama tasarımdır; modüller, gerçek Drive entegrasyonu, performans ve güvenlik testleri henüz uygulanmadı. Kimlik sağlayıcı, saklama süresi ve diğer açık kararlar ayrıca ele alınacak.

**Sonraki adım:** Veri modeli tasarımı ve ayrı test ortamı kurulumu; ardından AT-02 regresyon testi ile raporlama yan etkisinin giderilmesi.

## LOG-024 — 2026-12-09
**Konu:** V2 gereksinim analizi ve kabul testlerinin taslağı.

**Gerçekleşen:** V1 denetim raporu ve depo açıklamaları yeniden incelendi. `docs/V2_REQUIREMENTS.md` belgesinde 13 işlevsel gereksinim ve 10 önerilen kabul testi tanımlandı; V1 bulguları ile yeni gereksinimler ilişkilendirildi.

**Karar:** Gereksinim taslağında raporlama yan etkisinin giderilmesi, yetkilendirme, süre ve sonuç bütünlüğü kritik öncelik olarak belirlendi. İlk geliştirme aşamasında mevcut Apps Script ve Sheets altyapısının korunması önerildi. Kimlik doğrulama ve rapor politikası dahil açık kararlar mimari aşamaya bırakıldı.

**Durum:** Gereksinim taslağı GitHub'a kaydedildi; kabul kriterleri henüz test edilmedi, yerel dal geçişi doğrulanmadı ve V2 kodlaması başlamadı. Üretim sistemi değiştirilmedi. Sonraki adım mimari tasarım ve ayrı test ortamının hazırlanması.

## LOG-023 — 2026-12-09
**Konu:** V1 sürüm etiketleme ve V2 geliştirme dalının oluşturulması.

**Gerçekleşen:** `7628402` commit'i için açıklamalı `v1.0.0-baseline` etiketi yerel ortamda oluşturuldu ve `git push origin v1.0.0-baseline` ile uzak depoya gönderildi. Etiket üzerinden V1 README dosyası okunarak erişim doğrulandı ve `main` dalından `develop` dalı oluşturuldu.

**Karar:** V1 tarihsel referans olarak korunacak; V2 değişiklikleri `develop` dalında geliştirilecek. Bu etiket çalıştırılabilir veya test edilmiş bir üretim sürümü anlamına gelmez.

**Sonraki işlem:** Yerel depoya uzak dalı almak, `develop` dalına geçmek ve güncel `main` kayıtlarını fast-forward ile eşitlemek. Ardından ayrı test ortamı ve V2 gereksinimleri üzerinde çalışılacak.

**Durum:** Uzak etiket ve geliştirme dalı oluşturuldu. Yerel dal geçişi ve V2 işlevsel testleri henüz doğrulanmadı. Üretim sistemi değiştirilmedi.

## LOG-022 — 2026-12-09
**Konu:** V1 temel kaynak sürümünün GitHub'a aktarılması.

**Gerçekleşen:** Projeye özgü Git yazar kimliği tanımlandı. İlk yerel kaynak commit'i `f797ff9` ile yedi dosya ve 4313 satır eklendi. `git pull --rebase origin main` işlemi çakışma olmadan tamamlandı; `git push origin main` ile yeni commit `7628402` uzak depoya gönderildi.

**Doğrulama:** GitHub üzerinden `7628402` referansındaki `legacy/v1/` dizininde Dashboard.html, Kod.js, Mail.js, README.md, Student.html, appsscript.json ve rapor.js dosyalarının her biri okundu ve blob kimlikleri doğrulandı. Bu kontrol dosyaların erişilebilirliğini gösterir; yerel hash eşleşmesi ve işlevsel test değildir.

**Karar:** V1 tarihsel temel sürümü ayrı etiketle sabitlenecek; yeni geliştirmeler ayrı `develop` dalında yürütülecek. Kaynak kopyası canlı sisteme dağıtılmayacak.

**Durum:** Kaynak aktarımı doğrulandı. Sürüm etiketi ve geliştirme dalı henüz oluşturulmadı. Üretim uygulaması değiştirilmedi.

## LOG-021 — 2026-12-09
**Konu:** İlk kaynak commit'i öncesinde Git yazar kimliği yapılandırması.

**Gerçekleşen:** `git status` çıktısında beklenen yedi V1 dosyasının stage edildiği doğrulandı. Commit girişimi, Git yazar e-posta adresini otomatik belirleyemediği için başarısız oldu.

**Çözüm planı:** `git config user.name` ve `git config user.email` ile yalnızca proje deposuna özgü yazar kimliğinin tanımlanması ve commit komutunun yeniden çalıştırılması. E-posta gizliliği için GitHub noreply adresi kullanılabilir.

**Durum:** Yedi dosyanın stage durumu doğrulandı. Kimlik yapılandırması, kaynak commit'i ve push henüz doğrulanmadı. Üretim sistemi değiştirilmedi.

## LOG-020 — 2026-12-09
**Konu:** Git komut giriş hatası.

**Bulgular:** Git, `statusgit` komutunun geçersiz olduğunu bildirdi. Muhtemel neden iki komutun birleşik girilmesidir.

**Çözüm:** `git status` komutunu tek başına çalıştırarak çalışma ağacını ve stage durumunu kontrol etmek.

**Durum:** Kontrol çıktısı bekleniyor; kaynak commit'i ve push henüz doğrulanmadı.

## LOG-019 — 2026-12-09
**Konu:** V1 kaynak paketinin yerel depoya çıkarılması ve stage işlemi.

**Gerçekleşen:** `Expand-Archive` ve `git add legacy/v1/` komutları çalıştırıldı. Yedi dosya için LF/CRLF satır sonu dönüşümü uyarısı görüldü; paylaşılan çıktıda işlem hatası bulunmadı.

**Teknik değerlendirme:** Uyarılar Git'in Windows çalışma kopyasındaki satır sonu dönüşümüyle ilgilidir. Stage içeriğinin kesin kontrolü için `git diff --cached --name-only` önerildi.

**Durum:** Stage işlemi başlatıldı; tam `git status` çıktısı henüz paylaşılmadı. Kaynak commit'i ve push işlemi doğrulanmadı. Üretim sistemi değiştirilmedi.

## LOG-018 — 2026-12-09
**Konu:** Yerel GitHub depo bağlantısının doğrulanması.

**Gerçekleşen:** Paylaşılan `git status` çıktısı yerel `main` dalının `origin/main` ile eşleştiğini ve çalışma ağacının temiz olduğunu gösterdi. Yerel klonlama ve depo erişimi doğrulandı.

**Sonraki işlem:** Güncel uzak depo değişikliklerini `git pull --ff-only` ile almak, hassas bilgilerden arındırılmış V1 ZIP paketini çalışma klasörüne çıkarmak, yalnızca `legacy/v1/` dizinini stage etmek ve `git status` ile kontrol etmek.

**Durum:** Yerel Git bağlantısı başarılı. Kaynak dosyalarının stage edilmesi, commit ve push henüz doğrulanmadı. Orijinal V1 yedeği ve üretim sistemi değiştirilmedi.

## LOG-017 — 2026-12-09
**Konu:** Git çalıştırma doğrulaması ve yerel depo bağlantısı hazırlığı.

**Gerçekleşen:** PowerShell sürüm çıktısı `git version 2.56.1.windows.2` olarak bildirildi. Git çalıştırma kontrolü başarılı.

**Sonraki işlem:** OnlineExamProject dizini altında özel GitHub deposunun ayrı bir çalışma klasörüne klonlanması ve `git status` ile kontrol edilmesi.

**Durum:** Git kurulumu doğrulandı. Yerel klonlama henüz doğrulanmadı. Orijinal V1 yedeği ve üretim sistemi değiştirilmedi.

## LOG-016 — 2026-12-09
**Konu:** Git kurulumu ve PATH tanılama.

**Gerçekleşen:** Winget, yükleyici özetinin doğrulandığını ve Git kurulumunun başarıyla tamamlandığını bildirdi. Mevcut PowerShell oturumunda `git --version` komutu CommandNotFoundException hatası vermeye devam etti.

**Olası neden:** Terminal oturumunun güncellenen PATH değişkenini henüz almamış olması.

**Çözüm planı:** Sistem ve kullanıcı PATH değişkenlerini mevcut terminalde yeniden yüklemek, sürüm kontrolünü tekrarlamak ve gerekirse varsayılan kurulum konumundaki git.exe dosyasını doğrudan çalıştırmak.

**Durum:** Yükleyici başarılı; Git çalıştırma doğrulaması bekleniyor. Üretim sisteminde ve V1 kaynak kodunda değişiklik yapılmadı.

## LOG-015 — 2026-12-09
**Konu:** Yerel Git altyapısının kontrolü.

**Bulgular:** PowerShell üzerinde `git --version` komutu CommandNotFoundException hatası verdi. Git kurulumu veya PATH yapılandırması henüz doğrulanamadı.

**Çözüm planı:** `winget install --id Git.Git -e` komutuyla Git kurulumu, yeni PowerShell oturumunda sürüm kontrolü.

**Doğrulama ölçütü:** `git --version` komutunun geçerli sürüm numarası döndürmesi.

**Durum:** Kurulum ve doğrulama bekleniyor. V1 kaynak aktarımı yapılmadı; üretim sistemi değişmedi.

**Dokümantasyon standardı:** Bundan sonraki geliştirme günlüğü kayıtlarında nesnel teknik anlatım, commit mesajlarında Conventional Commits biçimi kullanılacak. Akademik raporun anlatımı ve kullanılan araçlara ilişkin açıklamalar ders kılavuzuna uygun olacak.

## LOG-014 — 2026-12-09
**Konu:** Hassas bilgilerden arındırılmış V1 temel sürümümü hazırlama.

**Gerçekleşen:** Orijinal ZIP yedeği korunarak ayrı bir tarihsel kaynak kopyası hazırlandı. Üretim e-tablo kimliği ve yönetici anahtarı yer tutucularla değiştirildi; gerçek 20 sınav sorusu yerine 20 sentetik soru kullanıldı ve .clasp.json dosyası pakete alınmadı. Diğer beş kaynak dosyası bayt düzeyinde korundu. `legacy/v1/` altında altı kaynak dosyası ve açıklayıcı README içeren ZIP hazırlandı.

**Doğrulama:** Uzak çalışma ortamında Node.js v22.16.0 ile üç JS dosyası ve iki HTML içindeki JS blokları üzerinde sözdizimi kontrolleri başarılı oldu. Manifest JSON olarak ayrıştırıldı, paket CRC kontrolünü geçti. Bilinen üretim kimliği ve eski anahtarın bulunmadığı kontrol edildi. Bu testler işlevsel güvenlik veya canlı sürüm eşleşmesi kanıtı değildir.

**Karar:** Bu kopyayı yalnızca tarihsel karşılaştırma için saklayacağım; bilinen V1 kusurları korunmuştur. Canlı sisteme dağıtmayacağım. V2 ayrı geliştirme ortamında oluşturulacak.

**Durum:** Güvenli ZIP hazırlandı; kaynak dosyalarının GitHub'a aktarılması ve GitHub kopyasının doğrulanması henüz tamamlanmadı. Üretim sistemi değiştirilmedi. Sonraki adım yerel Git kurulumunu kontrol etmek ve kaynak paketini tek bir temel sürüm commit'iyle kaydetmek.

## LOG-013 — 2026-12-09
**Konu:** GitHub depomun görünürlüğünü özel erişime geçirme.

**Gerçekleşen:** Proje deposu GitHub ayarlarından Private olarak değiştirildi. GitHub üzerinden görünürlük durumunun `private` olduğu ve yazma yetkisinin sürdüğü doğrulandı.

**Karar:** Kaynak kodlarımı sürüm kontrolüne almadan önce üretim kimliklerini, erişim anahtarlarını, gerçek sınav sorularını ve kişisel öğrenci verilerini ayıracağım. Depomun özel olması bu bilgileri saklama gereksinimini ortadan kaldırmıyor.

**Sonraki adım:** Orijinal V1 yedeğimi değiştirmeden, hassas bilgilerden arındırılmış bir temel sürüm hazırlamak ve doğrulamak.

**Durum:** Depo gizliliği doğrulandı. Kaynak aktarımı ve üretim uygulamasındaki güvenlik düzeltmeleri henüz yapılmadı.

## LOG-012 — 2026-12-09
**Konu:** Geliştirme günlüğümün anlatım dilini düzenleme.

**Gerçekleşen:** Günlük için birinci tekil kişi anlatımı değerlendirildi ve önceki kayıtların dili düzenlendi; yerel ve uzak ortamda gerçekleştirilen işlemler arasındaki ayrım korundu.

**Karar:** Günlükte doğrulanmamış testler ve bekleyen işler açıkça belirtilecek. Bu düzenleme uygulama kodunu değiştirmedi.

## LOG-011 — 2026-12-09
**Konu:** V1 kaynak arşivinin bütünlük ve statik kod denetimi.

**Gerçekleşen:** Kaynak kodları ZIP olarak hazırlanıp inceleme için paylaşıldı. Önceki inceleme kaydına göre uzak çalışma ortamında yedi dosya ve toplam 62090 bayt, CRC kontrolü, SHA-256 özetleri ve Node.js 22.16.0 üzerinde beş başarılı JavaScript sözdizimi kontrolü raporlandı. Raporlama, erişim kontrolü, süre yönetimi, veri bütünlüğü, performans ve hata toleransı değerlendirildi. Açık depoya uygun özet `docs/V1_REVIEW.md` dosyasına kaydedildi.

**Karar:** Üretim kodu ve verileri açık depoya aktarılmayacak. Önce üretim erişimi güvenli hale getirilecek, ardından ayrı geliştirme ortamında sentetik verilerle temel sürüm hazırlanacak.

**Sınırlılık:** Canlı dağıtım sürümüyle eşleşme, yerel SHA-256 listem ve işlevsel testler henüz doğrulanmadı. Üretim uygulaması değiştirilmedi. Statik inceleme sonuçlarının geliştiricinin yerel ortamında yeniden doğrulanması gerekiyor.

## LOG-010 — 2026-12-09
**Konu:** V1 kaynak kodunun yerel ortamda yedeklenmesi.

**Gerçekleşen:** Clasp ile kaynak dosyalarımı ayrı V1_Backup klasörüne indirdim ve PowerShell üzerinden dosya listesini kontrol ettim. 22:48 yerel saatli yedi dosya listelendi: Kod.js (24696 bayt), Student.html (23881 bayt), Dashboard.html (9049 bayt), rapor.js (3059 bayt), Mail.js (922 bayt), appsscript.json (207 bayt), .clasp.json (276 bayt). Toplam 62090 bayt (yaklaşık 60,6 KiB).

**Karar:** V1 yedeği değiştirilmeden korunacak. Kaynak dosyalarının SHA-256 özetleri alınacak; inceleme için ayrı ZIP hazırlanacak. Açık depoya üretim kimlikleri, şifreler, gerçek sınav soruları ve öğrenci verileri aktarılmayacak.

**Doğrulama:** Yerel dosya listesi kontrol için paylaşıldı. Dosya içerikleri, hash çıktıları ve yayımlanmış sürümle birebir eşleşme henüz doğrulanmadı.

**Sonraki adım:** Kaynak dosyalarının güvenlik denetimi ve anonimleştirilmiş V1 temel sürümünün hazırlanması. Üretim uygulamasında değişiklik yapılmadı.

## LOG-009 — 2026-12-09
**Konu:** V1 kaynak projesinin belirlenmesi.

**Gerçekleşen:** `clasp.cmd list-scripts` komutuyla üç projemi listeledim. Bunların arasından Bilişim Online Sınav projemi belirledim. Google hesabı ve proje listeleme erişimi doğrulandı.

**Sonraki işlem:** Ayrı V1_Backup klasöründe `clasp.cmd clone-script` ile kaynak dosyalarını indirmek ve `Get-ChildItem -Force` ile dosya listesini doğrulamak.

**Güvenlik:** Üretim proje kimliği ve erişim bilgileri açık GitHub deposuna yazılmadı. Kaynak kodu aktarımı henüz doğrulanmadı. Üretim uygulaması değiştirilmedi.

## LOG-008 — 2026-12-09
**Konu:** Clasp OAuth yetkilendirmesinin doğrulanması.

**Gerçekleşen:** `clasp.cmd show-authorized-user` komutuyla Google hesabıma başarılı giriş yaptığımı doğruladım. Önceki `No credentials found.` hatası giderildi.

**Sonraki işlem:** Ayrı yerel V1 yedek klasörü oluşturmak, `clasp.cmd list-scripts` ile kaynak projeyi belirlemek ve doğru Script ID üzerinden kaynak dosyalarını indirmek.

**Güvenlik:** E-posta adresi, OAuth yapılandırması ve erişim bilgileri günlüğe eklenmedi. Üretim uygulamasında değişiklik yapılmadı. Kaynak kodunun indirilmesi henüz doğrulanmadı.

## LOG-007 — 2026-12-09
**Konu:** Clasp OAuth yetkilendirme hatası.

**Gerçekleşen:** `No credentials found.` hatasıyla karşılaştım. Google hesabı bağlantısı ve kaynak kodu yedeklemesi henüz doğrulanmadı.

**Çözüm planı:** `clasp.cmd login` ile yetkilendirme işlemini yeniden tamamlamak ve `clasp.cmd show-authorized-user` ile doğrulamak.

**Durum:** Yetkilendirme kontrolü bekleniyor. Üretim uygulaması değiştirilmedi. Hassas kimlik bilgileri depoya kaydedilmedi.

## LOG-006 — 2026-12-09
**Konu:** Clasp kurulumu ve Google hesabı yetkilendirme hazırlığı.

**Gerçekleşen:** Clasp sürümünü `3.4.1` olarak doğruladım. Node.js, npm ve Clasp çalıştırma kontrolleri başarılı.

**Sonraki işlem:** `clasp.cmd login` ile ilgili Google hesabının yetkilendirilmesi. Kimlik bilgileri, OAuth anahtarları ve üretim verileri GitHub'a aktarılmayacak.

**Durum:** Clasp kurulumu doğrulandı; Google hesabı yetkilendirmesi ve V1 kaynak kodu yedeklemesi bekleniyor. Üretim uygulaması değiştirilmedi.

## LOG-005 — 2026-12-09
**Konu:** npm doğrulaması ve Clasp kurulum hazırlığı.

**Gerçekleşen:** npm sürümünü `11.21.3` olarak doğruladım. Node.js ve npm çalıştırma kontrollerim başarılı oldu.

**Sonraki işlem:** `npm.cmd install -g @google/clasp` ile Clasp kurulumu ve `clasp.cmd --version` ile sürüm doğrulaması.

**Durum:** Node.js ve npm hazır. Clasp kurulumu henüz doğrulanmadı. Üretim sınav sistemi değiştirilmedi.

## LOG-004 — 2026-12-09
**Konu:** Node.js çalıştırma doğrulaması.

**Gerçekleşen:** `node -v` komutuyla `v26.14.0` çıktısını aldım ve Node.js'in çalıştığını doğruladım.

**Sonraki kontrol:** `npm.cmd -v` ile paket yöneticisinin çalıştığını doğrulamak. Ardından clasp kurulumu yapılacak.

**Durum:** Node.js kontrolü başarılı; npm ve clasp henüz doğrulanmadı. Üretim uygulaması değiştirilmedi.

## LOG-003 — 2026-12-09
**Konu:** Node.js kurulumu ve PATH tanılama.

**Gerçekleşen:** Winget kurulum çıktısında yükleyici özeti doğrulandı ve kurulumun başarılı olduğu bildirildi. Mevcut PowerShell oturumunda `node -v` komutu hâlâ CommandNotFoundException hatası verdi.

**Tanı:** Terminalin güncel PATH bilgisini almamış olması olasıdır; kesin neden henüz doğrulanmadı.

**Önerilen işlem:** Yeni PowerShell oturumu açmak, node ve npm.cmd sürümlerini kontrol etmek; gerekirse node.exe dosyasının varlığını kontrol etmek ve mevcut oturumun PATH bilgisini sistem ve kullanıcı değişkenlerinden yenilemek.

**Durum:** Kurulum aracı başarı bildirdi; çalıştırma doğrulaması bekleniyor. Üretim sınav sistemine müdahale edilmedi.

## LOG-002 — 2026-12-09
**Konu:** Yerel geliştirme ortamının ön koşul kontrolü.

**Gerçekleşen:** Windows PowerShell üzerinde `node -v` komutunu çalıştırdım. Komut `CommandNotFoundException` hatası verdi. Node.js çalıştırılabilir dosyası mevcut terminalin PATH ortamında bulunamadı.

**Karar:** Apps Script kaynaklarının yerel kopyasını almadan önce Node.js LTS kurulumu veya mevcut kurulumun PATH düzeltmesi yapılacak. Kurulum için `winget install --id OpenJS.NodeJS.LTS -e` önerildi.

**Doğrulama ölçütü:** Yeni PowerShell oturumunda `node -v` ve `npm -v` komutlarının sürüm numarası döndürmesi.

**Durum:** Doğrulama bekleniyor. Üretim uygulamasında değişiklik yapılmadı.

## LOG-001 — 2026-12-09
**Konu:** Mevcut V1 sisteminin incelenmesi ve sürüm kontrolünün başlatılması.

**Geriye dönük bağlam:** İlk sürümü üniversitede verdiğim bilişim dersinde uyguladım ve sınav sonuçlarını elektronik ortamda kaydettim. Geliştirmeye başladığım kesin tarih bu depo tarafından doğrulanmamaktadır.

**Bugün gerçekleştirilen işlemler:**
- Mevcut sunucu kaynak kodu ve Apps Script proje dosyalarının ekran görüntüsü incelendi.
- Öğrenci arayüzü, öğretmen paneli, ana sunucu kodu, posta ve raporlama modüllerimi belirledim.
- Tekrarlanan rapor üretimi ve veri bütünlüğü için iyileştirme gereksinimleri belirlendi.
- V2 için modüler mimari, güvenli oturum yönetimi ve sonuç kaydından ayrılmış raporlama yaklaşımı tasarlandı.
- GitHub deposu oluşturuldu; README dosyası hazırlandı ve commit edildi.

**Karar:** Üretimdeki V1 sürümü değiştirilmeden önce güvenli bir yerel yedek alınacak. Açık depoya yalnızca anonimleştirilmiş kaynaklar ve güvenli belgeler aktarılacak.

**Doğrulama:** Depo erişimi ve README commit işlemi doğrulandı. Uygulama koduna bu aşamada müdahale edilmedi; yeni özellik veya otomatik test henüz çalıştırılmadı.

**Sonraki adım:** Kaynak dosyalarının güvenli yerel yedeğini almak, yapılandırma bilgilerini ayırmak ve V1 temel sürümünü hazırlamak.

**Doğrulama notu:** İnceleme ve tasarım çıktılarının geliştirici tarafından gözden geçirilmesi ve doğrulanması gerekiyor.
