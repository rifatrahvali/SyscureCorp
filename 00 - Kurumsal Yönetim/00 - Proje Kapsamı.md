# Proje Kapsamı

**Son güncelleme:** 08.12.2026

Bu belge proje amacı, şirket modeli ve kapsam dışı sınırların tek kaynağıdır.

## Amaç

Mevcut 3B ofis içinde, Rehber bölümündeki “Öğren - Uygula” akışıyla BT birimlerinin görevlerini ve kavramlarını adım adım öğreten bir web uygulaması geliştirmek. Her bölüm aynı şirket simülasyonunu ilerletir; nihai hedef 44 kişinin tamamının ilgili ağ, sunucu ve diğer BT hizmetleriyle çalışabildiği bütünleşik senaryodur.

44 kişilik kadrosu, 24 birimi ve rolleri tanımlı şirket senaryosu ile mevcut 3B ofis modeli korunur. Küçük öğrenme adımları bu hedefi küçültmez ve bağımsız örnek şirketlere dönüşmez; uygulanan değişiklikler aynı ofiste birikir.

Kullanıcı 08.12.2026 tarihli açıklamasında “ders” ile mevcut rehber adımlarını kastettiğini belirtti. Ayrı kurs platformu, serbest çalışma menüsü, öğrenci raporlama sistemi veya kişi başına gerçek sanal makine gereksinimi yoktur; uygulamalar kavramın mantığını gösteren tarayıcı simülasyonlarıdır.

**Bütçe:** Kullanıcının bütçesi sıfırdır. Bu sürüm ücretsiz statik yayın ve kullanıcının tarayıcısında kayıt yaklaşımını kullanır; ücretli plan, otomatik kullanım aşımı ücreti, backend API veya sunucu veritabanı gerektiren hizmetler eklenmez.

## Seçilen uygulama yapısı

08.12.2026 tarihinde kullanıcı aşağıdaki yapıya göre belgelerin güncellenmesini istedi. Bu tablo seçilen hedef teknolojilerin tek kaynağıdır; uygulamaya geçiş ve dağıtım henüz yapılmamıştır.

| Parça | Seçim |
| --- | --- |
| Rehber ve uygulama arayüzü | React + TypeScript |
| Geliştirme ve statik yayın çıktısı | Vite |
| Mevcut 3B ofis | Three.js |
| Ağ, sunucu ve diğer BT davranışları | Ortak şirket durumunu kullanan ayrı TypeScript modülleri |
| Rehber ilerlemesi ve şirket durumu | Tarayıcıda IndexedDB |
| Yedekleme ve elle başka cihaza taşıma | JSON indir/yükle |
| Yayın hedefi | Cloudflare Pages ücretsiz planı |
| Backend ve merkezi veritabanı | Bu sürümde kullanılmayacak |

Laravel, MySQL ve Next.js önceki değerlendirme seçenekleridir; bu sürümün bağımlılıkları değildir. Seçilen yapının gerekçesi ve geçiş ölçütleri [Uçtan Uca Ürün Analizi](<03 - Uçtan Uca Ürün Analizi.md>) belgesindedir.

## Tarayıcıda kayıt ve devam

- Her ziyaretçinin şirket simülasyonu kendi tarayıcısında tutulur; ortak başlangıç şirketi ve rehber içeriği statik uygulama dosyalarıyla gelir. Ziyaretçilerin ilerlemeleri birbirini değiştirmez.
- “Kaldığım yerden devam et”, rehber bölümünü/adımını, Öğren/Uygula fazını, cihazları, bağlantıları, sunucuları ve modül ayarlarını birlikte geri yükler. Bütün BT modülleri aynı 44 kişilik şirket durumunu ilerletir.
- Yerel kayıt otomatik cihazlar veya tarayıcılar arasında eşitlenmez; tarayıcı/site verileri silinirse ya da depolama temizlenirse kaybolabilir. JSON indir/yükle bu nedenle yedekleme ve elle taşıma işlevi sağlar; kayıtlar yayın adresine bağlıdır.
- Kayıt biçimi sürümlenir; eski localStorage kayıtlarının IndexedDB'ye taşınması mevcut veriyi korumalıdır. İçe aktarılan dosyanın biçimi ve sürümü doğrulanır; bozuk veya uyumsuz dosya mevcut kaydı sessizce değiştirmez.

## Şirket modeli

Bu çalışmada 44 kişilik kadro, 24 birim ve tüm roller tanımlı bir şirket modeli oluşturur. BT dışındaki birimler bu modelin rol tanımlarıdır; bu roller gerçek operasyon yürütmez. Web uygulaması geliştirme ve tarayıcıdaki eğitim simülasyonu mevcut ürünün çalışma ortamlarıdır; harici kontrollü BT labı bu prototipin gereksinimi değildir ve ancak ayrı bir çalışma olarak ele alınır. Simülasyon sonucu gerçek kurulum kanıtı sayılmaz.

Kadro ve birim listesi [Organizasyon Şeması](<01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>) ve [Birim Kataloğu](<01 - Şirket ve Organizasyon/02 - Birim Kataloğu.md>) belgelerindedir.

## Kapsam dışı

- Dış dünyada satın alma, ödeme, fatura, sipariş, mesaj gönderme, gerçek hesap/erişim veya üretim sistemi değişikliği yapılmaz; internet yalnızca araştırma için okunur.
- BT destek talebi ve ticket akışı bu aşamada kapsam dışıdır.
- BT dışı roller modelin parçası olduğu için gerçek sözleşme, vergi, SGK, KVKK veya İSG yükümlülüğü doğmaz.

## 3B hedefi

44 kişilik ortamın mevcut perspektifli 3B sanal ofis modeli, Öğren ve Uygula akışının ortak çalışma alanıdır. Ekran ve modüler yapı önerileri [Uçtan Uca Ürün Analizi](<03 - Uçtan Uca Ürün Analizi.md>), aşama sırası ve çıktılar [Çalışma Planı](<00 - Çalışma Planı.md>) belgesindedir.

## Belge sorumlulukları

| Bilgi | Tek kaynak |
| --- | --- |
| Proje amacı, şirket modeli, kapsam dışı | Bu belge |
| Şirket faaliyeti ve gelir modeli | [Şirket Profili](<01 - Şirket ve Organizasyon/00 - Şirket Profili.md>) |
| Kişi, unvan, birim, yönetici ilişkisi | [Organizasyon Şeması](<01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>) |
| Birim kodu, adı, üst birim, yönetici, kişi sayısı | [Birim Kataloğu](<01 - Şirket ve Organizasyon/02 - Birim Kataloğu.md>) |
| Birim amacı ve sınırları | Birim kartı |
| Kişi görev tanımı ve sınırları | Personel profili |
| Bina, oda ve masa yerleşimi, teknik hacimler | [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>) |
| BT hizmet kapsamı, öncelik sırası ve tasarım akışı | [00 - BT Hizmet Kapsamı ve Öncelik Sırası](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>) |
| BT öğrenme rehberleri ve deney kılavuzları | [00 - BT Hizmet Kapsamı ve Öncelik Sırası](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>) (`70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/` alt klasörleri) |
| Ajan ve skill seçimi, uzman rolleri ve doğrulama yöntemi | [Ajan ve Skill Rehberi](<Ajan ve Skill Rehberi/README.md>) |
| Aşamalar ve açık konular | [Çalışma Planı](<00 - Çalışma Planı.md>) |
| Giriş ve gezinme | [README](<../README.md>) |
| Ürün incelemesi, yeniden kurulum seçenekleri ve önerilerin kanıtları | [Uçtan Uca Ürün Analizi](<03 - Uçtan Uca Ürün Analizi.md>) |
