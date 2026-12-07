# 01 - Ağ Departmanı ve Temel Kavramlar

**Son güncelleme:** 07.12.2026
**İlgili birim:** [DEP-013 - Ağ ve İletişim Altyapısı](<../../03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>)
**Kapsam belgesi:** [00 - BT Hizmet Kapsamı ve Öncelik Sırası](<../00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>)

Bu rehber, Aşama 4 Tur 1 kapsamında Katman 1 (Ağ ve Bağlantı Altyapısı) tasarımına temel oluşturmak amacıyla iki düzeyde hazırlanmıştır: önce günlük operasyon ve kavramsal temel, ardından ileri düzey teknik başvuru eki yer alır.

---

## Bölüm 1 - Temel Anlatım (Modül 1A)

### Gerçek bir şirkette Ağ ve İletişim Altyapısı departmanı ne iş yapar?

Bir şirkette ağ ekibi yalnızca "kablo çeken ve Wi-Fi açan" ekip değildir; şirket içindeki tüm birimlerin birbirine ve sunuculara güvenli, kesintisiz ve izlenebilir biçimde ulaşmasını sağlayan omurgayı yönetir. Başlıca dört sorumluluk alanı vardır:

1. **Kuruluş ve fiziksel altyapı:** Hangi odada kaç veri prizi gerektiği, kabloların koridorlardan sistem odasına nasıl taşınacağı, kablosuz erişim noktalarının (AP) kapsama alanı ve sistem odasındaki kabin yerleşimi planlanır. SyscureCorp içinde bu görev [P041 Merve Kılıç](<../../03 - Ağ ve İletişim Altyapısı/P041 - Merve Kılıç.md>) rolüyle [DEP-010 - İdari İşler](<../../../60 - İnsan Kaynakları ve İdari İşler Direktörlüğü/02 - İdari İşler/DEP-010 - İdari İşler.md>) ve [Ofis Yerleşimi](<../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>) planıyla birlikte yürütülür. (Görev ve sınırların tek kaynağı ilgili birim ve personel dosyalarıdır.)
2. **Değişiklik, bölümlendirme (VLAN) ve erişim sınırları:** Tüm bölümleri aynı düz ağa koymak yerine finans, insan kaynakları, teknik ekipler, sunucular ve misafirleri mantıksal ağlara ayırır; katmanlar arası geçiş kurallarını belirler.
3. **İzleme ve kapasite yönetimi:** Ağ trafiğini, bağlantı kopmalarını ve bant genişliği darboğazlarını izler. Örneğin büyük CAD/BIM dosyalarıyla çalışan [DEP-001 - Mimarlık ve Tasarım](<../../../10 - Teknik Operasyonlar Direktörlüğü/01 - Mimarlık ve Tasarım/DEP-001 - Mimarlık ve Tasarım.md>) gibi birimlerin hız ihtiyacını standart ofis trafiğinden ayırır.
4. **Sistematik arıza giderme:** Bir kullanıcı "internet yok" veya "dosyaya erişemiyorum" dediğinde tahmin yürütmek yerine fiziksel kablodan uygulamaya doğru katmanlı kontrol uygular.

### OSI 7 Katman ve TCP/IP 4 Katman modeli

Ağ iletişiminin tek bir dev kutu gibi değil, birbirinden ayrılabilir katmanlar halinde çalışmasının nedeni arıza tespitini kolaylaştırmak ve donanım/yazılım değişimini bağımsız kılmaktır. Kuramsal başvuruda **OSI (7 katman)**, gerçek cihazlarda ve internette ise **TCP/IP (4 katman)** modeli kullanılır.

SyscureCorp üzerinden örnek akış: [DEP-007 - Finans ve Muhasebe](<../../../40 - Mali İşler Direktörlüğü/01 - Finans ve Muhasebe/DEP-007 - Finans ve Muhasebe.md>) odasındaki [P026 Özge Tekin](<../../../40 - Mali İşler Direktörlüğü/01 - Finans ve Muhasebe/P026 - Özge Tekin.md>) bilgisayarından sistem odasındaki sunucuya bir mali kayıt açma isteği gönderdiğinde:

- **Katman 7-5 (Uygulama, Sunum, Oturum / TCP/IP Uygulama):** Tarayıcı veya kurumsal istemci `HTTPS` isteğini oluşturur ve şifreler (`TLS`).
- **Katman 4 (Taşıma):** Veri güvenilir biçimde ulaşsın diye `TCP` segmentine bölünür ve hedef port (ör. `443`) eklenir.
- **Katman 3 (Ağ / TCP/IP İnternet):** Kaynak ve hedef `IP` adresleri eklenerek pakete dönüşür; farklı ağlar arası yönlendirme (Router/Firewall) bu katmana bakar.
- **Katman 2 (Veri Bağı / Ağ Erişimi):** Aynı yerel ağdaki bir sonraki cihaza ulaşmak için `MAC` adresi ve `VLAN` etiketi eklenir; Switch bu katmanda çalışır.
- **Katman 1 (Fiziksel):** Çerçeve elektrik sinyallerine veya radyo dalgalarına dönüşerek masa prizinden `PERSONEL KORİDORU` üzerindeki Cat6 kablo ile `Sistem odası` Kabin 1'e ulaşır.

![OSI 7 Katman ve SyscureCorp Veri Akışı](<gorseller/01a-osi-katmanlari.svg>)

### Temel ayrımlar: MAC vs. IP ve Switch vs. Router/Firewall

Yeni başlayanların en sık karıştırdığı iki konu **adres türü** ile **cihaz görevidir**:

| Kavram / Cihaz | Katman | Adres / Kimlik | Görev kapsamı | SyscureCorp örneği |
| --- | --- | --- | --- | --- |
| **MAC ve Switch** | Katman 2 (Veri Bağı) | Ağ kartına fabrikada yazılan kalıcı fiziksel adres (`AA:BB:CC:...`) | **Aynı yerel ağ (VLAN)** içindeki cihazları doğrudan birbirine iletir; ağ dışına yönlendirme yapmaz. | [P004 Ayşe Demir](<../../../10 - Teknik Operasyonlar Direktörlüğü/01 - Mimarlık ve Tasarım/P004 - Ayşe Demir.md>) ile [P005 Ece Yılmaz](<../../../10 - Teknik Operasyonlar Direktörlüğü/01 - Mimarlık ve Tasarım/P005 - Ece Yılmaz.md>) ([DEP-001 - Mimarlık ve Tasarım](<../../../10 - Teknik Operasyonlar Direktörlüğü/01 - Mimarlık ve Tasarım/DEP-001 - Mimarlık ve Tasarım.md>)) arası dosya aktarımı Kabin 1 Switch üzerinden MAC tablosuyla doğrudan geçer. |
| **IP ve Router / Firewall** | Katman 3 (Ağ) | Mantıksal ağ adresi (ör. `10.10.20.15`) | **Farklı ağlar (VLAN'lar)** veya internet arası trafiği yönlendirir ve güvenlik kurallarıyla denetler. | [DEP-007 - Finans ve Muhasebe](<../../../40 - Mali İşler Direktörlüğü/01 - Finans ve Muhasebe/DEP-007 - Finans ve Muhasebe.md>) ağından Kabin 2 sunucu ağına geçiş Firewall kuralıyla izinli iken, misafir kablosuz ağından finans ağına geçiş **engellenir (Deny)**. |

![Katman 2 Switch ve Katman 3 Router/Firewall Karşılaştırması](<gorseller/01a-switch-router-akisi.svg>)

### Pratik kontrol senaryoları

1. **Senaryo A - Fiziksel kopma (Katman 1):** [P004 Ayşe Demir](<../../../10 - Teknik Operasyonlar Direktörlüğü/01 - Mimarlık ve Tasarım/P004 - Ayşe Demir.md>) bilgisayarında "Ağ kablosu takılı değil" uyarısı görüyor; aynı odadaki diğer bilgisayarlar sorunsuz çalışıyor.
   - *Teşhis:* Katman 1 (Fiziksel) arızasıdır. IP veya DNS ayarını kurcalamadan önce bilgisayarın RJ45 kablosu, duvar prizi ve Kabin 1 patch panel portu kontrol edilir.
2. **Senaryo B - Ağlar arası erişim / ağ geçidi sorunu (Katman 3):** [P005 Ece Yılmaz](<../../../10 - Teknik Operasyonlar Direktörlüğü/01 - Mimarlık ve Tasarım/P005 - Ece Yılmaz.md>) aynı odadaki [P004 Ayşe Demir](<../../../10 - Teknik Operasyonlar Direktörlüğü/01 - Mimarlık ve Tasarım/P004 - Ayşe Demir.md>) bilgisayarına erişebiliyor fakat Kabin 2'deki sunucuya veya internete çıkamıyor.
   - *Teşhis:* Aynı VLAN içi Katman 2 (Switch) iletişimi çalıştığı için kablo ve Switch sağlamdır. Sorun Katman 3 (varsayılan ağ geçidi / Default Gateway, yönlendirme veya Firewall kuralı) düzeyindedir.

---

## Bölüm 2 - Derin Teknik Ek (İleri Düzey Başvuru)

Bu bölüm, temel kavramların protokol, çerçeve ve komut düzeyindeki teknik ayrıntılarını içerir.

### 1. Sarma (Encapsulation), Açma (Decapsulation) ve Ethernet II çerçevesi

Bir veri paketi göndericiden çıkarken her katman kendi başlığını (**Header**) ekler (**Sarma / Encapsulation**); alıcıda ise alttan üste doğru her katman kendi başlığını okuyup çıkarır (**Açma / Decapsulation**):

- **Uygulama katmanı:** `Veri (Data)`
- **Katman 4 (Taşıma):** `Segment` (TCP) veya `Datagram` (UDP)
- **Katman 3 (Ağ):** `Paket (Packet)` - kaynak/hedef IP başlığı eklenir
- **Katman 2 (Veri Bağı):** `Çerçeve (Frame)` - kaynak/hedef MAC ve hata denetimi eklenir
- **Katman 1 (Fiziksel):** `Bitler (Bits)` - kablo veya havadaki sinyal

Kablolu kurumsal ağlarda kullanılan **Ethernet II çerçeve yapısı** şu alanlardan oluşur (standart yük sınırı **MTU = 1500 byte**):

`| Hedef MAC (6 B) | Kaynak MAC (6 B) | EtherType (2 B) | Yük / IP Paketi (46-1500 B) | FCS Hata Denetimi (4 B) |`

- `EtherType` alanı içindeki yükün türünü bildirir (ör. `0x0800` = IPv4, `0x0806` = ARP, `0x8100` = 802.1Q VLAN etiketi).
- Switch bu `802.1Q` etiketine bakarak çerçeveyi yalnız ilgili VLAN portlarına gönderir; sonundaki `FCS` bozuk çerçevelerin sessizce düşürülmesini sağlar.

### 2. ARP (Address Resolution Protocol) nasıl çalışır?

Bir bilgisayar aynı ağdaki başka bir cihaza veya kendi varsayılan ağ geçidine (Gateway) paket yollarken hedef **IP** adresini bilir ancak Katman 2 çerçevesini oluşturmak için hedef **MAC** adresine de ihtiyaç duyar.

1. Gönderici kendi **ARP önbelleğine** bakar; kayıt yoksa tüm yerel ağa (VLAN içine) **ARP Request** yayını (**Broadcast** - hedef MAC `FF:FF:FF:FF:FF:FF`) gönderir: *"10.10.20.1 IP'si kimdeyse MAC adresini bildirsin."*
2. Switch bu Broadcast çerçevesini aynı VLAN'daki tüm portlara iletir.
3. Yalnızca `10.10.20.1` IP'sine sahip cihaz (ör. Firewall/Gateway arayüzü) kendi MAC adresini içeren tekil (**Unicast**) bir **ARP Reply** ile yanıt verir.
4. Gönderici bu eşleşmeyi ARP tablosuna belirli bir süre için kaydeder ve iletişimi başlatır.

### 3. TCP vs. UDP, 3-Yönlü El Sıkışma ve yaygın kurumsal portlar

| Özellik | TCP (Transmission Control Protocol) | UDP (User Datagram Protocol) |
| --- | --- | --- |
| **Bağlantı modeli** | Bağlantı yönelimli (önce oturum açar, teslimatı doğrular) | Bağlantısız (doğrudan gönderir, onay beklemez) |
| **Güvenilirlik ve sıra** | Kayıp paketi yeniden ister, sırayı garanti eder | Hızlı ve düşük gecikmelidir; kayıp telafisini uygulamaya bırakır |
| **Kullanım örneği** | Dosya paylaşımı, web arayüzü, veritabanı, e-posta | DNS sorgusu, ses/görüntü (VoIP), zaman eşitleme, DHCP |

**TCP 3-Yönlü El Sıkışma (3-Way Handshake):** Her güvenilir TCP bağlantısı veri akışından önce üç adımda kurulur:
1. İstemci -> Sunucu: **`SYN`** (Bağlantı başlatma isteği ve başlangıç sıra numarası)
2. Sunucu -> İstemci: **`SYN-ACK`** (İsteği aldım, kabul ediyorum ve kendi sıra numaram)
3. İstemci -> Sunucu: **`ACK`** (Onayladım, veri aktarımı başlayabilir)

**Kurumsal ağ tasarımında sık karşılaşılan portlar:**

| Port | Protokol | Hizmet | SyscureCorp kullanım alanı |
| --- | --- | --- | --- |
| `53` | UDP / TCP | DNS | İsimden IP çözümleme (iç sunucular ve internet) |
| `67 / 68` | UDP | DHCP | İstemcilere otomatik IP, maske, ağ geçidi ve DNS dağıtımı |
| `80 / 443` | TCP | HTTP / HTTPS | Web uygulamaları ve şifreli yönetim arayüzleri |
| `445` | TCP | SMB | Ortak dosya sunucusu ve mimarlık/mühendislik proje paylaşımları |
| `123` | UDP | NTP | Sunucu, ağ cihazı ve log saatlerinin senkronizasyonu |
| `22` | TCP | SSH | Ağ cihazları ve Linux sunuculara güvenli uzaktan yönetim |
| `389 / 636` | TCP | LDAP / LDAPS | Merkezi dizin ve kimlik doğrulama sorguları |

### 4. Aşağıdan Yukarı (Bottom-Up) Arıza Giderme Komut Kutusu

Bir ağ uzmanı sorun çözerken her katmanda aşağıdaki standart komutlarla doğrulama yapar:

| Katman | Kontrol amacı | Örnek komutlar (Linux / macOS / Switch CLI) |
| --- | --- | --- |
| **Katman 1-2 (Fiziksel / Veri Bağı)** | Arayüz bağlı mı, hız/duplex doğru mu, MAC öğrenilmiş mi, ARP çözülüyor mu? | `ip link` / `ifconfig`, Switch CLI: `show interfaces`, `show mac-address-table`, istemcide `arp -a` |
| **Katman 3 (Ağ)** | Cihaz geçerli IP ve alt ağ maskesi almış mı, yönlendirme tablosu doğru mu, hedefe yol var mı? | `ip addr`, `ip route` / `netstat -rn`, `ping <hedef-ip>`, `traceroute <hedef-ip>` |
| **Katman 4 (Taşıma)** | Sunucuda ilgili port dinleniyor mu, Firewall bu TCP portuna izin veriyor mu? | `ss -tuln` (veya `lsof -i`), `nc -zv <hedef-ip> <port>` |
| **Katman 6-7 (Sunum / Uygulama)** | TLS sertifikası geçerli mi, DNS doğru IP döndürüyor mu, HTTP/HTTPS yanıtı geliyor mu? | `openssl s_client -connect <alan>:<port>`, `dig <alan>`, `nslookup <alan>`, `curl -I <url>` |

---

## Sıradaki modüller

Bu rehber Tur 1 kapsamındaki öğrenme dizisinin ilk modülüdür. **Modül 1B (IP Adresleme, Alt Ağlara Bölme ve SyscureCorp VLAN Tasarımı)** ile **Modül 1C (DNS, DHCP, Firewall Kuralları ve Fiziksel Topoloji)** bir sonraki adımda bu rehbere eklenecek veya ayrı modül rehberleri olarak bağlanacaktır.
