# SyscureCorp - Uçtan Uca Ürün Analizi

**Tarih:** 08.12.2026. **Tür:** Ürün incelemesi ve seçilen uygulama yapısına geçiş değerlendirmesi. Teknoloji seçimi kaydedildi; kod geçişi ve dağıtım yapılmadı.

**Kullanıcı açıklamaları sonrası güncellendi:** “Ders”, mevcut Rehber bölümünün Öğren ve Uygula adımıdır. İlk analizdeki ayrı kurs platformu, serbest çalışma, hesap/raporlama zorunluluğu ve ofisi ikincil moda taşıma önerileri geri çekilmiştir. Ürün amacı ve sıfır bütçe sınırı [Proje Kapsamı](<00 - Proje Kapsamı.md>) belgesindedir.

Ürün amacının tek kaynağı [Proje Kapsamı](<00 - Proje Kapsamı.md>), çalışma durumu [Çalışma Planı](<00 - Çalışma Planı.md>) belgesidir. İnceleme başlangıcında çalışma ağacı temizdi; temel commit `fa5b96d` idi.

## Bağımsız genel değerlendirme

1. Mevcut ürün bir statik 3B ofis ve ağ stüdyosu prototipidir; kullanıcı hesabı, sunucu API’si ve merkezi veritabanı bulunmuyor. Açıklanan basit rehber ve simülasyon için bunlar zorunlu değildir.
2. Ürünün ana etkileşimi mevcut Öğren ve Uygula akışıdır. Şirketin BT altyapısını adım adım kuran rehber, aynı ofis simülasyonunu bütün BT alanlarında ilerletmelidir.
3. Şirket modeli, yerleşim verisi, belge okuyucu ve ağ simülasyonu değerlidir. Sıfırdan ürün kurgulamak, bunların tümünü yeniden yazmayı gerektirmez.
4. Ana uygulama kodu büyük dosyalarda toplanmıştır: görüntüleyici 3.277, ağ motoru 3.189, stüdyo 1.844 satırdır. Ders içeriğinin, ekran üretiminin ve simülasyon kurallarının daha açık sınırlarla ayrılması bakımı kolaylaştırır.
5. Ağ alanında sekiz adımlı uygulama bulunurken diğer BT alanlarında eşdeğer etkileşimli ders kapsamı görülmedi. Altı birimi tanıtmak ile altısında uygulamalı eğitim sunmak ayrı teslimler olarak planlanmalıdır.
6. Mevcut stüdyo localStorage kullanıyor; seçilen hedef, rehber ilerlemesi ve bütün şirket durumunu IndexedDB'de birlikte saklamaktır. JSON indir/yükle, eski kayıt aktarımı ve kayıt sürümü kontrolleri henüz uygulanmamıştır.
7. Depoda otomatik test paketi, paket yöneticisi bildirimi ve dağıtım hattı bulunamadı. Eğitim kurallarını sınayan testler ve bir dersin baştan sona tamamlanma kontrolü ürünleşme için önceliklidir.

## Şikâyetlerle karşılaştırma

8. “Çok karışık” şikâyeti, aynı ekranda şirket keşfi, 3B düzenleme, ağ yapılandırma ve ders takibinin birleşmesiyle örtüşüyor. Kullanıcıdan öğrenmek istediği kavramla birlikte geniş bir aracın kullanımını da öğrenmesi bekleniyor.
9. “Menü kafa karıştırıcı” şikâyetinde sorun düğme sayısından daha geniştir: Rehber, Ofis, Ayarlar ve Ağ testi farklı türde işleri eş düzeyde sunuyor. Ağ ayarları ile uygulama tercihlerini ayıran, dersin içinden gereken aracı açan gezinme öneriyorum.
10. “Rehber tuhaf” şikâyeti, ilk derste cihaz türleri ve beş yerleştirme göreviyle başlayıp kısa sürede trunk, SVI, DHCP, NAT ve CLI konularına geçilmesiyle örtüşüyor. Adımlar daha anlaşılır bölünmeli; fakat içerik ve uygulama sonunda bütün çalışanları kapsamalı, birkaç örnek cihazla tamamlandı sayılmamalıdır.
11. Tarayıcıda ilk dersin 0/5 görevi tamamlanmışken ikinci derse geçilebildi. Gezinti serbest olabilir; ancak görüntülenen ders, tamamlanan ders ve ilerlemeye sayılan başarı açıkça farklı gösterilmelidir.
12. Güncel altıncı ders en az bir geçerli IP, sıfır APIPA ve geçerli alt ağ kontrolleriyle önceki sürümden daha güçlüdür. Yedinci dersin kural ayarları ve sekizinci dersin tek başarılı paket testi ise hem izinli WAN erişimini hem engellenmesi gereken misafir erişimini birlikte kanıtlamıyor; olumlu ve olumsuz test sonuçları ayrı istenmelidir.

## Sıfırdan kursaydım

13. Girişte “Öğrenmeye başla” ve kayıt varsa “Kaldığım yerden devam et” bulunmalıdır. Devam işlemi rehber adımını, Öğren/Uygula fazını ve bütün ofisin birikmiş simülasyon durumunu birlikte yüklemelidir.
14. Ana çalışma paneli Rehber olmalıdır; bölüm ve ilerleme aynı panelden görülür. Ayrı Ofis sekmesi yerine üst çubukta Etiketler yanına kişi, birim ve oda araması taşınır; sonuç sahneyi odaklar, kısa ayrıntı kartı açar ve “Göreve dön” aynı rehber bağlamına döner.
15. Ayarlar ve Ağ testi ayrı ana sekmeler olmamalıdır; ilgili uygulama adımında “Yapılandır” ve “Sonucu dene” ile açılır. Kart kapatılınca veya başka öğe aranıp göreve dönülünce aynı görev ve kayıt korunur; genel görünüm/tercih ayarları küçük bir yardımcı menüde tutulabilir.
16. Her dersi “amaç - kısa açıklama - tek görev - sonucu gözle - nedenini açıkla” sırasıyla tasarlardım. Örneğin DHCP başarısı, yalnız anahtarı açmak yerine hedef bilgisayarın beklenen IP ve ağ geçidini aldığını göstermelidir.
17. Rehber ilk işlemde bir cihaz veya odaya odaklanabilir; aynı ofiste diğer çalışanların kurulumu devam eder. Bölümün son kontrolü tüm çalışanların gerekli cihaz ve hizmet erişimini kapsar; yeni bölüme geçmek şirket durumunu sıfırlamaz.
18. Mevcut şirket ve 3B ofis bütün akışın ortak sahnesi olarak korunur. IP hesabı veya hizmet ilişkisi için gereken küçük tablo ve çizimler rehber kartında açıklayıcı yardımcılar olabilir; ayrı ofis veya serbest çalışma modu gerekmez.
19. BT alanlarına uygun uygulamalar tasarlardım: sistemde servis kurma, güvenlikte izin sonucu, son kullanıcı hizmetlerinde arıza teşhisi, uygulamalarda veri akışı ve yedeklemede geri yükleme gözlemi. Bunlar eğitim senaryosu önerileridir; gerçek ticket veya üretim işlemi kapsamına geçiş değildir.
20. Ders metnini sürümlü içerik olarak tek yerde tutar, ekranı ve değerlendirmeyi bu içeriğe bağlardım. Kurumsal belgeleri kopyalamak yerine kaynaklarına bağlantı verirdim.

## Seçilen yapının gerekçesi ve yayın yaklaşımı

Teknoloji tablosunun tek kaynağı [Proje Kapsamı - Seçilen uygulama yapısı](<00 - Proje Kapsamı.md#seçilen-uygulama-yapısı>) bölümüdür. Aşağıdaki maddeler hedef yapının gerekçesidir; mevcut kodun bu yapıya taşındığı anlamına gelmez.

21. Arayüz bileşenleri, rehber içeriği ve BT kuralları birbirinden ayrılacaktır. Mevcut 3B ofis ve şirket senaryosu korunurken büyük JavaScript dosyaları uzmanlık alanlarına göre modüllere taşınacaktır.
22. Bu sürümde kullanıcı hesabı, backend API veya merkezi veritabanı kurulmayacaktır. Her ziyaretçinin uygulama işlemleri ve ilerlemesi kendi tarayıcısında kalır; sunucu tarafında senkronizasyon veya ortak kullanıcı durumu hedeflenmez.
23. Kayıt katmanı sahne çiziminden ve BT kurallarından bağımsız olacaktır. Rehber adımı/fazı ile bütün şirket durumunun aynı sürümlü kayda yazılması, bölümler arasında önceki kurulumun korunmasını sağlar.
24. Statik yayın paketi giriş sayfasını, derlenmiş uygulamayı, 3B varlıkları, sahne verisini ve gerekli rehber/belge içeriklerini kapsamalıdır. [Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) yayın hedefidir; hesap ücretsiz planı, dosya sınırları ve gerçek yayın henüz doğrulanmamıştır.
25. JSON indir/yükle, tarayıcı kaydı için yedekleme ve elle cihaz değiştirme yoludur. Veri kaybına karşı içe aktarma doğrulaması, eski localStorage kaydının korunarak taşınması ve sürüm uyumluluğu geçişin kabul ölçütleridir.
26. Önceki Laravel, MySQL ve statik Next.js seçenekleri bu sürüm için seçilmemiştir; PHP hosting veya başka bir sunucu hizmetine geçiş planı yoktur. Yeni bir ihtiyaç doğarsa kapsam ve sıfır bütçe koşuluyla ayrıca değerlendirilir.

## Uygulama sırası ve kabul ölçütü

27. Önce ortak modül/kayıt sözleşmesi ve rehberin görev içi ayar/test akışı belirlenir; mevcut ağ modülü buna taşınır. Ardından diğer BT modülleri aynı şirket durumunu kullanır; tüm alanların öğretimi ve 44 kişilik bütünleşik sonuç ürün hedefinde kalır.
28. Son kabul, her çalışan için beklenen cihaz/bağlantı/hizmet erişimini, izin ve ret kontrollerini ve ilgili veri geri yükleme sonucunu göstermelidir. Güncel değerlendirme kaynak incelemesidir; yeni arayüz, modüler motor veya dağıtım uygulanmadı.

### Geçişte doğrulanacak davranışlar

- Sayfa yeniden açılınca rehber adımı, Öğren/Uygula fazı ve tüm modüllerin şirket durumu aynı kayıttan devam etmelidir; mevcut 44 kişilik şirket verisi korunmalıdır.
- Ayrı tarayıcı profilleri birbirinin ilerlemesini görmemeli; JSON dışa/içe aktarma aynı simülasyonu geri getirmelidir. Bozuk veya desteklenmeyen dosya var olan kaydı bozmamalıdır.
- Eski localStorage kaydı aktarılırken başarılı IndexedDB kaydı doğrulanmadan eski veri silinmemelidir; kayıt hataları kullanıcıya görünür olmalıdır.
- Statik üretim çıktısı backend API olmadan açılmalı; sahne, rehber ve gerekli belgeler yayın paketi içinden yüklenmelidir. Bu kontroller uygulama geçişinde yapılacaktır; bu belge güncellemesinde yapılmadı.

## Modüler yapı ve uzman sorumluluğu önerisi

- Ortak çekirdek şirketin kişi/oda/cihaz kimliklerini, sürümlü simülasyon kaydını ve modüller arası komut/sonuç sözleşmesini taşır; tek sahne bütün modüllerin sonucunu görüntüler. Ajanlar uygulamanın çalışması için çağrılan ücretli servisler değil, geliştirme sırasında ilgili modülü inceleyen ve uygulayan uzmanlardır.
- Ağ modülü fiziksel bağlantı, VLAN, IP ve yönlendirmeyi; Sistem modülü sunucu ve servisleri; Kimlik modülü kullanıcı/grup ve oturum ilişkisini; Güvenlik modülü izin/ret politikasını yönetir. Kimlik üyeliği ile güvenlik kararının sınırı ortak sözleşmede belirlenir; aynı kural iki ayrı motora kopyalanmaz.
- Kurumsal uygulamalar, veri/yedekleme ve son kullanıcı teşhis modülleri kendi durum ve kurallarını taşır; ağ modülünün içine eklenmez. Rehber ise bu modüllerin eylemlerini ve gözlenebilir sonuçlarını ortak adım biçimiyle çağırır.
- Ağ mühendisi, sistem mühendisi, kimlik/erişim mühendisi, güvenlik mühendisi, kurumsal uygulamalar uzmanı, veri/yedekleme uzmanı ve son kullanıcı hizmetleri uzmanı kendi alanını sahiplenir; frontend uzmanı sahne ve rehber kabuğunu yönetir. Ortak sözleşme değişiklikleri ana ajanla sıraya konur, teslimler bağımsız doğrulanır; BT tasarım kararını kullanıcı verir.

## Kanıt ve doğrulama sınırları

- Kaynaklar: [uygulama girişi](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>), [görüntüleyici](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/viewer.js>), [stüdyo ve ders metadatası](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/build-studio.js>), [ağ motoru](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/network-engine.js>), [belge okuyucu](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/belge.html>) ve [ağ öğrenme rehberi](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/Öğrenme Rehberleri/01 - Ağ Departmanı ve Temel Kavramlar.md>).
- Ana ajan kapsam, kod ve tarayıcı gözlemlerini birleştirdi; keşif, UX tasarımı, yazılım mimarisi ve ağ mühendisliği rolleri bağımsız kaynak incelemesi yaptı. Bağımsız teslimat kontrolü çalışma planındaki devir notunda izlenir.
- Web stüdyosu: mevcut masaüstü Chrome sekmesinde ilk dersin Öğren/Uygula görünümü ve sıfır görevle sonraki derse geçiş gözlendi; başlangıç dersine ve Öğren görünümüne geri dönüldü. Cihaz yerleştirme veya sahneyi sıfırlama yapılmadı.
- Tarayıcı simülasyonu: motorun kuralları kaynak üzerinden incelendi; bütün derslerin uçtan uca başarısı, mobil görünüm, performans ve güvenlik bu çalışmada test edilmedi. Kod satır sayısı bir performans ölçümü değildir.
- Kontrollü BT labı: çalıştırılmadı; gerçek ağ, servis veya üretim sonucu iddiası yoktur.
- Hosting: 08.12.2026 tarihinde resmi sayfalar araştırıldı; plan uyumluluğu ve ödeme ekranındaki toplamlar doğrulanmadığından kesin fiyat veya “en ucuz sağlayıcı” sonucu verilmedi.
