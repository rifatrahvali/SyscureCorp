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

- **3B Sanal Ofis ve Sadeleştirilmiş Ağ Mühendisliği Stüdyosu:** [3B Sanal Ofis Görüntüleyici](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) içinde hem sade ofis haritası, yerleşik Markdown belge okuyucu (`belge.html`) ve 5 katmanlı BT hizmet önizlemesi hem de rehberli 3B Ağ Mühendisliği Stüdyosu (`network-engine.js`, `build-studio.js`) yer alır. Ölçümler görünür tutulur ve stüdyo işlemleri Ayar sekmesinde yer alır. Alt araç paleti daraltılabilir, uyarılar varsayılan olarak daraltılır ve aktif adım kartı rehberlik eder. 3 slotlu masa yerleşimi, 1U kabin hizalama, VoIP zincirleme (Voice VLAN 50), kablosuz DECT (45m / 7W PoE), VLSM/DHCP, ACL paket testi ve sanal Cisco IOS-XE CLI tarayıcıda canlı denenebilir. Kurulum sonrası gerçek cihaz envanteri Aşama 3 - Çıktı 2 kapsamında aynı 3B modele işlenir.
- **Görünüm denetimleri:** 08.12.2026 tarihinde Görünüm düğmesi üst çubuğa taşındı. Kamera açısı listesi kaldırıldı; sahnede sol altta yarı saydam yön tuşları, sağ altta döndürme ve yakınlaştırma tuşları yer alır. Etiketler ve taslak BT katmanları, sağ panelin alt bağlantılarının altında açılan bölümde bulunur. Başlangıç kamera konumu ve klavye hareketi kullanılabilir durumdadır.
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

## Aşama 5 ilk deneme (pilot) adayı

İlk uçtan uca deneme hizmeti olarak **Katman 1 çekirdeği** seçilmiştir: [DEP-013 - Ağ ve İletişim Altyapısı](<../03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) kapsamında temel ağ bölümlendirme (VLAN), DNS ve DHCP kurulumu.

## Kapsam dışı ve 3B ilişki

- Destek talebi / ticket akışı, şantiye ve uzak ofis VPN bağlantıları ile gerçek dış dünya entegrasyonları bu aşamada kapsam dışıdır. Proje geneli sınırlar: [Proje Kapsamı](<../../00 - Kurumsal Yönetim/00 - Proje Kapsamı.md>).
- İlerleme takibi ve açık teknik ilkeler: [Çalışma Planı](<../../00 - Kurumsal Yönetim/00 - Çalışma Planı.md>).
- Kurulum sonrası gerçek cihaz, kabin ve ağ katmanı bilgileri Aşama 3 - Çıktı 2 kapsamında [3B Sanal Ofis Görüntüleyici](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) modeline işlenecektir.
