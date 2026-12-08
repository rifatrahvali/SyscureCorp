# SyscureCorp - Çalışma Planı

**Son güncelleme:** 08.12.2026
**Plan sürümü:** 1 - Sıfırdan uygulama geliştirme ve yayın.

## Projenin amacı

Amaç, sınırlar ve seçilen teknolojilerin tek kaynağı [Proje Kapsamı](<00 - Proje Kapsamı.md>) belgesidir. Bu dosya, yeni uygulamanın başlangıçtan ücretsiz web yayınına kadar görev ve alt görevlerinin tek takip listesidir.

“Sıfırdan” yeni uygulama kod tabanını ve yapılacaklar sırasını ifade eder. Onaylı şirket, personel, yerleşim ve mevcut 3B ofis korunacak kaynaklardır; önceki prototipin tamamlanmış olması yeni görevlerin tamamlandığı anlamına gelmez.

## Şimdiki hedef

Temel alt ajan talimatlarının değerlendirilmesi ve geliştirilmesi tamamlandı. İş akışı [Ajan ve Skill Rehberi](<Ajan ve Skill Rehberi/README.md>) üzerinden yürütülür; ilk uygulama görevi **APP-01.1 - Korunacak kaynakları ve aktarımı kesinleştir** olacaktır. Uygulama görevleri başlatılmadı, yayın yapılmadı.

## Durum

- **Plan:** Keşif, mimari, sistem/BT, QA ve proje yönetimi girdileriyle hazırlandı; bağımsız doğrulama tamamlandı. 15 iş paketi, 31 ana görev ve 93 alt görev olmak üzere 124 açık kutu vardır.
- **Yeni uygulama:** Başlanmadı. Bütün uygulama kutuları açık; eski prototip sonuçları yeni uygulama başarısı sayılmaz.
- **Temel alt ajanlar:** Keşif, uygulama ve doğrulama talimatlarına görev sözleşmesi, skill/uzman seçimi, dosya sınırı, kanıt ve devir kuralları eklendi. Model ve oturum izin ayarları korundu; yeni tanımlarla çalışma zamanı denemesi yapılmadı.
- **Kaynak:** Şirket/ofis belgeleri, sahne verisi ve çalışan prototip yeni uygulamanın aktarım kaynaklarıdır.
- **Yayın:** Cloudflare hesabı ve ücretsiz plan erişimi kontrol edilmedi. Yayın URL'si, başarılı yapı sürümü ve geri dönüş sürümü henüz yok.

## Sabit kararlar

- Teknoloji ve kayıt kararları [Proje Kapsamı - Seçilen uygulama yapısı](<00 - Proje Kapsamı.md#seçilen-uygulama-yapısı>) bölümündedir; burada ikinci teknoloji tablosu tutulmaz.
- Mevcut şirket ve 3B ofis, Öğren ve Uygula boyunca aynı biriken simülasyonu oluşturur. Son kabul bütün çalışanların ihtiyaçlarına uygun hizmet sonuçlarını kapsar.
- BT tasarım değerlerini kullanıcı seçer. Uzmanlar seçenek, öneri ve sınama ölçütü sunar; bu plandaki iş sırası VLAN, IP aralığı veya ürün kararı değildir.
- İlgili görevde kullanıcı seçimi kaydedilmeden teknik senaryo değeri kesinleştirilmez. Daha önce onaylanmış değerler kaynağı doğrulanarak kullanılır; aynı karar yeniden sorulmaz.
- Uygulamanın simüle ettiği ağ/sunucu hizmetleri ile uygulamayı yayımlayan statik hosting ayrıdır. Tarayıcı simülasyonu gerçek BT altyapısı veya kontrollü lab sonucu sayılmaz.
- Mevcut kaynak ve kayıtlar, karşılıkları doğrulanmadan silinmez. Ajanlar, skill dosyaları ve şirket belgeleri temizlik gerekçesiyle topluca kaldırılmaz.

## Görevleri takip etme yöntemi

1. `[ ]` yapılacak, `[x]` doğrulanmış ve bitmiş demektir. Devam eden tek alt görev **Şimdiki hedef** ve **Aktif devir notu** içinde belirtilir; yeni iş ayrı listeye taşınmaz.
2. Görev kimlikleri kalıcıdır. Üst görev, alt görevlerinin tamamı ve bölümün bitiş ölçütü doğrulanmadan işaretlenmez.
3. Bir teslimden sonra ilgili kutular, kanıt bağlantısı, son güncelleme ve devir notu birlikte güncellenir. Başarısız kontrol görevi açık bırakır; bulgu ilgili görev altında tutulur.
4. Her görev için kodu, test çıktısı veya tarayıcı gözlemini gösteren kısa kanıt eklenir. Kanıt: dosya/commit, çalıştırılan kontrol, sonuç ve sınır; çalıştırılmayan kontrol ayrıca yazılır.
5. Ajan seçimi [Ajan ve Skill Rehberi](<Ajan ve Skill Rehberi/README.md>) üzerinden yapılır. Paralel işler ayrı dosyalarda yürür; ortak sözleşme değişikliklerini ve bu planı yalnız ana ajan günceller.
6. Efor büyüklükleri göreli tahmindir: **Küçük** sınırlı tek sorumluluk, **Orta** birkaç bağlı bileşen, **Büyük** birden çok akış/modül. İlk çalışan uçtan uca dilim görülmeden takvim veya kesin yayın tarihi verilmez.
7. Her bölümün **Bitiş ölçütü** o bölümün kalite kapısıdır; başarısız kapı bağımlı teslimi tamamlanmış saydırmaz. Sorumlu ve bağımlılıklar aşağıdaki tabloda, ilerleme kutularda, doğrulayıcı ve kanıt bölüm sonunda tutulur.

## Aşamalar

Bölüm sahibi işi yürütür; QA/doğrulayıcı teslimi bağımsız kontrol eder. Bağımlılığı geçmeyen işin sözleşmeden bağımsız içerik taslağı hazırlanabilir; çalışan entegrasyonu bitmiş sayılmaz.

| Sıra | İş paketi | Önkoşul | Sorumlu uzmanlık | Efor |
| --- | --- | --- | --- | --- |
| APP-01 | Kaynak koruma ve başlangıç envanteri | Yok | Keşif, ana ajan | Küçük |
| APP-02 | Yeni proje ve geliştirme kontrolleri | APP-01 | Frontend, DevOps | Orta |
| APP-03 | Ortak şirket ve modül sözleşmesi | APP-02 | Mimari, BT uzmanları | Büyük |
| APP-04 | Mevcut 3B ofisin aktarılması | APP-03 | Frontend, UX | Büyük |
| APP-05 | Rehber ve sade ekran akışı | APP-03, APP-04 | UX, frontend | Büyük |
| APP-06 | Yerel kayıt, devam ve yedekleme | APP-03, APP-05 | Frontend, QA | Büyük |
| APP-07 | Ağ ve iletişim modülü | APP-04, APP-05, APP-06 | Ağ mühendisi | Büyük |
| APP-08 | Sistem ve sunucu modülü | APP-07 | Sistem mühendisi | Büyük |
| APP-09 | Kimlik, erişim ve güvenlik modülü | APP-07, APP-08 | IAM, güvenlik | Büyük |
| APP-10 | Kurumsal uygulamalar modülü | APP-08, APP-09 | Kurumsal uygulamalar | Orta |
| APP-11 | Veri, yedekleme ve süreklilik modülü | APP-09, APP-10 | Veri, felaket kurtarma | Büyük |
| APP-12 | Son kullanıcı ve arıza teşhisi modülü | APP-07 - APP-11 | Son kullanıcı hizmetleri | Orta |
| APP-13 | Tam şirket entegrasyonu ve kalite | APP-06 - APP-12 | QA, UX, güvenlik | Büyük |
| APP-14 | Statik paket ve yayın önizlemesi | APP-13 | DevOps, QA | Orta |
| APP-15 | Genel yayın, geri dönüş ve son temizlik | APP-14 | Ana ajan, DevOps, QA | Orta |

### Kilometre taşları

| Kapı | Geçildiğinde elde edilen sonuç | Görev aralığı | Durum |
| --- | --- | --- | --- |
| M0 | Kaynaklar ve geri dönüş noktası korundu | APP-01 | Bekliyor |
| M1 | Yeni uygulama, şirket sözleşmesi ve 3B ofis çalışıyor | APP-02 - APP-04 | Bekliyor |
| M2 | İlk görev, bağlantı, yerel devam ve JSON yedeği uçtan uca çalışıyor | APP-05, APP-06.3 | Bekliyor |
| M3 | Bütün BT bölümleri ortak şirket durumuna bağlandı | APP-07 - APP-12 | Bekliyor |
| M4 | 44 kişinin bütünleşik kabulü ve kalite kontrolleri geçti | APP-13 | Bekliyor |
| M5 | Tam yayın adayı ücretsiz önizlemede doğrulandı | APP-14 | Bekliyor |
| M6 | Kalıcı genel yayın, geri dönüş ve son temizlik doğrulandı | APP-15 | Bekliyor |

M2'de isteğe bağlı erken önizleme yalnız çalışan küçük dilimi gösterir; ürün tamamlandı sayılmaz. M5 ve M6 için bütün BT bölümleri, 44 kişinin kabulü ve kalite kapıları zorunludur.

### APP-01 - Kaynak koruma ve başlangıç envanteri

- [ ] **APP-01.1 - Korunacak kaynakları ve aktarımı kesinleştir.**
  - [ ] APP-01.1.1 - [Şirket Profili](<01 - Şirket ve Organizasyon/00 - Şirket Profili.md>), [Organizasyon Şeması](<01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>) ve [Birim Kataloğu](<01 - Şirket ve Organizasyon/02 - Birim Kataloğu.md>) ile 44 kişi ve kalıcı kimlikleri doğrula.
  - [ ] APP-01.1.2 - [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>), [sahne verisi](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/ofis-sahnesi.json>) ve [mevcut prototip](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) için korunacak/taşınacak parçaları kaydet.
  - [ ] APP-01.1.3 - Mevcut localStorage kayıt biçimini ve JSON dışa aktarmayı örnek kayıtla belgeleyip geçiş test verisini güvenli biçimde hazırla; kişisel tarayıcı kaydını silme.
- [ ] **APP-01.2 - Yeni çalışma alanını ve temizlik sınırını hazırla.**
  - [ ] APP-01.2.1 - Kaynak commit'i geri dönüş noktası olarak kaydet ve yeni uygulama klasörünü belirle; eski prototipin yolunu ilk aşamada değiştirme.
  - [ ] APP-01.2.2 - Yeniden kullanılacak görsel/kütüphane lisanslarını, belge bağlantılarını ve taşınan dosyaların kaynaklarını çıkar.
  - [ ] APP-01.2.3 - Eski dosyalar için koru/aktar/sonra kaldır listesi oluştur; silmeyi eşdeğerlik doğrulandıktan sonraki APP-15.2 aşamasına bağla.

**Bitiş ölçütü:** Yeni çalışma alanı ve kaynak listesi belli; şirket/ofis verisi ve mevcut kayıtlar kayıpsız korunuyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-02 - Yeni proje ve geliştirme kontrolleri

- [ ] **APP-02.1 - Seçilen araçlarla yeni uygulama iskeletini kur.**
  - [ ] APP-02.1.1 - Paket bildirimi, kilit dosyası ve desteklenen geliştirme ortamını oluştur; kurulum/çalıştırma komutlarını yaz.
  - [ ] APP-02.1.2 - Arayüz, ortak çekirdek, 3B sahne, rehber, kayıt ve BT modülleri için sorumluluklara göre klasörleri ayır.
  - [ ] APP-02.1.3 - Giriş ekranını ve yerel geliştirme sunucusunu çalıştır; statik üretim çıktısının da açıldığını kontrol et.
- [ ] **APP-02.2 - Tekrarlanabilir doğrulama hattını kur.**
  - [ ] APP-02.2.1 - Tür, lint ve üretim derlemesi komutlarını ekle; temiz kurulumda çalıştır.
  - [ ] APP-02.2.2 - Simülasyon kuralları için birim, kullanıcı akışı için tarayıcı test altyapısını kur; küçük bir gerçek davranışla doğrula.
  - [ ] APP-02.2.3 - Bu kontrolleri ücretsiz kota içinde çalışacak CI işine bağla; başarısız kontrolde yayın adımını durdur.

**Bitiş ölçütü:** Temiz kurulumdan aynı statik çıktı üretilebiliyor; tür/lint/test/derleme komutları çalışıyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-03 - Ortak şirket ve modül sözleşmesi

- [ ] **APP-03.1 - Tek şirket durumunu ve modül sınırlarını tanımla.**
  - [ ] APP-03.1.1 - Kişi/oda/masa/cihaz kimliklerini kaynak belgelerle eşleştir; şirket referans verisiyle değişen simülasyon verisini ayır.
  - [ ] APP-03.1.2 - Ağ, sistem, kimlik, güvenlik, uygulama, veri/yedekleme ve teşhis durumlarını ayrı alanlarda tut; her modülün okuma/yazma sahipliğini yaz.
  - [ ] APP-03.1.3 - Ortak eylem, sonuç ve değerlendirme sözleşmesini kur; bir modülün başka modülü sıfırlamadığını test et.
- [ ] **APP-03.2 - Rehber ve kayıt sözleşmesini kur.**
  - [ ] APP-03.2.1 - Rehber adımına amaç, önkoşul, açıklama, işlem, beklenen sonuç, hata yardımı ve başarı ölçütü alanlarını tanımla.
  - [ ] APP-03.2.2 - Şirket durumu, rehber adımı/fazı ve kayıt sürümünü birlikte taşıyan veri şemasını ve dönüştürme kurallarını belirle.
  - [ ] APP-03.2.3 - Ağ erişimi, sunucu hizmeti ve izin kararı arasındaki sınırı uzmanlarla incele; BT tasarım değerleri için kullanıcı karar noktalarını kaydet.

**Bitiş ölçütü:** Ortak tipler ve sınır testleri var; sözleşme örnek modül/adaptör testleriyle arayüzden bağımsız doğrulandı. Bütün gerçek BT modüllerinin tamamlanması bu kapının önkoşulu değildir.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-04 - Mevcut 3B ofisin aktarılması

- [ ] **APP-04.1 - Onaylı ofisi yeni uygulamaya taşı.**
  - [ ] APP-04.1.1 - Oda, masa, personel ve sistem odası verisini tek kaynaktan yükle; 44 kişiyi sahnede kaynak kimlikleriyle doğrula.
  - [ ] APP-04.1.2 - Sahne çizimi, kamera ve seçim davranışını ortak şirket durumundan ayır; açma/kapatmada kaynakları temizle.
  - [ ] APP-04.1.3 - Eski ve yeni sahneyi aynı açıdan karşılaştır; oda/masa seçimlerini ve mevcut görünüm kararlarını doğrula.
- [ ] **APP-04.2 - Sahneye erişimi ve hata durumlarını tamamla.**
  - [ ] APP-04.2.1 - Etiketler yanında kişi/birim/oda araması kur; sonuca odaklanırken aktif rehber adımını koru.
  - [ ] APP-04.2.2 - Seçilen öğenin kısa kartını ve Göreve dön eylemini kur; kart kapatılınca yanlış seçim veya kayıt değişikliği oluşmasın.
  - [ ] APP-04.2.3 - Yükleniyor, eksik dosya, WebGL desteklenmiyor ve sahne kaybı durumlarını anlaşılır geri bildirimle ele al.

**Bitiş ölçütü:** Onaylı ofis korunuyor; arama, kamera ve seçim çalışıyor; sahne hatası sessiz boş ekran oluşturmuyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-05 - Rehber ve sade ekran akışı

- [ ] **APP-05.1 - Rehber merkezli arayüzü uygula.**
  - [ ] APP-05.1.1 - Başla ve kayıt varsa Kaldığım yerden devam et girişini, bölüm/adım bilgisini tasarla; mevcut kayıtta yeni başlangıç/sıfırlama için yedekleme ve açık kullanıcı eylemi belirle.
  - [ ] APP-05.1.2 - Öğren ve Uygula fazlarını aynı panelde kur; görev, beklenen sonuç ve durum her adımda görünür olsun.
  - [ ] APP-05.1.3 - Ayrı Ofis/Ayarlar/Ağ testi sekmelerindeki işlevleri görev içi araçlara taşı; gereksiz ana menü girişlerini kaldır.
- [ ] **APP-05.2 - Görevden işlemi ve sonucunu yönet.**
  - [ ] APP-05.2.1 - Yapılandır ve Sonucu dene kartlarını ilgili hedefe bağla; aç/kapat/yeniden aç aynı rehber bağlamını korusun.
  - [ ] APP-05.2.2 - Aktif adıma uygun araçları öne çıkar; hata durumunda neden ve ilk düzeltme eylemini göster.
  - [ ] APP-05.2.3 - Dersleri gezmek ile tamamlamak arasını ayır; önkoşulsuz/boş durumda yanlış başarı oluşmadığını test et.

**Bitiş ölçütü:** Kullanıcı tek panelden ne öğreneceğini, ne yapacağını ve sonucu görebiliyor; arama/ayar/test rehberden koparmıyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-06 - Yerel kayıt, devam ve yedekleme

- [ ] **APP-06.1 - Birleşik yerel kayıt ve devamı uygula.**
  - [ ] APP-06.1.1 - IndexedDB kayıt katmanını sürümlü şemayla kur; şirket durumu ve rehber ilerlemesini tutarlı tek kayıt olarak yaz.
  - [ ] APP-06.1.2 - Sayfa yenileme ve tarayıcıyı yeniden açmada adım/faz/cihaz/bağlantı/ayarların geri geldiğini test et.
  - [ ] APP-06.1.3 - Depolama reddi, kota, kayıt hatası ve iki açık sekme çakışmasını ele al; kullanıcıya kaydedilmedi durumunu göster.
- [ ] **APP-06.2 - Yedekleme ve eski kayıt geçişini uygula.**
  - [ ] APP-06.2.1 - JSON indir/yükle, dosya boyutu/şema/sürüm/kimlik ilişkisi doğrulaması ve geri dönüş kopyası ekle; geçici alanda doğrulanan kaydı atomik uygula.
  - [ ] APP-06.2.2 - Aynı origin'deki eski localStorage kaydını doğrulanmış aktarım ve tekrar çalıştırma kontrolüyle taşı; farklı origin'den eski uygulamanın JSON çıktısıyla aktar, başarılı yeni kayıt görülmeden eskiyi silme.
  - [ ] APP-06.2.3 - Ayrı tarayıcı profili ve farklı yayın adresinde kayıtların ayrı kaldığını, JSON ile elle taşındığını test et; kayıt kaybı sınırını arayüzde açıkla.
- [ ] **APP-06.3 - İlk küçük uçtan uca uygulamayı doğrula.**
  - [ ] APP-06.3.1 - Mevcut ağ motorunu sınırlı bir adaptörle kullanarak aynı 44 kişilik ofiste tek rehber adımından cihaz yerleştir ve bağlantı kur; ortak duruma ve kayda bağla. Ağ modülünün tam ayrıştırmasını APP-07'de tamamla.
  - [ ] APP-06.3.2 - Sayfayı yenileyip aynı görev/cihaz/bağlantıya dön; JSON yedeğini ayrı profilde yükleyip aynı sonucu doğrula.
  - [ ] APP-06.3.3 - Bu dilimi statik üretim önizlemesinde dene; hesap erişimi varsa erken Cloudflare demosunu ayrıca dene ve sınırlı kapsamını yaz. Hesap erişimi yoksa yerel üretim kontrolüyle modül geliştirmesine geç, gerçek yayın kontrolünü APP-14'te açık tut.

**Bitiş ölçütü:** İlk görev/cihaz/bağlantı dilimi statik çıktıda çalışıyor; kapatıp açınca aynı durumdan devam ediyor, yedek geri yükleniyor ve bozuk dosya mevcut kaydı bozmuyor. Bu kapı geçmeden bütün BT modüllerini genişletme.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-07 - Ağ ve iletişim modülü

- [ ] **APP-07.1 - Mevcut ağ motorunu uzman modülüne ayır.**
  - [ ] APP-07.1.1 - Cihaz/port/kablo/PoE/kapsama ve topoloji kurallarını sahne çizimi ile ders metninden ayır; mevcut doğru davranışlar için karşılaştırma testleri ekle.
  - [ ] APP-07.1.2 - Fiziksel bağlantı ve adresleme gereksinimlerini kullanıcıya seçeneklerle sun; seçilen VLAN/IP/erişim değerlerini yetkili BT belgesinde kaydet.
  - [ ] APP-07.1.3 - Bağlantı, IP atama, ağ geçidi erişimi ve paket sonucunu diğer modüllere ortak sözleşmeyle sun.
- [ ] **APP-07.2 - Ağ rehberini bütün şirkete uygula.**
  - [ ] APP-07.2.1 - Uç cihaz, kablolama, switch/PoE/Wi-Fi, uplink, VLAN, IP/DHCP ve paket akışını küçük Öğren/Uygula adımlarına ayır.
  - [ ] APP-07.2.2 - Beklenen istemci IP/maske/ağ geçidini göster; boş topoloji, kopuk kablo, eksik trunk ve dolu havuz örneklerini sınayarak hata yardımını doğrula.
  - [ ] APP-07.2.3 - 44 çalışanın uygun uç bağlantısını ve ortak yazıcı/AP/telefon gibi ek cihazları değerlendir; çalışan ağ yolunu göster. Güvenlik politikasıyla izin/ret kabulü bu aşamanın önkoşulu değildir; APP-09.2 ve APP-13'te yapılır.

**Bitiş ölçütü:** Ağ rehberi aynı şirketi büyütüyor; bütün çalışanlar kapsanıyor ve simüle edilen Wi-Fi/paket sonuçları gerçek ölçüm gibi sunulmuyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-08 - Sistem ve sunucu modülü

- [ ] **APP-08.1 - Sunucu ve servis modelini kur.**
  - [ ] APP-08.1.1 - Sistem odasında sunucu, kaynak ve servis durumlarını modelle; gerçek işletim sistemi veya sanal makine çalıştırma.
  - [ ] APP-08.1.2 - DNS, dosya ve uygulama hizmetlerinin sorumluluğunu ağ modülüyle netleştir; hizmet adı/erişim bağımlılıklarını tanımla.
  - [ ] APP-08.1.3 - Örnek servis ve kaynak kararlarını kullanıcıya sun; seçilen senaryo değerlerini kurumsal teknik kaynakta kaydet.
- [ ] **APP-08.2 - Sunucu Öğren/Uygula akışını bağla.**
  - [ ] APP-08.2.1 - Sunucu ekleme, servis başlatma ve istemciden hizmete ulaşma görevlerini hazırla.
  - [ ] APP-08.2.2 - Servis kapalı, DNS kaydı eksik ve ağ yolu yok durumlarını farklı nedenlerle göster; düzeltme sonrası tekrar dene.
  - [ ] APP-08.2.3 - Bütün çalışanların ihtiyacına uygun hizmete isimle erişimini kontrol et; önceki ağ ve kayıt durumunu koru.

**Bitiş ölçütü:** Kullanıcı servis durumuyla istemci sonucunun ilişkisini gözlüyor; çalışır/kapalı servis ve ad çözümleme hatası ayırt ediliyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-09 - Kimlik, erişim ve güvenlik modülü

- [ ] **APP-09.1 - Simüle kullanıcı ve politika modelini kur.**
  - [ ] APP-09.1.1 - Çalışanları simülasyon kimlikleri ve gruplarıyla eşleştir; bunu uygulamaya gerçek üyelik/giriş sistemiyle karıştırma.
  - [ ] APP-09.1.2 - Ağ kuralı, grup üyeliği ve hizmet izni kararlarını ayrı sahiplerle tanımla; aynı kuralı iki modülde çoğaltma.
  - [ ] APP-09.1.3 - Yetki ve yalıtım seçeneklerini kullanıcıya sun; onaylanan politika beklentilerini yetkili kaynağa bağla.
- [ ] **APP-09.2 - Yetki ve güvenlik rehberini uygula.**
  - [ ] APP-09.2.1 - Grup oluşturma, kullanıcı atama, izin verme ve ağ erişimi görevlerini aynı şirketin hizmetlerine bağla.
  - [ ] APP-09.2.2 - Yetkili kullanıcıya izin, yetkisiz kullanıcıya ret ve misafirden kısıtlı hizmete ret sonuçlarını çalıştır.
  - [ ] APP-09.2.3 - Kimlik/grup veya ağ kuralı değişince sonucu yeniden hesapla; önceki başarılı testin güncel olmayan başarı göstermesini engelle.

**Bitiş ölçütü:** İzin ve ret gerekçeleri görünür; bütün çalışanların beklenen erişimi var, yasak erişim açık kalmıyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-10 - Kurumsal uygulamalar modülü

- [ ] **APP-10.1 - Basit iş uygulaması hizmetlerini modelle.**
  - [ ] APP-10.1.1 - Şirketin birim ihtiyaçlarına uygun eğitim hizmetlerini seçmek için seçenekleri kullanıcıya sun; gerçek ERP/CRM operasyonu ekleme.
  - [ ] APP-10.1.2 - Uygulama, sunucu, DNS, kimlik ve veri bağımlılıklarını ortak sözleşmeye bağla.
  - [ ] APP-10.1.3 - Uygulamanın hazır/erişilemiyor/yetki yok durumları için farklı gözlenebilir sonuçlar üret.
- [ ] **APP-10.2 - Uygulama erişimini rehberde öğret.**
  - [ ] APP-10.2.1 - Hizmeti yayımla, ilgili gruba izin ver ve çalışan cihazından aç görevlerini hazırla.
  - [ ] APP-10.2.2 - Servis kapalı ve yetkisiz kullanıcı örneklerini çalıştır; nedeni doğru modüle yönlendir.
  - [ ] APP-10.2.3 - Gerekli çalışanların uygulamaya ulaşabildiğini doğrula; gerçek müşteri/satış/ödeme kaydı oluşturma.

**Bitiş ölçütü:** Kullanıcı uygulamanın altyapı bağımlılıklarını ve yetkisini aynı ofiste deneyebiliyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-11 - Veri, yedekleme ve süreklilik modülü

- [ ] **APP-11.1 - Eğitim verisi ve yedek döngüsünü modelle.**
  - [ ] APP-11.1.1 - Simüle dosya/veri nesnesi, sürüm, yedek hedefi ve geri yükleme durumunu tanımla.
  - [ ] APP-11.1.2 - Yedek kapsamı ve geri dönüş beklentisini kullanıcıya seçeneklerle sun; gerçek depolama satın alma veya bulut hizmeti açma.
  - [ ] APP-11.1.3 - Şirket içindeki simüle yedeği, uygulamanın JSON kayıt yedeğinden ayrı adlandır ve farklı işlemlerle göster.
- [ ] **APP-11.2 - Geri yüklemeyi görünür sonuçla öğret.**
  - [ ] APP-11.2.1 - Örnek veriyi oluştur, yedek al, veriyi boz ve geri yükle adımlarını aynı senaryoya bağla.
  - [ ] APP-11.2.2 - Yedek yok, eski yedek ve yanlış kapsam durumlarını sınayarak beklenen verinin dönmediğini göster.
  - [ ] APP-11.2.3 - Doğru geri yüklemede içerik/sürüm ve çalışan erişimini doğrula; yalnız Yedekle düğmesine basmayı başarı sayma.

**Bitiş ölçütü:** Kullanıcı geri dönen veriyi ve hizmet erişimini gözlüyor; iki farklı yedekleme kavramını ayırt edebiliyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-12 - Son kullanıcı ve arıza teşhisi modülü

- [ ] **APP-12.1 - Öğretici arıza senaryolarını kur.**
  - [ ] APP-12.1.1 - Ağ, servis, izin ve veri katmanlarından sınırlı arıza örnekleri seç; gerçek ticket akışı ekleme.
  - [ ] APP-12.1.2 - Belirti, beklenen kontrol, neden ve düzeltme verisini ayrı rehber adımlarına bağla.
  - [ ] APP-12.1.3 - Senaryo başlamadan geri dönüş noktası al; arıza ekleme/temizleme diğer kullanıcı ilerlemesini kaybettirmesin.
- [ ] **APP-12.2 - Teşhis ve çözümü doğrula.**
  - [ ] APP-12.2.1 - Kullanıcıya belirtiyi incele, uygun kontrolü çalıştır, nedeni düzelt ve tekrar dene akışını uygulat.
  - [ ] APP-12.2.2 - Yanlış müdahalenin başarı sayılmadığını ve doğru düzeltmenin hizmeti geri getirdiğini test et.
  - [ ] APP-12.2.3 - Senaryoyu tamamlayıp ana şirket durumuna dön; çözüm kanıtı ile rehber ilerlemesinin kayıt sonrası kaldığını kontrol et.

**Bitiş ölçütü:** Kullanıcı arızayı katmanına göre ayırıyor ve hizmetin düzeldiğini gösteriyor; öğrenme akışı gerçek destek operasyonuna dönüşmüyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-13 - Tam şirket entegrasyonu ve kalite

- [ ] **APP-13.1 - Baştan sona bütün şirketi doğrula.**
  - [ ] APP-13.1.1 - Sıfır kayıttan bütün BT bölümlerini sırayla tamamla; her geçişte önceki modüllerin ve devam kaydının korunduğunu kontrol et.
  - [ ] APP-13.1.2 - 44 çalışanın her biri için cihaz/bağlantı/IP/ad çözümleme/gerekli servis/yetki sonucunu özetle; eksik kişi veya yinelenen kimlik kabul etme.
  - [ ] APP-13.1.3 - İzinli WAN/hizmet, yasak misafir/yetkisiz erişim ve bozulmuş veriden geri dönüş kanıtlarını birlikte doğrula.
- [ ] **APP-13.2 - Kullanılabilirlik ve hata dayanımını tamamla.**
  - [ ] APP-13.2.1 - Masaüstü/dar ekran, klavyeyle görev tamamlama, dokunmatik kullanım, odak yönetimi, metinli durum ve azaltılmış hareket kontrollerini yap; Chrome, Firefox ve Safari'de dene.
  - [ ] APP-13.2.2 - Sahne yükleme, kare akışı ve kayıt süresini temsili cihazlarda ölç; belirlenen bütçeleri karşılamayan darboğazları düzelt.
  - [ ] APP-13.2.3 - JSON içe aktarma, belge gösterimi, uygulama sıfırlama ve statik pakette gizli/özel dosya bulunmamasını güvenlik uzmanına kontrol ettir.

**Bitiş ölçütü:** Bütün modüller ve çalışanlar için uçtan uca test geçti; yayını engelleyen hata yok, bilinen sınırlamalar kayıtlı.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-14 - Statik paket ve yayın önizlemesi

- [ ] **APP-14.1 - Yayımlanacak paketi üret.**
  - [ ] APP-14.1.1 - Tür/lint/birim/tarayıcı testleri ve üretim derlemesini temiz ortamda geçir; yalnız uygulama çıktısını paketle.
  - [ ] APP-14.1.2 - Sahne, rehber ve gerekli belge dosyalarını pakete dahil et; Türkçe/boşluklu yolları, doğrudan URL açmayı ve yenilemeyi dene.
  - [ ] APP-14.1.3 - Backend/API olmadan dosyaların yüklendiğini ağ istekleriyle doğrula; ücretsiz planın güncel dosya/derleme sınırlarına göre paketi kontrol et.
- [ ] **APP-14.2 - Ücretsiz önizlemeyi doğrula.**
  - [ ] APP-14.2.1 - Kullanıcının Cloudflare erişimini ve Free planı kontrol et; ücretli ürün/ek hizmet açmadan yayın projesini yapılandır.
  - [ ] APP-14.2.2 - Derleme komutu, çıktı dizini ve yayın dalını ayarla; önizleme adresinde paketi yayımla.
  - [ ] APP-14.2.3 - Başla/Devam, arama, görev içi ayar/test, JSON indir/yükle ve tüm modül varlıklarını gerçek önizleme adresinde dene; yerel kaydın farklı adrese kendiliğinden taşınmadığını doğrula.

**Bitiş ölçütü:** Ücretsiz önizleme URL'si ve geçen kontrol kanıtları var; yerel geliştirme sonucu yayın testi yerine geçmiyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

### APP-15 - Genel yayın, geri dönüş ve son temizlik

- [ ] **APP-15.1 - Doğrulanan sürümü genel yayına al.**
  - [ ] APP-15.1.1 - Genel yayın paketini, ücretsiz plan durumunu, bilinen sınırlamaları ve son kontrol sonuçlarını kullanıcıya sun; gerekiyorsa hesap erişimi adımını tamamlat.
  - [ ] APP-15.1.2 - Doğrulanan sürümü kalıcı ücretsiz yayın adresine al; sürüm/commit/URL/tarihi bu plana kaydet ve aynı origin üzerinde devam/yedekleme testini çalıştır.
  - [ ] APP-15.1.3 - Önceki çalışan sürüme geri dönüşü ve kayıt sürümü uyumluluğunu dene; sürüm düşüşü desteklenmiyorsa kaydı değiştirmeden JSON ile kurtarma yolunu göster.
- [ ] **APP-15.2 - Yalnız karşılığı doğrulanmış eski dosyaları temizle.**
  - [ ] APP-15.2.1 - Kaynak ve çalışan sürüm Git'te erişilebilirken APP-01 envanterindeki gereksiz prototip/kopya/çıktıları tek tek kaldır; şirket belgeleri ve 3B kaynaklarını koru.
  - [ ] APP-15.2.2 - Kaldırılan veya taşınan dosyaların bütün Markdown, uygulama ve yayın referanslarını düzelt; lisans bildirimlerini koru.
  - [ ] APP-15.2.3 - Temizlik sonrası derleme ve yayın kontrolünü tekrarla; [README](<../README.md>) kullanım/yedekleme yönergesini ve bu planın kapanış kaydını güncelle.

**Bitiş ölçütü:** Kalıcı URL açılıyor, yerel devam ve yedekleme çalışıyor, ücretsiz kullanım doğrulandı; geri dönüş yolu var ve temizlik kırık bağlantı bırakmadı.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Bekliyor.

## Açık konular

| Konu | Kararın veya kontrolün yeri | Ele alınacağı görev |
| --- | --- | --- |
| BT senaryosu IP/VLAN, servis ve izin değerleri | İlgili yetkili BT belgesi; kullanıcı karar verir | APP-07.1.2, APP-08.1.3, APP-09.1.3 |
| Eski kayıt biçimi ve yayın origin'i farklılığı | Korunan örnek kayıt ve geçiş testi | APP-01.1.3, APP-06.2, APP-14.2.3 |
| Hedef ekranlar, temsili cihazlar ve ölçüm bütçesi | Test ölçütleri; sonuçlar bu görevlerde izlenir | APP-04.2, APP-13.2 |
| Ücretsiz yayın hesabına erişim | Kullanıcının hesabında yayın sırasında doğrulanır | APP-14.2.1 |
| Dar ekran kullanılabilirliği | Yeni uygulamanın görev akışında doğrulanır | APP-13.2.1 |

## Aktif devir notu

- **Tarih / Ajan:** 08.12.2026 - Codex.
- **Mevcut alt görev:** Üç temel alt ajan tanımını projenin görev ve doğrulama ihtiyacına göre geliştirmek.
- **Son doğrulanan sonuç:** Rol talimatları ve ajan rehberi güncellendi; üç TOML taslağı ayrıştırıldı, model/reasoning/kimlik alanlarının korunduğu kontrol edildi. 124 uygulama görevi açık kaldı; uygulama kodu ve yayın değiştirilmedi.
- **Statik doğrulama:** Diskteki üç TOML ayrıştırıldı; kimlik/model/reasoning ve ana ajan yapılandırmasının korunması, 37 yerel bağlantı/bölüm hedefi, 124 benzersiz açık görev ve diff biçim kontrolü geçti.
- **Bekleyen kontrol:** Yeni rol talimatlarıyla gerçek görev/bağımsız doğrulama çalışma zamanı denemesi bu oturumda yapılmadı; statik kontrol bu davranışın kanıtı değildir.
- **İlk devam adımı:** APP-01.1 ile şirket/ofis kaynak envanterini ve korunacak kayıtları hazırlamak.
