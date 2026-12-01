# DEP-013 - Ağ ve İletişim Altyapısı

**Üst yapı:** [DIR-007 Bilgi Teknolojileri Direktörlüğü](<../DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>). **Uzman:** P041 Merve Kılıç - Ağ ve İletişim Uzmanı; P038'e bağlıdır. [Organizasyon Şeması](<../../00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>).

Departman, 44 çalışma noktası ve ortak alanların bağlantı gereksinimini, veri noktası ile ağ hizmeti bağımlılığını ve güvenli bağlantı sınırlarını belirler. Başlangıçta çalışan ağ veya internet hattı varsayılmaz. İdari İşler'den yerleşim, diğer BT ekiplerinden hizmet ve cihaz gereksinimi alır; fiziksel plan ile teknik tasarım arasındaki uyuşmazlığı kaydeder. Topoloji, cihaz, sağlayıcı, kurulum ve test kullanıcının C04/B/F fazlarındaki kararlarıdır.

## Fiziksel plan ile ağ işi arasındaki sıra

| Aşama | P041'in sorusu ve işi | Başka ekibe devir |
| --- | --- | --- |
| Kullanım ihtiyacı | Hangi masa, ortak alan, toplantı noktası ve teknik varlık bağlantı gerektiriyor? | DEP-010'dan oda/masa taslağı; DEP-011 ve diğer BT ekiplerinden hizmet ihtiyacı |
| Fiziksel uygunluk | Veri noktası, kablo yolu, güç ve cihaz yeri için plan yeterli mi? | Çakışma ve eksik alan DEP-010'a; ekipman talebi DIR-005'e ancak teknik karar sonrası |
| Ağ tasarımı | Kurumsal hizmet ve güvenlik sınırları hangi bağlantıları gerektiriyor? | DEP-012/014 ile hizmet ve erişim sınırı; C04 teknik tasarımına girdi |
| Kurulum/test | Seçilen ortamda bağlantı yapılandırması ve uçtan uca test kanıtı | Henüz yapılmadı; ileride kullanıcı tarafından F fazında yürütülecek |

“44 kişi” sayısı doğrudan 44 veri prizi veya 44 kablosuz istemci kararı değildir. Toplantı alanı, yazıcı, ağ cihazı, olası misafir bağlantısı ve teknik hacim gibi ihtiyaçlar B02'de fiziksel planla birlikte sayılır. Şantiye veya uzak ofis bugün yoktur; varsa ayrı ihtiyaç ve güvenlik değerlendirmesi açılır.

## Kayıt ve çalışma ihtiyaçları

Oda/masa/cihaz konumu, bağlantı ihtiyacı, bağımlı hizmet, tasarım sürümü, test koşulu ve değişiklik nedeni izlenmelidir. P041 için çalışma noktası, çizim ve plan inceleme alanı, gelecekte ağ cihazına güvenli servis erişimi gerekir. Ağ cihazı, hat, IP planı veya tedarik seçimi yapılmış sayılmaz.

**Kayıt çıktısı:** Konum–bağlantı gereksinimi, bağımlılık ve test ihtiyacı. Kesin adet ve konum B02'de belirlenir.

**Dayanak:** [BLS, Computer Network Architects](https://www.bls.gov/ooh/computer-and-information-technology/computer-network-architects.htm), erişim 22.11.2026; ihtiyaca göre ağ planı, yerleşim, test ve belgelemeyi karşılaştırmak için kullanıldı. Ayrıntı C04'te.
