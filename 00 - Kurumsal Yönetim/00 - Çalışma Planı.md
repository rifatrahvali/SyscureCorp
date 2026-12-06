# SyscureCorp - Çalışma Planı

**Son güncelleme:** 06.12.2026

## Projenin amacı

Amaç, şirket modeli ve kapsam: [Proje Kapsamı](<00 - Proje Kapsamı.md>).

Bu plan, tanımlı şirket modeli üzerinde BT altyapısı kurma ve 3B portföy çalışmasını aşamalandırır.

## Şimdiki hedef

Aşama 4 (BT kuruluş tasarımı) kapsamında BT hizmet kapsamını ve öncelik sırasını (#7) ile temel teknik ilkeleri (#8) belirlemek.

## Durum

- **Hazır:** Şirket profili, organizasyon şeması, birim kataloğu, birim belgeleri ve personel dosyaları (kullanıcı incelemesiyle onaylandı).
- **Tamamlanan:** Aşama 2 isimli kat planı ile Aşama 3 - Çıktı 1 kapsamında üretilen etkileşimli 3B sanal ofis yerleşim taslağı, yan panel özetleri, yerleşik Markdown okuyucu ve perspektif görselleri ([Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>)) 06.12.2026 tarihinde kullanıcı tarafından onaylandı.
- **Sıradaki:** Aşama 4 (BT kuruluş tasarımı); Aşama 3 - Çıktı 2 (cihaz ve altyapı portföy katmanı) kurulum sonrası aynı 3B modele işlenecektir.

## Sabit kararlar

- Bina tek katlıdır ve ayrı bir sistem odası içerir. Yerleşim kararı [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>) belgesinde izlenir.
- Oda düzeni, mahremiyet için ayrılan odalar ve altı BT uzmanının bitişik sistem odasıyla yerleşimi 06.12.2026 tarihinde kullanıcı tarafından onaylandı. Çizim ölçeksizdir.
- Aşama 3 çıktı biçimi ve aracı 06.12.2026 tarihinde kullanıcı tarafından etkileşimli WebGL (Three.js tabanlı yerel görüntüleyici, JSON sahne verisi ve Chrome PNG görselleri) olarak seçildi.
- Aşama 3 - Çıktı 1 ayrıntı düzeyi 06.12.2026 tarihinde şematik oda hacimleri, mahremiyet ayrımı, 44 isimli masa, ortak/servis mobilyaları ve sistem odasında yalnız şematik kabin yer tutucuları olarak onaylandı; BT cihaz ve ağ katmanı Aşama 4-6 sonrasında Çıktı 2'ye eklenecektir.
- Aşama 3 - Çıktı 1 görsel doğrulama kapısı 06.12.2026 tarihinde kullanıcı tarafından onaylandı.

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
| 4 | BT kuruluş tasarımı | BT ihtiyaçları, roller ve teknik tasarım | Sıradaki |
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

| # | Konu | Açık nokta | Sonraki adım |
| --- | --- | --- | --- |
| 7 | BT hizmet kapsamı | Hangi hizmetler kurulacak, öncelik sırası ne? | BT kuruluş tasarımında hizmet listesi ve öncelik. |
| 8 | BT teknik ilkeler | Ağ, kimlik, sunucu ve yedekleme için ürün/mimari seçilmedi. | Tasarım aşamasında seçenekler ve kararlar. |
| 9 | Gizlilik sınıfları | Personel, mali, müşteri ve teknik verinin görünürlüğü tanımlı değil. | İlgili birimlerle veri sınıflandırması. |
| 10 | Belge bakımı | Kod + ad, profil şablonu ve tek kaynak kuralı yeni; sonraki değişikliklerde tutarlılık korunmalı. | Her değişiklikte link, kod + ad ve kaynak tekrarı kontrolü. |
