# SyscureCorp - Çalışma Planı

**Son güncelleme:** 08.12.2026

## Projenin amacı

Amaç, şirket modeli ve kapsam: [Proje Kapsamı](<00 - Proje Kapsamı.md>).

Bu plan, tanımlı şirketin 3B ofisinde Öğren ve Uygula rehberini ve biriken BT simülasyonunu aşamalandırır. Önceki kurulum ve portföy çalışmaları tarihsel kayıt olarak korunur.

## Şimdiki hedef

Seçilen tarayıcı tabanlı yapıya göre kapsam, analiz ve çalışma planını tutarlı hale getirmek. Teknoloji kararının tek kaynağı [Proje Kapsamı - Seçilen uygulama yapısı](<00 - Proje Kapsamı.md#seçilen-uygulama-yapısı>), geçiş gerekçesi ve kabul ölçütleri [Uçtan Uca Ürün Analizi](<03 - Uçtan Uca Ürün Analizi.md>) belgesidir. Bu alt görev belge güncellemesidir; uygulama kodu ve dağıtım değiştirilmedi.

Sonraki uygulama işi ortak şirket/modül/kayıt sözleşmesini kurmak ve mevcut ağ stüdyosunu buna taşımaktır. Mevcut 3B ofiste Rehber içindeki Öğren ve Uygula akışı korunur; aşağıdaki Modül 1B önceki teknik yol haritasının kaydıdır.

3B ofis menüsü ve çalışma paneli sadeleştirildi. Güncel düzen ve doğrulama [BT Katmanları ekran ve davranış kaydı](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md#bt-katmanları-paneli-için-ekran-ve-davranış-önerisi>) bölümünde izlenir.

BT tasarımı ve etkileşimli rehber çalışmalarında rol seçimi için [Ajan ve Skill Rehberi](<Ajan ve Skill Rehberi/README.md>) kullanılır.

Önceki teknik sırada, görünüm ve ayar düzenlemesinden sonra Aşama 4 Tur 1 - Modül 1B ([DEP-013 - Ağ ve İletişim Altyapısı](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>), [P041 Merve Kılıç](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/P041 - Merve Kılıç.md>)) kapsamında IPv4, Subnetting ve VLAN kararlarıyla `01 - Ağ ve İletişim Tasarımı.md` belgesinin oluşturulması yer alıyordu. Bu BT kararları kullanıcıya aittir; seçilen uygulama teknolojisi bu kararları belirlemez.

Tur 1 rehberinin altıncı dersinde IP, SVI ve DHCP anlatımı ve görev sırası geliştirildi. Diğer [etkileşimli rehber incelemesi](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md#etkileşimli-rehberin-incelemesi>) bulguları açık konudur.

## Durum

- **Seçilen yapı:** Kullanıcının belge güncelleme isteğiyle [hedef teknoloji ve kayıt yaklaşımı](<00 - Proje Kapsamı.md#seçilen-uygulama-yapısı>) seçilen yapı olarak kaydedildi. Mevcut uygulama hâlâ JavaScript ve localStorage kullanıyor; framework geçişi, yeni kayıt sistemi ve yayın uygulanmadı.

- **Kullanıcı açıklamaları:** Mevcut şirket/ofis, bütün çalışanları kapsayan ortak simülasyon, sade Rehber ve kaldığın yer hedefi korundu. Önceki Laravel/MySQL değerlendirmeleri bu sürümün planından çıkarıldı; bütçe sıfırdır.

- **Ürün analizi:** Önceki keşif, UX, mimari ve ağ incelemeleri ile masaüstü Chrome gözlemleri [raporda](<03 - Uçtan Uca Ürün Analizi.md>) korunuyor. Rapor seçilen yapıya göre güncellendi; önceki tarayıcı gözlemleri yeni yapının uygulandığı veya doğrulandığı anlamına gelmez.

- **BT Katmanları incelemesi:** UX ve ağ alt ajanlarıyla inceleme tamamlandı. Ekran taslağı ve aç/kapat, tekrar açma, çoklu katman ve kamera davranışı [BT Katmanları ekran ve davranış önerisi](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md#bt-katmanları-paneli-için-ekran-ve-davranış-önerisi>) bölümünde kayıtlıdır. Kullanıcı taslağı uygun buldu; panel uygulandı ve tarayıcı kontrolleri tamamlandı. Sonraki menü sadeleştirmesinde katman girişi Tasarım ve belgeler altına taşındı.

- **Ajan ve skill entegrasyonu:** Uzmanlık paketi [Ajan ve Skill Rehberi](<Ajan ve Skill Rehberi/README.md>) üzerinden mevcut çalışma düzenine bağlandı.

- **Hazır:** Şirket profili, organizasyon şeması, birim kataloğu, birim belgeleri ve personel dosyaları (kullanıcı incelemesiyle onaylandı).
- **Tamamlanan:** Aşama 2 isimli kat planı ve Aşama 3 - Çıktı 1 sade 3B sanal ofis haritası ile yerleşik belge okuyucu ([Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>)) kullanıcı tarafından onaylandı. Aşama 4 kapsamında #7 BT hizmet kapsamı ve öncelik sırası ([00 - BT Hizmet Kapsamı ve Öncelik Sırası](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>)), 3B görüntüleyicide 5 renkli BT hizmet katmanı tasarım önizlemesi, 3B Ağ Mühendisliği Stüdyosunun görünüm ve ayar düzenlemesi ve Tur 1 - Modül 1A öğrenme rehberi ([01 - Ağ Departmanı ve Temel Kavramlar](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/Öğrenme Rehberleri/01 - Ağ Departmanı ve Temel Kavramlar.md>)) tamamlandı.
- **Rehber incelemesi:** Sekiz adım değerlendirildi; altıncı dersin öğretim ve görev sırası geliştirildi. Kalan bulgular [etkileşimli rehber incelemesi](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md#etkileşimli-rehberin-incelemesi>) bölümündedir.
- **Görünüm düzeni:** Üst menü, sahne köşeleri ve alt panel denetimleri kullanıcı görsellerine göre yeniden yerleştirildi. Bakış 45° ve üstten 90° seçeneklerine sınırlandı; ok tuşları WASD hareketine bağlandı. Güncel düzen [BT Hizmet Kapsamı ve Öncelik Sırası](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>) belgesindedir.
- **Önceki sıra:** Aşama 4 Tur 1 kapsamında Network 101 (Fiziksel kablolama, Patch Panel ve Switch temelleri - IP, Subnetting ve VLAN), 3B stüdyo ve harici lab deney kılavuzları planlanmıştı. Güncel ürün çalışması #15 kapsamında aynı ofiste Öğren ve Uygula simülasyonudur; harici lab kılavuzları ve kurulum sonrası portföy çıktısı ancak ayrı çalışma olarak ele alınacaktır.

## Sabit kararlar

- 08.12.2026 tarihinde kullanıcı [seçilen tarayıcı tabanlı yapı](<00 - Proje Kapsamı.md#seçilen-uygulama-yapısı>) doğrultusunda üç belgenin güncellenmesini istedi. Teknoloji seçimi kayıtlıdır; uygulama geçişi ve yayın ayrı işlerdir.

- 08.12.2026 tarihli ayrıntılı açıklamayla kullanıcı mevcut Öğren ve Uygula rehberi ve 3B şirket simülasyonunu esas aldı. Amaç, bütçe, korunan şirket/ofis ve teknoloji tercihinin durumu [Proje Kapsamı](<00 - Proje Kapsamı.md>) belgesindedir; [analizdeki](<03 - Uçtan Uca Ürün Analizi.md>) görev içi araç ve modül sınırları uygulama önerisidir.

- Bina tek katlıdır ve ayrı bir sistem odası içerir. Yerleşim kararı [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>) belgesinde izlenir.
- Oda düzeni, mahremiyet için ayrılan odalar ve altı BT uzmanının bitişik sistem odasıyla yerleşimi 06.12.2026 tarihinde kullanıcı tarafından onaylandı. Çizim ölçeksizdir.
- Aşama 3 çıktı biçimi ve aracı 06.12.2026 tarihinde kullanıcı tarafından etkileşimli WebGL (Three.js tabanlı yerel görüntüleyici, JSON sahne verisi ve Chrome PNG görselleri) olarak seçildi.
- Aşama 3 - Çıktı 1 ayrıntı düzeyi 06.12.2026 tarihinde şematik oda hacimleri, mahremiyet ayrımı, 44 isimli masa, ortak/servis mobilyaları ve sistem odasında yalnız şematik kabin yer tutucuları olarak onaylandı; BT cihaz ve ağ katmanı Aşama 4-6 sonrasında Çıktı 2'ye eklenecektir.
- Aşama 3 - Çıktı 1 görsel doğrulama kapısı 06.12.2026 tarihinde kullanıcı tarafından onaylandı.
- Aşama 4 tasarım belgeleri `70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/` altında tutulur; alt klasörler `Öğrenme Rehberleri/` ve `Deney Kılavuzları/` olarak ayrılır. `Öğrenme Rehberleri/` belgeleri temel anlatım, açıklayıcı SVG görselleri ve ileri düzey başvuru için "Derin teknik ek" bölümünü birlikte içerir.
- Aşama 4 için önceki yöntem alttan üste 6 departman sırasıyla "Öğren - Tasarla - Dene" ve harici deney kılavuzlarıydı. 08.12.2026 açıklamasıyla mevcut ürünün yöntemi aynı 3B ofiste "Öğren - Uygula" olarak netleşti; harici deney kılavuzları güncel prototip gereksinimi değildir.
- BT hizmet kapsamı ve öncelik sırası (#7) 06.12.2026 tarihinde 5 katmanlı yapı olarak onaylandı ([00 - BT Hizmet Kapsamı ve Öncelik Sırası](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>)); Aşama 5 ilk deneme (pilot) adayı Katman 1 çekirdeğidir ([DEP-013 - Ağ ve İletişim Altyapısı](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) temel ağ, VLAN, DNS ve DHCP).
- 07.12.2026 tarihinde etkileşimli **3B Ağ Mühendisliği Stüdyosu** ([3B Sanal Ofis Görüntüleyici](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>), `network-engine.js`, `build-studio.js`) rehberli kullanıcı arayüzüyle geri getirildi. Aktif adım kartı öne çıkarıldı, gruplu mühendislik uyarıları varsayılan olarak daraltıldı ve 3 slotlu masa yerleşimi, VoIP zincirleme (Voice VLAN 50), kablosuz DECT (45m / 7W PoE), 1U kabin hizalama ve sanal Cisco IOS-XE CLI korundu.
- 07.12.2026 tarihinde kullanıcı, `f12d884` sürümünde dondurulan [3B Sanal Ofis ve Ağ Mühendisliği Stüdyosu](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) için görünüm ve ayar kontrollerinde arayüz geliştirmesi istedi. Simülasyon kapsamı aynı kayıt noktasına dayanır. Güncel kullanım düzeni [BT Hizmet Kapsamı ve Öncelik Sırası](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>) belgesindedir.
- 07.12.2026 tarihinde Görünüm panelindeki yinelenen kamera işlemleri sadeleştirildi. "Genel Perspektif" ve "Üstten Görünüm" adlandırılmış kamera açılarında tutuldu; alt sırada yalnız döndürme ve yakınlaştırma kontrolleri bırakıldı.

- BT direktör ve uzman rollerini kullanıcı yürütür; BT kararları kullanıcı tarafından tamamlanır.
- BT dışındaki şirket işleri tanımlı şirket modelinde ilgili roller tarafından temsil edilir; gerçek operasyon yürütülmez.
- Dış dünya ve ticket sınırları: [Proje Kapsamı](<00 - Proje Kapsamı.md>).
- Kurumsal belgelerde mesleki dil kullanılır.
- Belgelerde ayırıcı olarak yalnız tire (-) kullanılır.
- Her personelin kendi tanım dosyası vardır; görev tanımının tek kaynağı bu dosyadır.
- Kod kullanılıyorsa yanında adı da yazılır; yalnız kod kullanılmaz.
- 3B aşaması ofis yerleşiminden sonra gelir; tek aşamada iki çıktı üretir.

## Çalışma yöntemi

1. Bir oturumda tek alt görev ele alınır.
2. Önce yetkili belge düzenlenir; ardından durum ve açık konu kaydedilir.
3. Ertelenen konu sohbette bırakılmaz; aşağıdaki açık konulara yazılır.
4. Personel görev tanımı değişecekse önce profil dosyası güncellenir; birim kartı yalnız indeksi taşır.

## Aktif devir notu

- **Tarih / Ajan:** 08.12.2026 - Codex.
- **Alt görev:** Görselde belirtilen üç belgeyi seçilen tarayıcı tabanlı teknoloji ve kayıt yapısına göre güncellemek.
- **Son doğrulanan sonuç:** [Kapsam](<00 - Proje Kapsamı.md>), [analiz](<03 - Uçtan Uca Ürün Analizi.md>) ve bu planda eski teknoloji seçenekleri ile güncel seçim ayrıldı. Yerel devam, JSON yedekleme, eski kayıt taşıma ve statik yayın kabul ölçütleri kaydedildi; uygulama kodu değiştirilmedi.
- **Belge doğrulaması:** Üç belgedeki 62 yerel bağlantı ve bölüm hedefi, eski seçim ifadelerinin tutarlılığı ve `git diff --check` kontrolü geçti.
- **Bekleyen kontrol:** Yeni arayüz, IndexedDB kaydı, içe aktarma, eski kayıt taşıma ve Cloudflare yayını uygulanmadığı için çalışma zamanı doğrulaması yapılmadı.
- **İlk devam adımı:** Uygulama görevi başladığında ortak şirket/modül/kayıt sözleşmesini ve eski localStorage kayıtlarını koruyan geçişi tasarlamak.

### Önceki devir notları

- **Hedef netleştirmesi:** 08.12.2026 - Codex. Keşif, UX, mimari ve ağ ajanları görev içi araç/modül önerilerini inceledi; harici lab ile ilgili iki eski ifade tarihsel statüye alındı. O teslimde 58 göreli bağlantı, diff biçimi ve altı JavaScript dosyasının sözdizimi kontrolü geçti; bu sonuç yeni framework veya kayıt sistemi için test kanıtı değildir.

- **İlk ürün analizi:** 08.12.2026 - Codex. Dört uzman kaynak incelemesi ve ana ajanın masaüstü Chrome gözlemi tamamlandı; ilk dersin 0/5 görevle sonraki derse geçebildiği gözlendi ve başlangıçtaki Öğren görünümüne dönüldü. İlk belge tesliminde bağımsız doğrulama sonrası 56 yerel bağlantı, JavaScript sözdizimi ve diff biçim kontrolü geçti. Son kullanıcı açıklamalarıyla öneriler güncellendi; önceki kontrol yeni ekran davranışı için kanıt değildir.

- **Üst çubuk ve çalışma paneli:** 08.12.2026 - Codex. Chrome’da kayıtlı sahneyle doğrudan Etiketler düğmesi, kapalı başlayan ölçümler, dört çalışma sekmesi ve tasarım önizlemesini açıp önceki sekmeye dönme denendi. Ayrıntılar [BT Katmanları ekran ve davranış kaydı](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md#bt-katmanları-paneli-için-ekran-ve-davranış-önerisi>) bölümündedir. Bu düzenlemenin dar ekran tarayıcı kontrolü hâlâ yapılmadı; ürün analizi bu kontrolün yerine geçmez.

- **Ajan ve skill entegrasyonu:** 08.12.2026 - Codex. Ajan tanımları, skill başlıkları ve göreli bağlantılar statik olarak doğrulandı. İlk çalışma zamanı kontrolü yeni bir Codex sohbetinde bir uzman rol ve bir SyscureCorp skill’i üzerinden yapılacak. Ağ rehberindeki uygulama işi aşağıdaki nottan devam eder.

- **Tarih / Ajan:** 08.12.2026 - Codex.
- **Alt görev:** Ağ rehberinde rack yerleştirme ve uplink ayarına erişimi iyileştirmek.
- **Son doğrulanan sonuç:** Tarayıcıda Firewall ve ISP WAN cihazları görev kartından U1 ve U2 konumlarına yerleştirildi. Eksik uplink için 4. derse yönlendirme doğrulandı. Ağ motorunda boş ve örnek ağ ile Access modundaki ve kaldırılmış uplink sınandı.
- **Bekleyen kontrol:** Dolu rack üzerinde uçtan uca kullanım ve anlaşılabilirlik denemesi.
- **İlk devam adımı:** #12 kapsamında 6. ve 8. derslerde gözlemlenebilir görev sonuçlarını iyileştirmek. Modül 1B kararları #8 kapsamında izlenir.

## Aşamalar

| # | Aşama | Hedef | Durum |
| --- | --- | --- | --- |
| 1 | Kurumsal temel | Şirket, birimler, kadro ve personel tanımları | Tamamlandı |
| 2 | Ofis ve fiziksel yerleşim | Oda, masa ve teknik hacim taslağı | Tamamlandı; kullanıcı onayladı |
| 3 | 3B sanal ofis ve portföy | Yerleşimin görsel doğrulaması; kurulum sonrası portföy | Çıktı 1 kullanıcı tarafından onaylandı; Çıktı 2 kurulum sonrası |
| 4 | BT kuruluş tasarımı | BT ihtiyaçları, roller ve teknik tasarım | Devam ediyor - Önceki çıktılar korunuyor. #15 kapsamında uygulama yapısı seçildi ve belgeler güncellendi; modüler motor, yeni kayıt sistemi ve görev içi araç düzeni henüz uygulanmadı. Modül 1B önceki teknik sıradır. |
| 5 | Tek hizmetle deneme | Seçilen hizmetin uçtan uca denenmesi | Bekliyor |
| 6 | Aşamalı kurulum | Hizmetlerin sırayla kurulması, testi ve açılışı | Bekliyor |
| 7 | Bakım ve iyileştirme | İzleme ve bakım | Bekliyor |

### 3B aşamasının çıktıları

1. **Yerleşim 3B taslağı:** Ofis yerleşimi görsel olarak onaylanır; BT tasarımına geçmeden karar kapısı olur.
2. **Portföy güncellemesi:** Kurulum sonrası cihaz ve altyapı bilgileri aynı modele işlenir.

3B biçimi ve ayrıntı düzeyi 06.12.2026 tarihinde kullanıcı tarafından onaylanmıştır; uygulama bağlantıları [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>) belgesindedir.

Proje geliştirme ve diğer iş birimlerinin derin operasyonları ilk proje veya ilgili ihtiyaç doğduğunda ayrı iş olarak açılır. Ofis yerleşimi ve BT kuruluşunu bekletmez.

## Açık konular

Aşama 1 sonunda kapatılanlar: personel dosyası adlandırma, görev tanımının yeri, yönetici dosyalarının konumu, kod + ad kuralı, 3B aşamasının sırası, 3B görünüm tanımı, kapsam metninin tek kaynağa taşınması, tüm dosya içi çapraz referansların bağlantıya dönüştürülmesi ve Aşama 1 (personel tanımları, birim amaçları, organizasyon doğrulaması) kullanıcı onayı.

Aşama 2 sonunda kapatılanlar: oda tipleri ve komşulukları, mahremiyet için ayrılan odalar, masa yerleşimi ve BT çalışma alanı ile ayrı sistem odasının kullanıcı onayı. Bina ölçüleri verilmedi; 3B taslakta şematik ölçüler kullanılacak.

Aşama 3 (Çıktı 1) kapsamında kapatılanlar: 3B ayrıntı düzeyi kararı (#5 - şematik Çıktı 1 kapsamı; cihaz ve altyapı katmanı Aşama 4-6 sonrasında Çıktı 2'ye işlenecektir), 3B aracı/biçimi seçimi (#6 - etkileşimli Three.js WebGL görüntüleyici, JSON sahne verisi ve PNG görseller) ve Aşama 3 - Çıktı 1 kullanıcı görsel onayı (06.12.2026).

07.12.2026 tarihli görünüm ve ayar düzenlemesi tamamlandı. Sıradaki açık teknik karar, #8 kapsamında ofisin IPv4 alt ağları ve VLAN bölümlemesidir.

Aşama 4 kapsamında kapatılanlar: BT hizmet kapsamı ve öncelik sırası (#7 - 5 katmanlı hizmet kapsamı, 3B tasarım önizlemesi katmanları, departman sırası ve Aşama 5 ilk deneme adayı 06.12.2026 tarihinde onaylandı).

| # | Konu | Açık nokta | Sonraki adım |
| --- | --- | --- | --- |
| 8 | BT teknik ilkeler | Ağ, kimlik, sunucu ve yedekleme için mimari/ürün kararları departman turlarıyla ilerleyecek. | Tur 1 olarak [DEP-013 - Ağ ve İletişim Altyapısı](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) ile temel ağ ilkeleri. |
| 9 | Gizlilik sınıfları | Personel, mali, müşteri ve teknik verinin görünürlüğü tanımlı değil. | Tur 3 kapsamında [DEP-014 - Bilgi Güvenliği ve Erişim](<../70 - Bilgi Teknolojileri Direktörlüğü/04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md>) ile ele alınacak. |
| 10 | Belge bakımı | Kod + ad, profil şablonu ve tek kaynak kuralı yeni; sonraki değişikliklerde tutarlılık korunmalı. | Her değişiklikte link, kod + ad ve kaynak tekrarı kontrolü. |
| 11 | Deney ortamı | Önceki harici lab araştırması mevcut tarayıcı prototipinin gereksinimi değildir; kişi başına gerçek sanal makine istenmiyor. | Ürün simülasyonunu ilerlet; harici lab ancak ayrı talep edilirse ele alınır. |
| 12 | Etkileşimli rehber | Altıncı dersin adres alma örneği geliştirildi. [İncelemedeki](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md#etkileşimli-rehberin-incelemesi>) ilk ekran yoğunluğu ve diğer derslerin başarı ölçütleri açık. | Rack yerleştirme ve uplink hedef seçimi geliştirildi. Kalan derslerde açıklamalar, teknik terimler ve başarı ölçütleri ele alınacak. |
| 13 | Ajan ve skill keşfi | Bu sohbette explorer, UX tasarımcısı ve ağ mühendisi alt ajanları çalıştırıldı; ilgili skill dosyaları okunarak kullanıldı. Otomatik keşfin bütün rollerde doğrulandığı varsayılmaz. | Sonraki görevlerde ilgili rol ve skill eşleşmesini izlemeyi sürdür. |
| 14 | BT Katmanları paneli | [BT Katmanları ekran ve davranış önerisi](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md#bt-katmanları-paneli-için-ekran-ve-davranış-önerisi>) onaylandı, uygulandı ve doğrulandı. | Menü sadeleştirmesiyle önizleme Tasarım ve belgeler altında. Masaüstü tarayıcı kontrolü tamamlandı. |
| 15 | Öğren ve Uygula uygulama geçişi | [Teknoloji ve yayın hedefi](<00 - Proje Kapsamı.md#seçilen-uygulama-yapısı>) seçildi. Ortak şirket/modül/kayıt sözleşmesi, eski kayıt taşıma, JSON içe aktarma ve uygulama geçişi açık. | [Analizdeki kabul ölçütleriyle](<03 - Uçtan Uca Ürün Analizi.md#geçişte-doğrulanacak-davranışlar>) mevcut ağ motorunu modüllere taşı; kayıt/devam ve statik yayın paketini doğrula. |
