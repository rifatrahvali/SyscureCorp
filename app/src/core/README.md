# Ortak şirket ve modül sınırı

Bu katmanın görevi sabit şirket kimlikleriyle değişen simülasyonu ayırmak ve BT modüllerinin birbirinin verisini sıfırlamasını önlemektir. Bu sözleşme uygulama içindir; şirketin IP/VLAN, sunucu ürünü veya erişim politikası kararı değildir.

## Kaynak ve kimlik ilişkisi

Kişi/birim kimlikleri [Organizasyon Şeması](<../../../00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>) ve [Birim Kataloğu](<../../../00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/02 - Birim Kataloğu.md>), oda/masa/donatı kimlikleri [sahne verisi](<../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/ofis-sahnesi.json>) ile doğrulanır. [Üretici](<../../scripts/company-reference.mjs>) bu kaynaklardan referans türetir; ikinci bir elle düzenlenen kadro listesi yoktur.

Kişi ile masanın mevcut kimlik değeri aynı olsa da `personId` ve masa `id` alanları ayrı anlam taşır. Oda kimliği masanın/donatının `roomId` alanıyla eşleşir. Sabit donatılar `fixtures` alanındadır; şematik kabin ve toplantı masası gibi donatılar çalışan BT cihazı sayılmaz. Kullanıcının ekleyeceği cihazlar çalışma zamanı modül durumuna aittir. [Cihaz kimlik sözleşmesi](<device-reference.ts>) `uid`, model ve oda ile isteğe bağlı masa/kişi ilişkisini doğrular; koridor/oda dışı yerleşimde mevcut `roomId: null` anlamını sonlu x/y koordinatlarıyla korur ve böyle bir cihazı odaya bağlı masaya bağlamaz; mevcut kimlikler yeniden numaralanmaz. Korunan örnekteki 20 cihazla bu eşleme sınanır; gerçek kayıt aktarımı APP-06'da yapılacaktır. Cihaz işlemini uygulayan adaptör bu doğrulamayı çağırmalıdır; genel merge işlemi BT cihazı oluşturmaz.

`npm run reference:generate` 44 kişi, 24 birim, 29 oda, 44 masa ve 45 donatıyı eşler; eksik/yinelenen kimlik, kişi adı/birim farkı veya eksik oda ilişkisi hata verir. Onaylı başlangıç sayıları değişirse önce kaynak kararları güncellenmelidir. Üretilmiş `generated/company-reference.json` Git dışındadır; elle değiştirilmez ve geliştirme, tür kontrolü, birim testi ve derleme öncesi yeniden üretilir. Kaynak dosyaların özeti `referenceRevision` değerini belirler. [Tipli erişim](<company-reference.ts>) bu veriyi derleme sırasında kullanır; tarayıcıdan depo belgelerine veya backend'e istek göndermez. Referans henüz arayüze bağlanmadı.

## Mimari tercih

| Seçenek | Sonuç |
| --- | --- |
| Her modülde bağımsız şirket kopyası | İlk kurulum kolaydır; aynı kişinin/cihazın farklı kopyaları ve modüller arası sıfırlama riski oluşur. |
| Tek şirket referansı ve modüllere ayrılmış ortak durum | Ortak kimlikler korunur; her yazma işlemi ilgili modül alanıyla sınırlandırılır. Modüller arası hizmet bağımlılıklarının ayrıca değerlendirilmesi gerekir. |

İkinci seçenek uygulandı. [Çekirdek sözleşme](<company-contract.ts>) arayüzden ve Three.js'ten bağımsızdır. Modüller başlangıçta boş `values` koleksiyonu ve revizyon taşır; alanın ayrıntılı BT modeli ilgili modül görevinde tipli adaptörle eklenecektir. Bu görev bütün BT davranışlarını uygulamaz.

```mermaid
flowchart LR
  A[Yetkili şirket ve sahne kaynakları] --> B[Referans üretimi ve doğrulama]
  B --> C[Sabit şirket referansı]
  C --> D[Modül adaptörü]
  E[Salt okunur ortak durum] --> D
  D --> F[İlgili modülün merge işlemi]
  F --> G[Yeni ortak durum ve işlem sonucu]
  G --> H[Ayrı modül değerlendirmesi]
```

## Okuma ve yazma sahipliği

Her modül sabit referansı ve diğer modüllerin durumunu salt okunur tüketebilir. Yazma işleminin hedefi yalnız kendi alanıdır; başka modül adına değişiklik gerekiyorsa o modülün adaptörüne işlem iletilir. Tablo uygulama sınırını gösterir; BT kuralının son sahibi ilgili modül geliştirilirken ayrıntılandırılacaktır.

| Modül | Yazabildiği alan | Sorumluluk |
| --- | --- | --- |
| Ağ | `modules.network` | Cihaz bağlantısı ve ağ durumu |
| Sistem | `modules.systems` | Sunucu ve hizmet durumu |
| Kimlik | `modules.identity` | Simülasyon kimliği ve grup durumu |
| Güvenlik | `modules.security` | Simülasyon güvenlik/erişim politikası durumu |
| Uygulamalar | `modules.applications` | Eğitim uygulaması hizmet durumu |
| Veri ve yedekleme | `modules.dataBackup` | Simüle veri ve yedek durumu |
| Teşhis | `modules.diagnostics` | Teşhis senaryosu ve kontrol durumu |

`applyModuleAction` yalnız hedef modülün açık `.merge` işlemini kabul eder; desteklenmeyen tür, başka modüle ait işlem, geçersiz veya kopyalanamayan veri değişiklik yapmadan başarısız döner. Payload kopyalanır; çağıran nesneyi sonradan değiştirerek uygulanmış durumu değiştiremez. Diğer modül alanları korunur. Bu uygulama içi sözleşmedir; güvenilmeyen eklentiler için bir güvenlik sandbox'ı değildir. Alanların BT anlamını gelecekteki adaptör doğrular.

İşlem sonucu `ok`, yalnız işlemin uygulanabildiğini belirtir. Öğrenme başarısı ayrı `ModuleEvaluation` ile bildirilir; `createModuleEvaluation` her sonuca değerlendirildiği andaki şirket referansını ve bütün modül revizyonlarını bağlar. `summarizeEvaluation` boş, yanlış modüle ait veya eski bağlama ait sonucu başarı saymaz. `isEvaluationCurrent` bu sürümleri karşılaştırır; başka modül değişirse sonuç güncel kabul edilmez. Yalnız bir modülün testini yenilemek, diğer modüllerin eski sonuçlarını yeniden geçerli yapmaz. Bütün modüllerin örnek değerlendirmelerinin geçmesi, 44 kişinin gerçek son kabulünün tamamlandığı anlamına gelmez.

## Riskler ve devam sınırı

| Risk | Kontrol veya sonraki adım |
| --- | --- |
| Belge biçimi veya sahne ile kadro farklılaşır | Üretici ve kaynak testleri derlemeyi durdurur; kaynakları sessizce düzeltmez. |
| Modül güncellemesi başka alanı kaybettirir | Yedi hedef modül için durum koruma testleri çalışır. |
| Önceki değerlendirme güncel başarı gibi gösterilir | Referans ve modül revizyonları karşılaştırılır; arayüz bağlandığında bu sonuç kullanılmalıdır. |
| Arayüz, kayıt ve gerçek BT davranışı henüz yok | Rehber/kayıt sözleşmesi APP-03.2, sahne APP-04, kayıt APP-06, gerçek BT modülleri APP-07–APP-12 görevlerindedir. |

Sahibi çekirdek/ilgili modül geliştiricisidir; doğrulama [çekirdek testleri](<../../tests/unit/company-contract.test.ts>) ve [kaynak testleri](<../../tests/unit/reference.test.ts>) üzerinden yapılır. Kayıt şeması ve dönüşümleri bu görevde kesinleştirilmedi. Bütün görevlerin durumu [Çalışma Planı](<../../../00 - Kurumsal Yönetim/00 - Çalışma Planı.md>) belgesindedir.
