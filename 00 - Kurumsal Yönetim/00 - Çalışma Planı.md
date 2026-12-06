# SyscureCorp - Çalışma Planı

**Son güncelleme:** 06.12.2026

## Projenin amacı

Amaç, şirket modeli ve kapsam: [Proje Kapsamı](<00 - Proje Kapsamı.md>).

Bu plan, tanımlı şirket modeli üzerinde BT altyapısı kurma ve 3B portföy çalışmasını aşamalandırır.

## Şimdiki hedef

Aşama 4 (BT kuruluş tasarımı) kapsamında 6 BT departmanı ile sırasıyla ([DEP-013 - Ağ ve İletişim Altyapısı](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) -> [DEP-012 - Sistem ve Sunucu Yönetimi](<../70 - Bilgi Teknolojileri Direktörlüğü/02 - Sistem ve Sunucu Yönetimi/DEP-012 - Sistem ve Sunucu Yönetimi.md>) -> [DEP-014 - Bilgi Güvenliği ve Erişim](<../70 - Bilgi Teknolojileri Direktörlüğü/04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md>) -> [DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri](<../70 - Bilgi Teknolojileri Direktörlüğü/01 - Help Desk ve Son Kullanıcı Hizmetleri/DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri.md>) -> [DEP-015 - Kurumsal Uygulamalar ve Yazılım](<../70 - Bilgi Teknolojileri Direktörlüğü/05 - Kurumsal Uygulamalar ve Yazılım/DEP-015 - Kurumsal Uygulamalar ve Yazılım.md>) -> [DEP-016 - Veri, Yedekleme ve İş Sürekliliği](<../70 - Bilgi Teknolojileri Direktörlüğü/06 - Veri, Yedekleme ve İş Sürekliliği/DEP-016 - Veri, Yedekleme ve İş Sürekliliği.md>)) "Öğren -> Tasarla -> Dene" döngüsüyle ilerlemek; Tur 1 olarak [DEP-013 - Ağ ve İletişim Altyapısı](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) ([P041 Merve Kılıç](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/P041 - Merve Kılıç.md>)) görev tanımı, temel ağ/OSI kavramları ve SyscureCorp ağ topolojisi tasarımını başlatmak.

## Durum

- **Hazır:** Şirket profili, organizasyon şeması, birim kataloğu, birim belgeleri ve personel dosyaları (kullanıcı incelemesiyle onaylandı).
- **Tamamlanan:** Aşama 2 isimli kat planı ve Aşama 3 - Çıktı 1 3B sanal ofis yerleşim taslağı ([Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>)) kullanıcı tarafından onaylandı. Aşama 4 kapsamında #7 BT hizmet kapsamı ve öncelik sırası ([00 - BT Hizmet Kapsamı ve Öncelik Sırası](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>)) ile 3B görüntüleyicide 5 renkli BT hizmet katmanı tasarım önizlemesi tamamlandı.
- **Sıradaki:** Aşama 4 Tur 1 kapsamında [DEP-013 - Ağ ve İletişim Altyapısı](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) ([P041 Merve Kılıç](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/P041 - Merve Kılıç.md>)) öğrenme rehberi ve temel ağ topolojisi tasarımı; Aşama 3 - Çıktı 2 (cihaz ve altyapı portföy katmanı) kurulum sonrası aynı 3B modele işlenecektir.

## Sabit kararlar

- Bina tek katlıdır ve ayrı bir sistem odası içerir. Yerleşim kararı [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>) belgesinde izlenir.
- Oda düzeni, mahremiyet için ayrılan odalar ve altı BT uzmanının bitişik sistem odasıyla yerleşimi 06.12.2026 tarihinde kullanıcı tarafından onaylandı. Çizim ölçeksizdir.
- Aşama 3 çıktı biçimi ve aracı 06.12.2026 tarihinde kullanıcı tarafından etkileşimli WebGL (Three.js tabanlı yerel görüntüleyici, JSON sahne verisi ve Chrome PNG görselleri) olarak seçildi.
- Aşama 3 - Çıktı 1 ayrıntı düzeyi 06.12.2026 tarihinde şematik oda hacimleri, mahremiyet ayrımı, 44 isimli masa, ortak/servis mobilyaları ve sistem odasında yalnız şematik kabin yer tutucuları olarak onaylandı; BT cihaz ve ağ katmanı Aşama 4-6 sonrasında Çıktı 2'ye eklenecektir.
- Aşama 3 - Çıktı 1 görsel doğrulama kapısı 06.12.2026 tarihinde kullanıcı tarafından onaylandı.
- Aşama 4 tasarım belgeleri `70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/` altında tutulur; alt klasörler `Öğrenme Rehberleri/` ve `Deney Kılavuzları/` olarak ayrılır.
- Aşama 4 çalışması alttan üste 6 departman sırasıyla "Öğren -> Tasarla -> Dene" yöntemini izler; kullanıcı ayrı deney ortamını araştırırken depo içinde deney kılavuzları hazırlanır.
- BT hizmet kapsamı ve öncelik sırası (#7) 06.12.2026 tarihinde 5 katmanlı yapı olarak onaylandı ([00 - BT Hizmet Kapsamı ve Öncelik Sırası](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>)); Aşama 5 ilk deneme (pilot) adayı Katman 1 çekirdeğidir ([DEP-013 - Ağ ve İletişim Altyapısı](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) temel ağ, VLAN, DNS ve DHCP).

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

## Aşamalar

| # | Aşama | Hedef | Durum |
| --- | --- | --- | --- |
| 1 | Kurumsal temel | Şirket, birimler, kadro ve personel tanımları | Tamamlandı |
| 2 | Ofis ve fiziksel yerleşim | Oda, masa ve teknik hacim taslağı | Tamamlandı; kullanıcı onayladı |
| 3 | 3B sanal ofis ve portföy | Yerleşimin görsel doğrulaması; kurulum sonrası portföy | Çıktı 1 kullanıcı tarafından onaylandı; Çıktı 2 kurulum sonrası |
| 4 | BT kuruluş tasarımı | BT ihtiyaçları, roller ve teknik tasarım | Devam ediyor - #7 tamamlandı; Tur 1 (DEP-013 - Ağ ve İletişim Altyapısı) sıradaki |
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

Aşama 4 kapsamında kapatılanlar: BT hizmet kapsamı ve öncelik sırası (#7 - 5 katmanlı hizmet kapsamı, 3B tasarım önizlemesi katmanları, departman sırası ve Aşama 5 ilk deneme adayı 06.12.2026 tarihinde onaylandı).

| # | Konu | Açık nokta | Sonraki adım |
| --- | --- | --- | --- |
| 8 | BT teknik ilkeler | Ağ, kimlik, sunucu ve yedekleme için mimari/ürün kararları departman turlarıyla ilerleyecek. | Tur 1 olarak [DEP-013 - Ağ ve İletişim Altyapısı](<../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) ile temel ağ ilkeleri. |
| 9 | Gizlilik sınıfları | Personel, mali, müşteri ve teknik verinin görünürlüğü tanımlı değil. | Tur 3 kapsamında [DEP-014 - Bilgi Güvenliği ve Erişim](<../70 - Bilgi Teknolojileri Direktörlüğü/04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md>) ile ele alınacak. |
| 10 | Belge bakımı | Kod + ad, profil şablonu ve tek kaynak kuralı yeni; sonraki değişikliklerde tutarlılık korunmalı. | Her değişiklikte link, kod + ad ve kaynak tekrarı kontrolü. |
| 11 | Deney ortamı | Kullanıcı ayrı deney ortamını araştırıyor. | Deney kılavuzları Aşama 4 boyunca hazırlanır; uygulama Aşama 5-6'da yapılır. |
