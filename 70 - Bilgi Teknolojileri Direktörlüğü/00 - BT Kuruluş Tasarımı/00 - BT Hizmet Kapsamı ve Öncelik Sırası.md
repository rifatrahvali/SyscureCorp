# 00 - BT Hizmet Kapsamı ve Öncelik Sırası

**Son güncelleme:** 09.12.2026
**Üst birim:** [DIR-007 - Bilgi Teknolojileri Direktörlüğü](<../DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>)

Bu belge şirket simülasyonunun BT hizmet katmanlarını ve sorumlu birimlerini tanımlar. Uygulama amacı ve sınırlar [Proje Kapsamı](<../../00 - Kurumsal Yönetim/00 - Proje Kapsamı.md>), geliştirme sırası ve tamamlanma ölçütleri [Çalışma Planı](<../../00 - Kurumsal Yönetim/00 - Çalışma Planı.md>) belgesindedir.

## 5 katmanlı BT hizmet kapsamı ve öncelik sırası

Hizmetler bağımlılıklarına göre beş katmanda ele alınır. [3B Sanal Ofis Görüntüleyici](<../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) içindeki renkli hizmet katmanları şematik gösterimdir; kurulu hizmet veya ölçülmüş bağlantı sonucu değildir.

| Öncelik | Katman | 3B önizleme katmanı ve hedef kabin | Sorumlu birimler | Kapsam özeti |
| --- | --- | --- | --- | --- |
| 1 | Ağ ve Bağlantı Altyapısı | Mavi (`it-network`) - Kabin 1 (Şematik) | [DEP-013 - Ağ ve İletişim Altyapısı](<../03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) | Kablolu omurga anahtarlama, bölümlendirme (VLAN), DHCP/DNS ve ortak alan kablosuz erişim noktaları (sistem odası, WC, depo ve temizlik odası hariç tüm çalışma, toplantı ve karşılama alanları) |
| 2 | Kimlik, Dizin ve Sunucu | Mor (`it-identity`) - Kabin 2 (Şematik) | [DEP-012 - Sistem ve Sunucu Yönetimi](<../02 - Sistem ve Sunucu Yönetimi/DEP-012 - Sistem ve Sunucu Yönetimi.md>), [DEP-014 - Bilgi Güvenliği ve Erişim](<../04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md>) | Merkezi kullanıcı dizini, kimlik doğrulama, rol bazlı erişim ve temel sunucu hizmetleri (44 çalışan ve 24 birimin yer aldığı tüm çalışma odaları) |
| 3 | Son Kullanıcı, Dosya ve İletişim | Zümrüt Yeşili (`it-workplace`) - Kabin 2 (Şematik) | [DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri](<../01 - Help Desk ve Son Kullanıcı Hizmetleri/DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri.md>), [DEP-012 - Sistem ve Sunucu Yönetimi](<../02 - Sistem ve Sunucu Yönetimi/DEP-012 - Sistem ve Sunucu Yönetimi.md>) | İstemci standartları, ortak dosya paylaşımı, iç iletişim ve ortak yazıcı noktası; teknik birimler için yüksek bant genişlikli CAD/BIM omurgası |
| 4 | Kurumsal İş Uygulamaları | Kehribar/Turuncu (`it-apps`) - Kabin 2 (Şematik) | [DEP-015 - Kurumsal Uygulamalar ve Yazılım](<../05 - Kurumsal Uygulamalar ve Yazılım/DEP-015 - Kurumsal Uygulamalar ve Yazılım.md>) | Genel yönetim, ticari işler, satış, pazarlama, çağrı merkezi, mali işler, satın alma ve insan kaynakları birimlerine yönelik kurumsal uygulamalar |
| 5 | Yedekleme, Güvenlik ve İzleme | Kırmızı (`it-backup`) - Kabin 2 (Şematik) | [DEP-016 - Veri, Yedekleme ve İş Sürekliliği](<../06 - Veri, Yedekleme ve İş Sürekliliği/DEP-016 - Veri, Yedekleme ve İş Sürekliliği.md>), [DEP-014 - Bilgi Güvenliği ve Erişim](<../04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md>) | Kritik veri üreten odalar için yedekleme, güvenlik duvarı/erişim izleme ve Kabin 1 - Kabin 2 replikasyon/izleme köprüsü |

## Öğren ve Uygula

- Rehber kavramı açıklar; kullanıcı aynı 3B ofiste ilgili işlemi yapar ve sonucunu gözlemler. Bölümler boyunca şirket durumu korunur.
- Ağ, sunucu, kimlik/erişim, güvenlik, uygulama, veri/yedekleme ve son kullanıcı teşhisi ayrı modüllerle ortak şirket durumuna bağlanır. Görev sırası [Çalışma Planı](<../../00 - Kurumsal Yönetim/00 - Çalışma Planı.md>) içindedir.
- Bölüm başarısı ayar kutusunun durumuyla değil, beklenen istemci/hizmet sonucu ile değerlendirilir. Son kabul bütün çalışanların ihtiyaçlarına uygun bağlantı ve hizmet erişimini kapsar.
- Kurulum ve yapılandırma adımları tarayıcı simülasyonunda gerçekleşir. Şematik katman çizimi, paket sonucu ve servis durumu birbirinden ayrı gösterilir.

## Onaylı ağ senaryo değerleri (APP-07.1.2)

09.12.2026 tarihinde kullanıcının seçimiyle simülasyon senaryosu, prototip ağ motorunun referans planı olarak kesinleştirildi. Bu değerler tarayıcı simülasyonunun senaryo girdisidir; gerçek altyapı kurulumu veya ölçümü değildir. Değişiklik kararı bu belgede güncellenir.

| VLAN | Ad | Alt ağ | Ağ geçidi | DHCP |
| --- | --- | --- | --- | --- |
| 10 | BT ve Yönetim | 10.10.10.0/28 | 10.10.10.1 | Açık |
| 20 | Teknik CAD-BIM | 10.10.20.0/27 | 10.10.20.1 | Açık |
| 30 | Finans ve İK | 10.10.30.0/28 | 10.10.30.1 | Açık |
| 40 | Ticari ve Genel Ofis | 10.10.40.0/27 | 10.10.40.1 | Açık |
| 50 | VoIP Ses | 10.10.50.0/28 | 10.10.50.1 | Açık |
| 99 | Misafir Wi-Fi | 10.10.99.0/26 | 10.10.99.1 | Açık |
| 100 | Sistem Odası Sunucular | 10.10.100.0/28 | 10.10.100.1 | Açık |

Erişim politikası (ACL): Misafir (99) -> Finans ve İK (30) ve sunucular (100) engeli; herhangi kaynaktan sunuculara (100) DNS (UDP 53) izni; herhangi kaynaktan sunuculara (100) tüm protokollere izin (uygulama katmanında HTTPS/SMB); tüm VLAN'lar -> WAN çıkışı.

## Öğrenme kaynakları

[Öğrenme Rehberleri](<Öğrenme Rehberleri/01 - Ağ Departmanı ve Temel Kavramlar.md>) kavram açıklamalarını, görsel örnekleri ve teknik başvuru içeriğini taşır. Uygulama görevleri ve kabul ölçütleri burada çoğaltılmaz.

- [01 - Ağ Departmanı ve Temel Kavramlar](<Öğrenme Rehberleri/01 - Ağ Departmanı ve Temel Kavramlar.md>) - [DEP-013 - Ağ ve İletişim Altyapısı](<../03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) için ağ temelleri.
