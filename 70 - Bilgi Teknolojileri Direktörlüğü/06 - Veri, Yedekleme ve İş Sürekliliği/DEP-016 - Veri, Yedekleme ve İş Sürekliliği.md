# DEP-016 - Veri, Yedekleme ve İş Sürekliliği

**Üst yapı:** [DIR-007 Bilgi Teknolojileri Direktörlüğü](<../DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>). **Uzman:** P044 Canan Erdem - Veri ve Yedekleme Uzmanı; P038'e bağlıdır. [Organizasyon Şeması](<../../00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>).

Departman, iş birimlerinin hangi veriyi ne kadar kritik gördüğünü ve kayıp/kesintide hangi işin önce döneceğini öğrenir; sistem ve uygulama kapsamıyla eşleştirir. Başlangıçta korunacak kurulu hizmet, yedek veya test edilmiş geri yükleme yoktur. Veri sahibi iş önceliğini ve gerekli saklama koşulunu açıklar; P044 koruma/geri yükleme ihtiyacını teknik gereksinime çevirir. Hedef süre, ürün, kapasite, kurulum ve geri yükleme testi kullanıcı tarafından C07 ve sonraki işlerde kararlaştırılır.

## İş sahibi ile teknik koruma arasındaki devir

| Adım | P044'ün hazırladığı soru/çıktı | Karar sahibi |
| --- | --- | --- |
| Kapsam | Hangi veri ve hizmet hangi iş için gerekli; sahibi kim? | İlgili iş birimi, sistem/uygulama envanteriyle karşılaştırılır |
| Etki | Veri kaybı veya hizmet kesintisi hangi işi durdurur; öncelik ne? | İş sahibi ve P038 yönetim önceliğini belirler |
| Bağımlılık | Verinin hangi uygulama, hesap, ağ ve depolamaya dayandığı | P040/P041/P043 ile teknik bağımlılık incelenir |
| Koruma ihtiyacı | Ne sıklıkta kopya, hangi saklama ve geri yükleme doğrulaması gerekecek? | C07'de kullanıcı teknik seçenek ve ölçüt seçer; hukuk/veri sahibi saklama koşulunu değerlendirir |
| Test/kabul | Geri yüklenen verinin doğru ve kullanılabilir olduğunu kim söyleyecek? | Teknik test P044; işlev kabulü veri/uygulama sahibi |

“Yedek alındı” ile “geri yükleme çalıştı” ayrı kanıttır. Başlangıçta ikisi de gerçekleşmemiştir. Koruma kapsamı ancak veri sahibi, bağımlı hizmet ve kabul yolu belli olunca tasarlanır. Bu ayrım, boş veya yanlış kapsamlı bir yedeği başarı saymayı önler.

## Kuruluş ve günlük işletim

Kuruluşta kritik veri ve hizmet listesi hazırlanır; hukuki saklama gereksinimi ayrıca incelenir. Sistemler açıldıktan sonra seçilen koruma işinin durumu, başarısız iş, kapasite ve geri yükleme testi izlenir; sorun P040/P043 ve P038'e aktarılır. Kesintide iş önceliğine göre geri dönüş, yalnız kullanıcı tarafından seçilmiş kontrollü ortam ve kanıtlı süreçte yapılır. Ürün, süre, kapasite ve lokasyon henüz kararlaştırılmadı.

**Ofis/BT girdisi:** P044 için çalışma noktası, verinin iş sahipleriyle değerlendirilmesi için görüşme alanı, ileride yedekleme ortamının fiziksel güvenlik/güç/bağlantı gereksinimi B/C fazlarına girdidir. Koruma kayıtları ve test kanıtlarının erişimi görev ölçüsünde sınırlandırılır.

**Kayıt çıktısı:** Veri sahibi, iş önceliği, bağımlı hizmet, koruma ve test gereksinimi. Yer B, teknik seçim ve yetki C fazında.

**Dayanak:** [NIST, Cybersecurity Framework 2.0](https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20), erişim 22.11.2026; koruma ve kurtarma sonuçlarının birlikte ele alınması için çerçeve. Ayrıntı C07'de.

Ek dayanak: [NIST SP 800-34 Rev. 1, Contingency Planning Guide](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final), erişim 22.11.2026; iş etkisi, yedekleme, kurtarma ve test ilişkisi için. Şirkete özgü hedefler C07'de belirlenecek.
