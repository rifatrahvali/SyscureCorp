# SyscureCorp - Çalışma Planı

**Son güncelleme:** 03.12.2026

## Projenin amacı

Amaç, şirket modeli ve kapsam: [Proje Kapsamı](<00 - Proje Kapsamı.md>).

Bu plan, tanımlı şirket modeli üzerinde BT altyapısı kurma ve 3B portföy çalışmasını aşamalandırır.

## Şimdiki hedef

[Tek katlı ofis yerleşimini](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>) oda tipleri, masa dizilimi ve mahremiyet açısından kullanıcıyla değerlendirmek.

## Durum

- **Hazır:** Şirket profili, organizasyon şeması, birim kataloğu, birim belgeleri ve personel dosyaları (kullanıcı incelemesiyle onaylandı).
- **Aktif:** Aşama 2 için isimli kat planı hazırlandı. Tüm kadro ve birimlerin yerleşimi kontrol edildi. Taslak kullanıcı incelemesinde.
- **Sıradaki:** 3B sanal ofis yerleşim taslağı (Aşama 3).

## Sabit kararlar

- Bina tek katlıdır ve ayrı bir sistem odası içerir. Yerleşim kararı [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>) belgesinde izlenir.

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
| 2 | Ofis ve fiziksel yerleşim | Oda, masa ve teknik hacim taslağı | Taslak hazır, kullanıcı incelemesinde |
| 3 | 3B sanal ofis ve portföy | Yerleşimin görsel doğrulaması; kurulum sonrası portföy | Ofis sonrası |
| 4 | BT kuruluş tasarımı | BT ihtiyaçları, roller ve teknik tasarım | Bekliyor |
| 5 | Tek hizmetle deneme | Seçilen hizmetin uçtan uca denenmesi | Bekliyor |
| 6 | Aşamalı kurulum | Hizmetlerin sırayla kurulması, testi ve açılışı | Bekliyor |
| 7 | Bakım ve iyileştirme | İzleme ve bakım | Bekliyor |

### 3B aşamasının çıktıları

1. **Yerleşim 3B taslağı:** Ofis yerleşimi görsel olarak onaylanır; BT tasarımına geçmeden karar kapısı olur.
2. **Portföy güncellemesi:** Kurulum sonrası cihaz ve altyapı bilgileri aynı modele işlenir.

Araç seçimi bu aşamada yapılmaz.

Proje geliştirme ve diğer iş birimlerinin derin operasyonları ilk proje veya ilgili ihtiyaç doğduğunda ayrı iş olarak açılır. Ofis yerleşimi ve BT kuruluşunu bekletmez.

## Açık konular

Aşama 1 sonunda kapatılanlar: personel dosyası adlandırma, görev tanımının yeri, yönetici dosyalarının konumu, kod + ad kuralı, 3B aşamasının sırası, 3B görünüm tanımı, kapsam metninin tek kaynağa taşınması, tüm dosya içi çapraz referansların bağlantıya dönüştürülmesi ve Aşama 1 (personel tanımları, birim amaçları, organizasyon doğrulaması) kullanıcı onayı.

| # | Konu | Açık nokta | Sonraki adım |
| --- | --- | --- | --- |
| 4 | Ofis ve yerleşim | Tek kat ve ayrı sistem odası kararlaştırıldı. Oda tipleri, komşuluklar, mahremiyet ve bina ölçüleri açık. | [Kat planını](<02 - Ofis ve Fiziksel Yerleşim/Tek Katlı Ofis Planı.svg>) kullanıcıyla değerlendirmek ve yerleşimi onaya hazırlamak. |
| 5 | 3B ayrıntı düzeyi | Ortam ve perspektifli görünüm tanımlı; mobilya, cihaz, ağ ve altyapı ayrıntısı belirsiz. | Yerleşim taslağında oda, masa ve kişi; portföyde cihaz ve altyapı katmanı. |
| 6 | 3B aracı | Araç, çıktı biçimi ve paylaşım yöntemi seçilmedi. | 3B aşamasında değerlendirilecek; şimdi seçilmeyecek. |
| 7 | BT hizmet kapsamı | Hangi hizmetler kurulacak, öncelik sırası ne? | BT kuruluş tasarımında hizmet listesi ve öncelik. |
| 8 | BT teknik ilkeler | Ağ, kimlik, sunucu ve yedekleme için ürün/mimari seçilmedi. | Tasarım aşamasında seçenekler ve kararlar. |
| 9 | Gizlilik sınıfları | Personel, mali, müşteri ve teknik verinin görünürlüğü tanımlı değil. | İlgili birimlerle veri sınıflandırması. |
| 10 | Belge bakımı | Kod + ad, profil şablonu ve tek kaynak kuralı yeni; sonraki değişikliklerde tutarlılık korunmalı. | Her değişiklikte link, kod + ad ve kaynak tekrarı kontrolü. |
