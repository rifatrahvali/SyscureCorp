# Rehber ve kayıt sözleşmesi

Bu belge [rehber tiplerinin](<guide-contract.ts>) ve [kayıt sözleşmesinin](<../storage/save-contract.ts>) kullanım sınırlarını açıklar. Şirket/modül tiplerinin kaynağı [ortak çekirdek](<../core/README.md>), görevlerin kaynağı [Çalışma Planı](<../../../00 - Kurumsal Yönetim/00 - Çalışma Planı.md>) belgesidir. Buradaki örnekler test verisidir; yayınlanmış ders kataloğu henüz yoktur.

## Öğren ve Uygula adımı

Her adım kimlik, başlık, ilgili BT modülü, tek öğrenme amacı, önkoşul adımları, kavram açıklaması, uygulanacak işlem, beklenen gözlem, hata yardımı ve `checkId` başarı ölçütünü taşır. Katalog kendi revizyonunu taşır; kimlikleri yinelenemez, önkoşulları bulunmalıdır ve bağımlılık döngüsü olamaz.

`createGuideProgress` doğrulanan katalogdaki ilk önkoşulsuz adımı Öğren fazında başlatır. İlerleme aktif adımı, Öğren/Uygula fazını ve tamamlanmış adımların geçmişini taşır. Bilinmeyen adım, yinelenen tamamlanma kaydı veya tamamlanmamış önkoşulla ilerleme kabul edilmez. Serbestçe derslere göz atma ile aktif görevi yürütmenin arayüz ayrımı APP-05'te kurulacaktır.

APP-05.1 ile giriş ekranı (Başla; ilerleme varsa Kaldığım yerden devam et ve açık sıfırlama eylemi) ve aynı panelde Öğren/Uygula fazları arayüze bağlandı. Panel, görev/beklenen sonucu/durumu her fazda gösterir; faz değiştirmek tamamlama üretmez. Katalog oryantasyon adımıyla başlar ([rehber kataloğu](<guide-catalog.ts>)); bu adım BT dersi değildir ve BT tasarım değeri içermez. APP-06.3 ile sınırlı bir ağ dilimi adımı, APP-07.2 ile onu izleyen ağ adımları (44 masa, kablolama, PoE/Wi-Fi, uplink/VLAN, IP/DHCP, paket) eklendi: mevcut motorun değerlendirmesiyle tek cihazdan bütün şirkete büyüyen topoloji kurulur, kalıcı kayıt ile yedekleme APP-06'da kurulmuştur. APP-06.1 ile ilerleme IndexedDB'ye yazılır: [IndexedDB katmanı](<../storage/indexeddb-save.ts>) tek kaydı sıra numarasıyla saklar, açılışta geçerli kaydı yükler; bozuk kayıt veya depolama hatası kullanıcıya bildirilir, başka sekmenin güncellediği kayıtla çakışma açıkça gösterilir ve zorla kaydetme ayrı eylem ister. APP-06.2 ile JSON yedek indir/yükle ([aktarma katmanı](<../storage/save-transfer.ts>)) eklendi: içe aktarma geçici alanda doğrulanır, uygulamadan önce geri dönüş kopyası saklanır ve kayıt atomik yazılır. Eski v2 kaydı ([göç katmanı](<../storage/legacy-migration.ts>)) aynı yoldan yeni kayda dönüşür; eski kayıt yalnız yeni kayıt yazılıp doğrulandıktan sonra silinir. Kayıt profil/adresle sınırlıdır; taşıma JSON yedekle yapılır, arayüz bu sınırı yazar.

APP-05.2 ile paneldeki **Yapılandır** kartı hedef araca (arama kutusu) odaklanır; **Sonucu dene** yalnız Uygula fazında güncel kanıtla tamamlar. Oryantasyon kanıtı [kanıt adaptöründe](<orientation-evidence.ts>) üretilir: Öğren fazında seçim, seçim yokluğu veya kişi/masa dışı seçim tamamlama değildir; hata durumunda neden ve ilk düzeltme eylemi panelde gösterilir. Uygula fazında arama aracı görsel olarak öne çıkar; kart ve sahne açma/kapama rehber bağlamını (adım, faz, tamamlanma geçmişi) korur. Tamamlama yine `completeGuideStep` üzerinden kanıtla olur; düğmeye basmak veya faz değiştirmek tek başına yeterli değildir.

`evaluateGuideStep` ilgili adım ve `checkId` ile eşleşen, doğru modüle ait, başarılı ve güncel şirket/modül revizyon bağlamını taşıyan kanıt ister. Ölçüt kimliği yalnız dış etikette değil, adaptörün ürettiği `CheckEvaluation` sonucunda da taşınır; farklı bir kontrolün başarılı sonucu etiketi değiştirilerek kullanılamaz. Bir düğmeye basmak, işlemin `ok` dönmesi veya Uygula fazına geçmek başarı değildir. Kanıt yoksa sonuç başarısızdır. `completeGuideStep` bu kanıtı geçerli aktif adım ve Uygula fazıyla birlikte kontrol ederek tamamlanma geçmişine ekler; başarısız girişte aynı ilerlemeyi geri verir. Önkoşul kontrolü ilerleme doğrulamasında ayrıca yapılır; arayüz tamamla işlemini bu geçişe bağlamalıdır.

Kaydedilen tamamlanmış adım kimlikleri geçmişi taşır; güncel BT hizmetinin hâlâ çalıştığına dair kanıt sayılmaz. Değerlendirme sonuçları kayıt zarfında başarı kaynağı olarak saklanmaz; devam edildiğinde ilgili adaptör güncel şirket durumundan yeniden değerlendirme üretmelidir. Bu adaptörler ve gerçek içerikler ilgili BT görevlerinde geliştirilecektir.

## Birleşik kayıt

[SaveRecord](<../storage/save-contract.ts>) ilk kayıt sürümüdür: biçim işareti ve sürüm, katalog revizyonu, şirket durumu ve rehber ilerlemesi tek zarfı oluşturur. Şirket referans revizyonu ve yedi modülün revizyon/değer alanları birlikte taşınır. Sabit kadro/oda listesi kayda kopyalanmaz; yetkili kaynaklardan türetilen referansla eşlenir.

| Alternatif | Sonuç |
| --- | --- |
| Şirket ve ilerlemeyi ayrı kayıtlar halinde tutmak | Birinin yazılıp diğerinin yazılamaması, yanlış adımdan devam etme riski yaratır. |
| Tek sürümlü şirket/rehber zarfı | Tek aday bütün olarak doğrulanır; gelecekte IndexedDB işlemi ve JSON yedeği aynı yapıyı kullanabilir. |

İkinci yaklaşım seçildi. `createSaveRecord` doğrulanmış ve kaynak nesneden ayrılmış bir aday üretir; `readSaveRecord` bir JSON metnini veya nesneyi mevcut duruma yazmadan kontrol eder. Sonuç `ok` ise aday kullanılabilir; hata durumunda neden kodu döner. Mevcut kaydı değiştirecek işlem bu katmanda bulunmaz.

JSON dışı değerler (Map, Date, fonksiyon, sınıf örneği, undefined, sonlu olmayan sayılar, döngü ve gizli alanlar) sessizce dönüştürülmez. İşlem ve kayıt katmanı aynı JSON denetimini kullanır; modül değerlerindeki derinlik sınırı da aynı seviyeden ölçülür. Böylece kabul edilen bir JSON işlem yalnız zarf katmanları eklendi diye kaydedilemez duruma gelmez. Biçim/sürüm, zorunlu alanlar, modül adları, negatif/kesirli/geçersiz revizyon, şirket/katalog uyumu ve rehber ilişkileri doğrulanır. Modülün `values` içindeki ayrıntılı BT anlamını ilgili adaptör doğrular; bu genel zarf her BT modülünün gelecekteki şemasını peşinen uygulamaz. Dosya boyutu/kota ve iki sekme çakışması APP-06.1'de ele alınmıştır; atomik yazım IndexedDB işlemi ve sıra denetimiyle sağlanır.

| Girdi | Davranış |
| --- | --- |
| Geçerli mevcut sürüm | Şirket ve rehber korunarak ayrılmış aday döner. |
| Bozuk/eksik veri | `invalid`; mevcut durum değişmez. |
| Bilinmeyen kayıt sürümü | `unsupported-version`; otomatik sürüm düşürme yapılmaz. |
| Farklı şirket kaynağı | `incompatible-reference`; açık kimlik eşlemesi gerekir. |
| Farklı rehber revizyonu | `incompatible-guide`; açık adım eşlemesi gerekir. |
| Eski ham localStorage v2 veya dışa aktarmanın studio alanı | `legacy-needs-migration`; yalnız eski biçim tanınır, yeni kayıt olarak kabul edilmez. |

Bu sürümde geçmiş bir birleşik kayıt şeması bulunmadığından uydurma bir sürüm dönüştürücüsü eklenmedi. Sonraki sürüm geçişi kaynak/hedef sürüm için açık, testli dönüştürücü gerektirir. Eski ağ kaydı için gerçek alan eşleme ve aktarım APP-06.2 ile yapıldı; rehber adımı eski kayıtta bulunmadığı için aktarımda uydurulmadı. Başarılı yeni kayıt doğrulanana kadar özgün veri korunmalıdır. Bu görevde kişisel tarayıcı kaydı okunmadı veya yazılmadı.

## Ağ, servis ve izin sınırı

Ağ ve sistem uzmanlarının salt okunur incelemesi, [BT hizmet kapsamı](<../../../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>) ile aşağıdaki ayrımı doğruladı. Bunlar uygulama sorumluluklarıdır; BT ürün/topoloji/izin değeri seçimi değildir.

| Sonuç | Sorumlu modül ve sınır |
| --- | --- |
| Fiziksel bağlantı, IP/DHCP, paket yolu | Ağ; servis açık veya kullanıcı yetkili sonucu üretmez. |
| Sunucu, DNS ve altyapı servisi durumu | Sistem; ağ yolu, ad çözümleme ve servis kapalı nedenlerini ayırır. |
| Simülasyon kullanıcısı ve grup üyeliği | Kimlik; gerçek uygulama üyeliği veya dış kimlik sağlayıcısı değildir. |
| Ağ erişim politikası ve kaynak izni | Güvenlik; bağlantı sonucundan ve grup bilgisinden ayrı izin kararı verir. Ağ motorundaki paket/ACL uygulama ayrıntısı APP-07/APP-09 adaptörlerinde tek sahiplikle bağlanacaktır. |
| Eğitim uygulamasının hazır/erişilebilir olması | Uygulamalar; ağ, servis ve izin bağımlılıklarını tüketir, diğer modüllere doğrudan yazmaz. |
| Arızanın hangi katmanda olduğu | Teşhis; gözlem ve yönlendirme üretir, düzeltmeyi ilgili modül işlemi üzerinden yapar. |

Servis veya izin dersinde yalnız başarılı ağ kanıtı kabul edilmez. Dosya servisi altyapısı sistemin, kullanıcıya görünen paylaşım/hizmet davranışı ilgili uygulama adaptörünün, grup ve kaynak izinleri kimlik/güvenliğin sorumluluğudur; aynı kural iki modülde çoğaltılmaz. Bu ayrıntılar APP-03'te gerçek BT motoru uygulanmış sayılmaz.

IP/VLAN ve ağ erişim değerleri APP-07.1.2 ile kullanıcı tarafından seçildi ve yetkili BT belgesine kaydedildi; sunucu/servis/DNS kararları APP-08'de, grup/izin/politika beklentileri APP-09'da kullanıcı tarafından seçilecektir. Bilinen onaylı değerler ilgili yetkili belgelerden doğrulanarak kullanılacak; bu sözleşme yeni senaryo değeri atamaz.

## Doğrulama ve devam

[Rehber testleri](<../../tests/unit/guide-contract.test.ts>) adım/önkoşul/faz/kanıt ayrımını, [kayıt testleri](<../../tests/unit/save-contract.test.ts>) JSON gidiş dönüşünü, bozuk/sürümsüz/uyumsuz veri reddini ve mevcut veriyi korumayı sınar. Kanıtlar arayüzden bağımsız bellek testidir; tarayıcıda kalıcı kayıt, gerçek BT labı veya canlı yayın testi değildir.

Rehber paneli ve IndexedDB katmanı bu sözleşmeyle bağlanmıştır (APP-05/APP-06.1). Yedekten dönme, eski kaydın gerçek aktarımı ve bozuk içe aktarmanın mevcut kaydı bozmaması APP-06.2'de ayrıca uçtan uca sınanmalıdır.
