# 00 - BT Hizmet Kapsamı ve Öncelik Sırası

**Son güncelleme:** 08.12.2026
**Üst birim:** [DIR-007 - Bilgi Teknolojileri Direktörlüğü](<../DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>)

Bu belge, Aşama 4 kapsamındaki BT hizmet kapsamını (#7), 5 katmanlı öncelik sırasını, departman bazlı öğrenme ve tasarım sırasını, klasör yapısını ve Aşama 5 ilk deneme adayını tanımlayan tek kaynaktır.

## 5 katmanlı BT hizmet kapsamı ve öncelik sırası

Hizmetler bağımlılık sırasına göre alttan üste 5 katmanda ele alınır. Her katmanın etkileşimli 3B tasarım önizlemesi [3B Sanal Ofis Görüntüleyici](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) içinde ayrı renkli ve koridor güzergahlı katmanlar halinde yer alır; bu önizleme şematik tasarım amacı taşır ve henüz kurulu değildir.

| Öncelik | Katman | 3B önizleme katmanı ve hedef kabin | Sorumlu birimler | Kapsam özeti |
| --- | --- | --- | --- | --- |
| 1 | Ağ ve Bağlantı Altyapısı | Mavi (`it-network`) - Kabin 1 (Şematik) | [DEP-013 - Ağ ve İletişim Altyapısı](<../03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) | Kablolu omurga anahtarlama, bölümlendirme (VLAN), DHCP/DNS ve ortak alan kablosuz erişim noktaları (sistem odası, WC, depo ve temizlik odası hariç tüm çalışma, toplantı ve karşılama alanları) |
| 2 | Kimlik, Dizin ve Sunucu | Mor (`it-identity`) - Kabin 2 (Şematik) | [DEP-012 - Sistem ve Sunucu Yönetimi](<../02 - Sistem ve Sunucu Yönetimi/DEP-012 - Sistem ve Sunucu Yönetimi.md>), [DEP-014 - Bilgi Güvenliği ve Erişim](<../04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md>) | Merkezi kullanıcı dizini, kimlik doğrulama, rol bazlı erişim ve temel sunucu hizmetleri (44 çalışan ve 24 birimin yer aldığı tüm çalışma odaları) |
| 3 | Son Kullanıcı, Dosya ve İletişim | Zümrüt Yeşili (`it-workplace`) - Kabin 2 (Şematik) | [DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri](<../01 - Help Desk ve Son Kullanıcı Hizmetleri/DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri.md>), [DEP-012 - Sistem ve Sunucu Yönetimi](<../02 - Sistem ve Sunucu Yönetimi/DEP-012 - Sistem ve Sunucu Yönetimi.md>) | İstemci standartları, ortak dosya paylaşımı, iç iletişim ve ortak yazıcı noktası; teknik birimler için yüksek bant genişlikli CAD/BIM omurgası |
| 4 | Kurumsal İş Uygulamaları | Kehribar/Turuncu (`it-apps`) - Kabin 2 (Şematik) | [DEP-015 - Kurumsal Uygulamalar ve Yazılım](<../05 - Kurumsal Uygulamalar ve Yazılım/DEP-015 - Kurumsal Uygulamalar ve Yazılım.md>) | Genel yönetim, ticari işler, satış, pazarlama, çağrı merkezi, mali işler, satın alma ve insan kaynakları birimlerine yönelik kurumsal uygulamalar |
| 5 | Yedekleme, Güvenlik ve İzleme | Kırmızı (`it-backup`) - Kabin 2 (Şematik) | [DEP-016 - Veri, Yedekleme ve İş Sürekliliği](<../06 - Veri, Yedekleme ve İş Sürekliliği/DEP-016 - Veri, Yedekleme ve İş Sürekliliği.md>), [DEP-014 - Bilgi Güvenliği ve Erişim](<../04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md>) | Kritik veri üreten odalar için yedekleme, güvenlik duvarı/erişim izleme ve Kabin 1 - Kabin 2 replikasyon/izleme köprüsü |

## Departman sırası ve çalışma yöntemi

Aşama 4 boyunca 6 BT departmanı alttan üste **"Öğren -> Tasarla -> Dene"** döngüsüyle sırayla ele alınır:

1. **Tur 1:** [DEP-013 - Ağ ve İletişim Altyapısı](<../03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) ([P041 Merve Kılıç](<../03 - Ağ ve İletişim Altyapısı/P041 - Merve Kılıç.md>)) - Katman 1 (Ağ ve Bağlantı Altyapısı)
2. **Tur 2:** [DEP-012 - Sistem ve Sunucu Yönetimi](<../02 - Sistem ve Sunucu Yönetimi/DEP-012 - Sistem ve Sunucu Yönetimi.md>) ([P040 Serkan Eren](<../02 - Sistem ve Sunucu Yönetimi/P040 - Serkan Eren.md>)) - Katman 2 (Kimlik, Dizin ve Sunucu Temeli)
3. **Tur 3:** [DEP-014 - Bilgi Güvenliği ve Erişim](<../04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md>) ([P042 Tolga Akın](<../04 - Bilgi Güvenliği ve Erişim/P042 - Tolga Akın.md>)) - Gizlilik sınıfları (#9), RBAC ve görevler ayrılığı
4. **Tur 4:** [DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri](<../01 - Help Desk ve Son Kullanıcı Hizmetleri/DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri.md>) ([P033 Onur Ekinci](<../01 - Help Desk ve Son Kullanıcı Hizmetleri/P033 - Onur Ekinci.md>)) - Katman 3 (Son Kullanıcı, Dosya ve İletişim)
5. **Tur 5:** [DEP-015 - Kurumsal Uygulamalar ve Yazılım](<../05 - Kurumsal Uygulamalar ve Yazılım/DEP-015 - Kurumsal Uygulamalar ve Yazılım.md>) ([P043 Buse Uçar](<../05 - Kurumsal Uygulamalar ve Yazılım/P043 - Buse Uçar.md>)) - Katman 4 (Kurumsal İş Uygulamaları)
6. **Tur 6:** [DEP-016 - Veri, Yedekleme ve İş Sürekliliği](<../06 - Veri, Yedekleme ve İş Sürekliliği/DEP-016 - Veri, Yedekleme ve İş Sürekliliği.md>) ([P044 Canan Erdem](<../06 - Veri, Yedekleme ve İş Sürekliliği/P044 - Canan Erdem.md>)) - Katman 5 (Yedekleme, Güvenlik ve İzleme)

## Klasör düzeni

`70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/` altındaki içerikler üç grupta tutulur:

- **Kök dizin (`00 - ...`, `01 - ...`):** Kuruluş tasarımı karar belgeleri ve mimari özetler.
- **`Öğrenme Rehberleri/`:** Kuramsal temel, ilgili departmanın gerçek iş dünyasındaki görevleri ile topoloji/mimari kavramları (her rehber görsel diyagramlar ve ileri düzey başvuru için "Derin teknik ek" bölümü içerir).
- **`Deney Kılavuzları/`:** Kullanıcının kendi ayrı deney ortamında uygulayacağı platformdan bağımsız ve somut deney kılavuzları (uygulama Aşama 5-6'da yapılır).

### Yayınlanan rehberler

- [01 - Ağ Departmanı ve Temel Kavramlar](<Öğrenme Rehberleri/01 - Ağ Departmanı ve Temel Kavramlar.md>) ([DEP-013 - Ağ ve İletişim Altyapısı](<../03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>), Modül 1A tamamlandı)

## Öğrenme ve Uygulama Yöntemi

07.12.2026 tarihinde güncellenen yaklaşım, sadeleştirilmiş etkileşimli **3B Ağ Mühendisliği Stüdyosu** ile yazılı rehberleri ve harici lab kılavuzlarını birlikte kullanır:

- **3B Sanal Ofis ve Sadeleştirilmiş Ağ Mühendisliği Stüdyosu:** [3B Sanal Ofis Görüntüleyici](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) içinde hem sade ofis haritası, yerleşik Markdown belge okuyucu (`belge.html`) ve 5 katmanlı BT hizmet önizlemesi hem de rehberli 3B Ağ Mühendisliği Stüdyosu (`network-engine.js`, `build-studio.js`) yer alır. Ölçümler Simülasyon ölçümleri başlığı açıldığında görünür. Stüdyo işlemleri Ayarlar sekmesindedir. Alt araç paleti daraltılabilir, uyarılar varsayılan olarak daraltılır ve aktif adım kartı rehberlik eder. 3 slotlu masa yerleşimi, 1U kabin hizalama, VoIP zincirleme (Voice VLAN 50), kablosuz DECT (45m / 7W PoE), VLSM/DHCP, ACL paket testi ve sanal Cisco IOS-XE CLI tarayıcıda canlı denenebilir. Kurulum sonrası gerçek cihaz envanteri Aşama 3 - Çıktı 2 kapsamında aynı 3B modele işlenir.
- **Görünüm denetimleri:** Üst çubuktaki Etiketler düğmesi sahne etiketlerini doğrudan açıp kapatır. Hareket denetimleri sahnenin sol altında, bakış açısı, döndürme ve yakınlaştırma sağ altındadır.
- **Çalışma paneli:** Rehber ders akışını ve ilerlemeyi, Ofis oda ve kişi aramasını ve ofis sayılarını, Ayarlar simülasyon kurulumu ve dışa aktarmayı, Ağ testi ise paket testi, CLI ve arıza araçlarını içerir. Alt bölümdeki Tasarım ve belgeler açılır grubu BT tasarım önizlemesini ve ofis/kapsam belgelerini bir araya getirir. Şematik katmanların amacı planlanan hizmetlerin mekânsal kapsamını göstermektir.
- **Bakış ve hareket:** 08.12.2026 tarihinde fareyle serbest dikey bakış değişimi iki sabit açıya indirildi. Sağdaki 45° ve üstten 90° düğmeleri bakışı seçer; yatay döndürme ve tekerlekle yakınlaştırma kullanılabilir. Sol alttaki oklar W, A, S ve D ile aynı sürekli hareketi sağlar ve basılıyken görsel geri bildirim verir.
- **Adım Adım Öğrenme Rehberleri:** `Öğrenme Rehberleri/` altında her departman turu için Network 101 temelinden Cisco referanslı kurumsal mimariye (CCNA/CCNP ve ANSI/TIA-568 ilkeleri) uzanan sade anlatım, açıklayıcı SVG diyagramları ve "Derin teknik ek" bölümleri hazırlanır.
- **Harici Lab Uygulaması (`Deney Kılavuzları/`):** İleri düzey cihaz yapılandırması ve gerçek ekipman/sanallaştırma pratikleri kullanıcının seçeceği harici lab ortamında (ör. Cisco Packet Tracer veya VM laboratuvarı) `Deney Kılavuzları/` belgeleri eşliğinde yürütülür.

### Etkileşimli rehberin incelemesi

08.12.2026 tarihinde [stüdyonun](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) sekiz dersindeki [öğrenme metinleri](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/build-studio.js>), [görev koşulları](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/network-engine.js>) ve [gezinme davranışı](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/viewer.js>) karşılaştırıldı. İlk ve altıncı dersin Öğren ve Uygula ekranları tarayıcıda incelendi.

- İlk ders görev listesini gizliyor. 1280 × 720 görünümünde açık cihaz paleti ve üstteki Sonraki düğmesi hemen görülürken uygulamaya geçiş düğmesi sağ panelin kaydırma sınırının altında kalıyor.
- Kablolama görevi telefonun güç almasını gerektirebiliyor. PoE bir sonraki derste anlatılıyor. VLAN ve trunk tanımlarında bir bilgisayardan çıkan trafiğin iki anahtar arasında izlediği yolu gösteren örnek eksik.
- Altıncı ders SVI ile DHCP’yi aynı kartta tanımlıyor. Kullanıcıdan alt ağ kapasitesi ve adres çakışmasıyla ilgili seçim yapması istenebiliyor. Boş ofiste bu derse gidildiğinde önceden geçerli alt ağ ayarları ilerlemeye sayılıyor. Henüz adres dağıtılmamışken görev başlığı başarılı atama varmış gibi okunuyor.
- Dördüncü dersin başarı koşulu yönergede istenen anahtarlar arası bağlantıyı sınamıyor. Son derste görünür iki görev tamamlanırken ders açık kalabiliyor. Paket testi düğmesi önce test ekranını açıyor.
- İlk iyileştirme önerisi, bir bilgisayarın adres almasını küçük bir örnekle göstermek ve hemen ardından o bilgisayarda gözlenebilecek tek bir sonuç istemektir. Öğrenme ekranında araçların ne zaman gösterileceği ve ilerlemenin nasıl ifade edileceği kullanıcı değerlendirmesine açıktır.

08.12.2026 tarihinde altıncı dersin öğrenme metni Finans bilgisayarının adres alması ve ağ geçidine ulaşması örneğiyle güncellendi. DHCP ile SVI kavramları ayrı işlevleriyle açıklandı; boş binada ilk görev bilgisayar yerleştirmeye yöneliyor ve ilerleme 0/2 gösteriyor. Alt ağ kontrolü adres alma görevini izliyor. Bu değişiklik yeni bir adres planı veya BT mimarisi kararı oluşturmaz.

08.12.2026 tarihli ikinci incelemede yerleştirme ve yapılandırma arasındaki geçiş ele alındı. Boş binada 5. adım %50, 7. adım %67 ilerleme gösterdi. Trunk görevi ilgili bağlantıyı seçmeden genel Ayar ekranını açıyor. Firewall görevi kamerayı sistem odasına getiriyor. Yerleştirme kodu sistem odasını hedef kabul edip rack ve U konumunu otomatik seçiyor. Görev metni ise doğrudan Kabin 1’e tıklamayı tarif ediyor.

Önerilen ilk iyileştirme, uygulama kartında hedef rack ve U konumunu yerleştirmeden önce göstermek ve yapılandırılacak cihazı veya bağlantıyı aynı karttan seçtirmektir. Ders anlatımı bir ofis cihazı üzerinden gözlenecek sonucu açıklamalı. Ekran ve kılavuzda Rack, Switch, Uplink, Trunk, Access Port, Subnet, Default Gateway ve ACL gibi teknik adlar tutarlı kullanılmalı, açıklamalar sade Türkçe yazılmalıdır.

İyileştirme kapsamında uygulama kartı rack cihazı için hedef rack ve U konumunu yerleştirme öncesinde gösterir. Ana düğme cihazı mevcut modelin sıradaki boş konumuna yerleştirir ve sahnede seçer. Trunk görevi ilgili uplink’i seçer ve Port Mode alanını açar. Uplink eksikse 4. derse yönlendirir. 4. ders çalışan uplink’i tamamlanma koşulu olarak doğrular. 5. ve 7. derslerin ilerlemesi önkoşullar oluştuğunda artar. Öğrenme ekranlarında Access Port, uplink, Trunk, Firewall, ACL ve NAT terimleri Finans bilgisayarı örneği üzerinden anlatılır.

### BT Katmanları paneli için ekran ve davranış önerisi

08.12.2026 tarihinde kullanıcı, BT Katmanları panelinde açılan katmanın ofisteki etkisinin hemen anlaşılmasını istedi. UX tasarımcısı ve ağ mühendisi alt ajanları salt okunur inceleme yaptı. Kullanıcı aynı gün ekran taslağını ve davranışı uygun buldu; uygulamaya geçilmesini onayladı. Aşağıdaki kapsam bu onaya göre uygulanır. Panel aynı gün uygulandı ve aşağıdaki kontrollerle doğrulandı.

[Ekran taslağı (PNG)](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/Tasarım Taslakları/BT Katmanları - Ekran Taslağı.png>) ve [vektör taslak (SVG)](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/Tasarım Taslakları/BT Katmanları - Ekran Taslağı.svg>), mevcut ofis geometrisinin sade üstten gösterimiyle panel-sahne ilişkisini anlatır. Bu gösterim yeni bir ofis yerleşimi veya zorunlu kamera açısı önermez.

**İnceleme öncesindeki durum:** [Katman denetimleri](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/viewer.js>) görünürlüğü değiştirirken ayrıntıyı da açıyordu. Tarayıcıdaki kayıtlı sahnede ağ katmanı açılınca mavi rotalar ve AP işaretleri göründü, Rehber sekmesi Oda sekmesine geçti ve kamera yakın planda kaldı. Katman kapatılınca ayrıntı metni açık kaldı. UX incelemesi görünürlük, bilgi ve odaklama eylemlerinin ayrılmasını; ağ incelemesi şematik kapsam işaretlerinin simülasyon ölçümleriyle karıştırılmamasını önerdi.

**Önerilen ekran:** Üst çubukta doğrudan BT Katmanları girişi sağlanır. Açılan panel sağ tarafta katman adını, rengini, Açık/Gizli durumunu ve sahnede göstereceği öğelerin kısa açıklamasını sunar. Görsel taslak bu panel açıkken mevcut sağ panelin yerine geçmesini önerir; kapatıldığında önceki sekme ve seçim geri gelir. Her satır tek görünürlük kontrolü olarak çalışır; klavyeyle erişilebilir ve renk yanında metinsel durum taşır. Ayrıntılar ve kamerayı odaklama ayrı düğmelerdir. Sorumlu birimler, belgeler ve uzun oda listesi Ayrıntılar üzerinden açılır. Küçük ekranlarda panel kaydırılır, sahne özeti görünür kalır; kesin dar ekran düzeni uygulama aşamasında sınanır.

| Başlangıç / eylem | Panelde beklenen sonuç | Ofis sahnesinde beklenen sonuç |
| --- | --- | --- |
| Katmanlar kapalıyken paneli aç | Bir katman açın mesajı ve beş kısa etki özeti görünür. | Katman açılmaz; kamera ve stüdyo durumu korunur. |
| Ağ ve Bağlantı katmanını aç | Açık durumu, veri üzerinden hesaplanan oda/AP sayısı ve Kabin 1 hedefi görünür. | Mavi oda-koridor-kabin rotaları, oda uçları, 5 şematik AP işareti ve Kabin 1 hedefi birlikte görünür; yeni öğeler kısa süre vurgulanır. Sahne özeti neyin eklendiğini açıklar. |
| Katmanı kadraja al | İlgili katman açık kalır. Önceki bakışa dönüş eylemi sunulur. | Görünür katman öğeleri seçili 45° veya 90° açı korunarak kadraja alınır. Katmanı açmak tek başına kamerayı hareket ettirmez. |
| Katmanı gizle | Gizli durumu ve açık katman sayısı güncellenir. İncelenen katmanın ayrıntısı açıksa Sahnede gizli etiketi görünür. | Yalnız o katmanın rota, işaret ve vurguları kalkar. Yerleştirilmiş cihazlar ve simülasyon kabloları korunur. |
| Aynı katmanı tekrar aç | Açık durumu ve sahne özeti geri gelir. | Aynı öğeler yeniden görünür; kamera korunur. |
| Başka bir katmanı da aç | Açık katman sayısı ve her satırın durumu görünür. Yalnız bunu göster eylemi diğer katmanları gizleyebilir. | Açık katmanlar kendi renklerini korur; son açılan kısa süre vurgulanır. |
| Tümünü göster / Tümünü gizle | Eylemler açık adlarıyla sunulur; görünür katman sayısı doğru gösterilir. | Katman grupları birlikte gösterilir veya gizlenir; simülasyon durumu etkilenmez. |
| Paneli kapatıp yeniden aç | Aynı oturumdaki katman seçimleri ve açık ayrıntı korunur. | Görünürlük ve kamera değişmez. Sayfa yenileme sonrası kalıcılık bu öneriye dahil değildir. |

Diğer katmanların sahne özeti, yukarıdaki yetkili kapsam tablosuna ve [katman verisine](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/it-layers.js>) dayanır: Kimlik ve Sunucu için çalışma odası rotaları; Son Kullanıcı ve Dosya için oda rotaları, ortak yazıcı ve CAD/BIM vurgusu; İş Uygulamaları için ilgili odalar; Yedekleme ve İzleme için kritik oda rotaları ve kabinler arası köprü. Bunlar kurulmuş servis veya ölçülmüş bağlantı olarak sunulmaz. AP halkası konum işaretidir; kapsama ölçümü değildir. Hareketli noktalar korunursa Şematik akış animasyonu açıklamasıyla gösterilir ve azaltılmış hareket tercihinde durur.

**Uygulanan sonuç:** [Görüntüleyicide](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) Tasarım ve belgeler altındaki BT tasarım önizlemesi düğmesi katman panelini açar. İlk taslaktaki üst çubuk konumu sonraki sadeleştirmede bu gruba taşındı. Katman kartları renk, Açık/Gizli durumu, kısa etki açıklaması ve sahne verisinden hesaplanan sayıları gösterir. Açılışta rota malzemeleri kısa süre vurgulanır; sahnede kalıcı özet ve işaret açıklaması görünür. Ayrıntılar ilgili kartta belgeleri ve oda listesini açar. Çalışma panelindeki önceki sekme ve seçim görünürlük işlemleriyle temizlenmez. Önceki bakışa dön düğmesi kadrajdan önceki konum, hedef ve bakış açısını geri getirir. Hareket azaltma tercihinde akış noktaları gizlenir, yeni vurgu ve kamera geçiş animasyonu çalışmaz.

**08.12.2026 doğrulaması:**

| Ortam / kontrol | Gözlenen sonuç |
| --- | --- |
| Chrome, 1624 × 922, önceki kayıt | Ağ katmanı aç/kapat, iki katmanı birlikte gösterme, Yalnız bunu göster ve toplu göster/gizle işlemlerinde panel durumları ve sayılar birlikte güncellendi. Panel kapanınca Rehber sekmesi ve 8. ders korundu. Kayıtlı simülasyonun 57,8 m kablo, %100 Wi-Fi ve 5/5 aktif cihaz göstergeleri değişmedi. |
| Ayrı tarayıcı kökeninde boş sahne | 0/0 aktif cihazla katmanlar açıldı; ağ katmanı 25 oda rotası ve 5 AP işareti gösterdi. Kullanıcının kayıtlı sahnesi sıfırlanmadı. Panel kapatılıp açılınca görünürlük korundu. |
| 45° ve 90° bakış | Katmanı kadraja al, katman öğelerini görünür alana getirdi; seçili açı korundu. Önceki bakışa dön, önceki konum ve açıyı geri getirdi. |
| Klavye ve ayrıntılar | Space ile katman kapatma ve yeniden açma; Escape ile paneli kapatma ve üst düğmeye odak dönüşü gözlendi. Ayrıntılarda rehber ve tam kod/ad taşıyan sorumlu birim bağlantıları göründü. |
| Uygulama içi tarayıcı, 390 × 844 | Panel kaydırılabildi, beşinci katman açılabildi; yatay taşma gözlenmedi. Chrome viewport denemesi boyutu değiştirmediği için dar ekran sonucu uygulama içi tarayıcıda alındı. |
| Bağımsız kod doğrulaması | Gerçek Three.js ve sahne verisiyle beş katmanın bağımsız görünürlüğü ve 25/19/19/11/10 oda sayıları doğrulandı. Hareket azaltma tercihinde noktaların merkezde birikmesi düzeltildi; tercih aç/kapat testi tekrar geçti. JavaScript sözdizimi ve diff boşluk kontrolleri geçti. |

**Sınır:** Bunlar web stüdyosunun şematik katman ve arayüz kontrolleridir. Tarayıcı ağ simülasyonunda paket/CLI, VLAN veya DHCP testleri bu görevde çalıştırılmadı; simülasyon göstergelerinin korunması gözlendi. Kontrollü BT labında işlem veya doğrulama yapılmadı. Yeni ağ mimarisi kararı alınmadı. Katman görünürlükleri sayfa yenilenince başlangıç durumuna döner; aynı oturumda panel kapatma ve açma sırasında korunur.

**Menü sadeleştirmesi doğrulaması (08.12.2026):** Chrome’da kayıtlı sahneyle Etiketler düğmesi, kapalı başlayan ölçüm bölümü, dört çalışma sekmesi ve Tasarım ve belgeler grubu denendi. Ağ katmanı önizlemede açılıp gizlendi. Panel kapanınca seçili Ağ testi sekmesi geri geldi. Sekizinci dersin giriş metni paket akışını simülasyon olarak tanımlar.

## Aşama 5 ilk deneme (pilot) adayı

İlk uçtan uca deneme hizmeti olarak **Katman 1 çekirdeği** seçilmiştir: [DEP-013 - Ağ ve İletişim Altyapısı](<../03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) kapsamında temel ağ bölümlendirme (VLAN), DNS ve DHCP kurulumu.

## Kapsam dışı ve 3B ilişki

- Destek talebi / ticket akışı, şantiye ve uzak ofis VPN bağlantıları ile gerçek dış dünya entegrasyonları bu aşamada kapsam dışıdır. Proje geneli sınırlar: [Proje Kapsamı](<../../00 - Kurumsal Yönetim/00 - Proje Kapsamı.md>).
- İlerleme takibi ve açık teknik ilkeler: [Çalışma Planı](<../../00 - Kurumsal Yönetim/00 - Çalışma Planı.md>).
- Kurulum sonrası gerçek cihaz, kabin ve ağ katmanı bilgileri Aşama 3 - Çıktı 2 kapsamında [3B Sanal Ofis Görüntüleyici](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) modeline işlenecektir.
