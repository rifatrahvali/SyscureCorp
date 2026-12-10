# SyscureCorp - Çalışma Planı

**Son güncelleme:** 10.12.2026
**Plan sürümü:** 1 - Sıfırdan uygulama geliştirme ve yayın.

## Projenin amacı

Amaç, sınırlar ve seçilen teknolojilerin tek kaynağı [Proje Kapsamı](<00 - Proje Kapsamı.md>) belgesidir. Bu dosya, yeni uygulamanın başlangıçtan ücretsiz web yayınına kadar görev ve alt görevlerinin tek takip listesidir.

“Sıfırdan” yeni uygulama kod tabanını ve yapılacaklar sırasını ifade eder. Onaylı şirket, personel, yerleşim ve mevcut 3B ofis korunacak kaynaklardır; önceki prototipin tamamlanmış olması yeni görevlerin tamamlandığı anlamına gelmez.

## Şimdiki hedef

**APP-07.2 - Ağ rehberini bütün şirkete uygula** kullanıcı isteğiyle yeniden açıldı. Şimdiki alt görev **APP-07.2.4 - Uçtan uca ders sırasını ve kapsamını belirle**; önceki uygulama ve test kanıtları korunur, ayrıntılı kurulum öğretiminin kabulü henüz yapılmadı. APP-07.2 alt görevleri ve güncel bitiş ölçütü tamamlanmadan **APP-08.1 - Sunucu ve servis modelini kur** başlatılmayacak.

## Durum

- **Plan:** 15 iş paketi, 31 ana görev ve 101 alt görev vardır. 132 kutunun 56'sı tamamlandı, 76'sı açıktır. APP-06.1 (APP-06.1.3 düzeltmeleri dahil), APP-06.2, APP-06.3 ve APP-07.1 kapatıldı; APP-07.2 ve APP-07 paket kapısı yeniden açıldı.
- **Yeni uygulama:** İskelet, doğrulama hattı, ortak çekirdek, rehber/kayıt sözleşmesi, onaylı 3B ofis ile arama/kart/hata durumları, rehber merkezli giriş/panel akışı, işlem-sonuç kanıtı, IndexedDB ile kalıcı devam, JSON yedek/eski kayıt göçü, ilk cihaz/bağlantı dilimi, ayrılmış ağ modülü sözleşmesi ve bütün şirketi kapsayan ilk ağ rehberi uygulaması hazır. Ayrıntılı uçtan uca ağ kurulum öğretimi APP-07.2 altında açık; M1 ve M2 tamamlandı, APP-05 ve APP-06 paketleri kapandı, APP-07 yeniden açıldı. Uzak CI ve gerçek yayın kapısı APP-14'te doğrulanacak.
- **Temel alt ajanlar:** Model ve oturum izin ayarları korundu. Verifier rolü APP-01.2, APP-02.1, APP-02.2, APP-03.1, APP-03.2, APP-04.1, APP-04.2, APP-05.1, APP-05.2, APP-06.1, APP-06.2, APP-06.3, APP-07.1 ve APP-07.2'yi güncel talimatları okuyarak bağımsız kontrol etti; APP-07.2 kontrolü önceki teslim kapsamına aittir, genişletilen öğretim kapsamının yeniden doğrulaması bekliyor. Bütün rollerde otomatik keşif doğrulanmadı. 09.12.2026 kullanıcı isteğiyle OpenCode ana/küçük model ve 32 alt ajan geçici olarak ücretsiz Muse Ember 1.1 sürümüne geçirildi. Model eşlemesi [eşitleme betiğinde](<../.agents/sync_agents.py>), varsayılanlar [OpenCode yapılandırmasında](<../opencode.json>) tutulur; Codex/Antigravity içerikleri değişmedi.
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

10.12.2026 kapsam düzeltmesi: Kullanıcı isteğiyle APP-07.2 ve APP-07 paket kapısı yeniden açıldı; uçtan uca ağ kurulum öğretimi için APP-07.2.4–APP-07.2.11 eklendi. APP-07.2.1–APP-07.2.3 güncel öğretim kapsamıyla yeniden doğrulanacak. M1 ve M2 korunur; APP-08, APP-07 kapanana kadar başlatılmaz.

09.12.2026 araç yapılandırması yan görevi: Kullanıcının geçici Muse seçimi uygulandı; APP kutuları ve kilometre taşları değişmedi.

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
| M0 | Kaynaklar ve geri dönüş noktası korundu | APP-01 | Tamamlandı - APP-01.2 bağımsız kontrolü geçti |
| M1 | Yeni uygulama, şirket sözleşmesi ve 3B ofis çalışıyor | APP-02 - APP-04 | Tamamlandı - APP-04.2 bağımsız kontrolü geçti |
| M2 | İlk görev, bağlantı, yerel devam ve JSON yedeği uçtan uca çalışıyor | APP-05, APP-06.3 | Tamamlandı - APP-06.3 bağımsız kontrolü geçti |
| M3 | Bütün BT bölümleri ortak şirket durumuna bağlandı | APP-07 - APP-12 | Bekliyor |
| M4 | 44 kişinin bütünleşik kabulü ve kalite kontrolleri geçti | APP-13 | Bekliyor |
| M5 | Tam yayın adayı ücretsiz önizlemede doğrulandı | APP-14 | Bekliyor |
| M6 | Kalıcı genel yayın, geri dönüş ve son temizlik doğrulandı | APP-15 | Bekliyor |

M2'de isteğe bağlı erken önizleme yalnız çalışan küçük dilimi gösterir; ürün tamamlandı sayılmaz. M5 ve M6 için bütün BT bölümleri, 44 kişinin kabulü ve kalite kapıları zorunludur.

### APP-01 - Kaynak koruma ve başlangıç envanteri

- [x] **APP-01.1 - Korunacak kaynakları ve aktarımı kesinleştir.**
  - [x] APP-01.1.1 - [Şirket Profili](<01 - Şirket ve Organizasyon/00 - Şirket Profili.md>), [Organizasyon Şeması](<01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>) ve [Birim Kataloğu](<01 - Şirket ve Organizasyon/02 - Birim Kataloğu.md>) ile 44 kişi ve kalıcı kimlikleri doğrula.
  - [x] APP-01.1.2 - [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>), [sahne verisi](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/ofis-sahnesi.json>) ve [mevcut prototip](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) için korunacak/taşınacak parçaları kaydet.
  - [x] APP-01.1.3 - Mevcut localStorage kayıt biçimini ve JSON dışa aktarmayı örnek kayıtla belgeleyip geçiş test verisini güvenli biçimde hazırla; kişisel tarayıcı kaydını silme.
- [x] **APP-01.2 - Yeni çalışma alanını ve temizlik sınırını hazırla.**
  - [x] APP-01.2.1 - Kaynak commit'i geri dönüş noktası olarak kaydet ve yeni uygulama klasörünü belirle; eski prototipin yolunu ilk aşamada değiştirme.
  - [x] APP-01.2.2 - Yeniden kullanılacak görsel/kütüphane lisanslarını, belge bağlantılarını ve taşınan dosyaların kaynaklarını çıkar.
  - [x] APP-01.2.3 - Eski dosyalar için koru/aktar/sonra kaldır listesi oluştur; silmeyi eşdeğerlik doğrulandıktan sonraki APP-15.2 aşamasına bağla.

#### APP-01.1 doğrulama ve aktarım envanteri

08.12.2026 - Başlangıç commit'i `9ff0677`; çalışma ağacı görev başında temizdi. Bu envanter aktarılacak sorumlulukları gösterir; dosya taşıma, yeniden yazma ve kayıt göçü yapılmadı.

| Kaynak | Korunacak bilgi ve aktarım sınırı |
| --- | --- |
| Şirket profili, organizasyon şeması ve birim kataloğu | Yetkili şirket/personel/birim kaynağı olarak kalır. Personel listesi veya görev tanımları ikinci belgeye kopyalanmaz. |
| [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>) ve [sahne verisi](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/ofis-sahnesi.json>) | Oda/masa/kişi/birim kimlikleri ve yerleşim korunur. Sahne verisi 29 oda, 44 isimli masa ve 45 ortak/teknik donatı içerir. |
| [Sahne üreticisi](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/sahne-olustur.py>) | Kaynak çizim ve belgelerden sahne üretme ilişkisi korunur; bu görevde yeniden çalıştırılıp çıktı değiştirilmedi. |
| [Giriş sayfası](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>), [görüntüleyici](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/viewer.js>) ve [stiller](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/styles.css>) | Sahne, kamera, seçim ve arama davranışı aktarım referansıdır; yeni rehber kabuğu mevcut DOM düzeninden ayrılarak kurulacak. |
| [Stüdyo](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/build-studio.js>) | Cihaz yerleştirme/bağlama ile sekiz ağ adımının açıklamaları korunacak; ders içeriği, çizim ve kayıt sorumlulukları ayrılacak. |
| [Ağ motoru](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/network-engine.js>) | Katalog, topoloji, VLAN/DHCP, paket ve değerlendirme kuralları ağ modülüne aktarılacak. Mevcut örnek değerler yeni BT tasarım kararı sayılmayacak. |
| [Hizmet katmanları](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/it-layers.js>) | Şematik hizmet gösterimi ve sahne ilişkisi aktarım kaynağıdır; ölçülmüş veya çalışan hizmet sonucu olarak kullanılmaz. |
| [Markdown işleyici](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/markdown.js>) ve [belge okuyucu](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/belge.html>) | Göreli belge bağlantıları ve kaynak içeriği korunur; statik yayın paketine alınacak içerik ayrıca belirlenir. |

**Şirket/sahne kontrolü:** Organizasyon şeması, katalog, sahne ve bağlı profil dosyaları otomatik karşılaştırıldı. 44 kişinin kimliği/adı/birimi, 24 birimin kodu/adı ve 68 sahne-belge bağlantısı eşleşti; odası bulunmayan masa veya donatı saptanmadı.

**Mevcut kayıt biçimi:** [Stüdyo](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/build-studio.js>) `syscurecorp_network_studio_v2` anahtarına sürüm 2 JSON yazar. Alanlar `version`, `scaleMode`, `rfBand`, `nodes`, `links`, `vlans`, `acls`, `activeFault`, `packetTestCount` ve `lastPacketTestOk` şeklindedir. Rehber adımı `uiState` içinde, Öğren/Uygula fazı görüntüleyicinin belleğindeki `guidePhaseByStep` içinde tutulur; bunlar mevcut kayda yazılmadığından eski kayıttan aynen geri getirilemez. Yeni kayıt sözleşmesinde ikisi de açık alan olmalıdır.

**JSON dışa aktarma:** `exportJson()` dış zarfı `exportedAt`, `studio` ve `evaluation` alanlarını içerir; indirilen dosya adı `syscurecorp-ag-tasarimi.json` olur. Ham localStorage verisi doğrudan durum nesnesidir; dışa aktarılan dosyada bu nesne `studio` altındadır. `evaluation` türetilmiş çıktıdır ve JSON bazı bellek yapılarını tam taşımaz; aktarımda durumdan yeniden hesaplanmalıdır. Mevcut uygulamada JSON içe aktarma bulunmadı.

**Geçiş test verisi:** [Sentetik localStorage v2 örneği](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/test-verileri/localstorage-v2-ornek.json>), mevcut motorun `buildReferenceStarterState(scene, 'guided-demo')` örneğinden üretildi. 20 düğüm, 17 bağlantı, 7 VLAN ve 5 ACL içerir; kişisel tarayıcı kaydı veya onaylanmış hedef ağ tasarımı değildir. Bellek içi depolama ile gerçek `createBuildStudio` yüklemesi ve `exportJson()` çıktısının `studio` alanı bu veriyle birebir karşılaştırıldı; 1 okuma ve 0 depolama yazmasıyla geçti. Gelecekte aktarım testi bu ham nesneyi ve dışa aktarma zarfını ayrı ele almalıdır.

**Sınır:** Kaynak/kimlik ve bellek içi kayıt-dışa aktarma kontrolleri yapıldı. Kişisel browser deposuna erişilmedi; yeni uygulama, IndexedDB, görsel tarayıcı akışı veya gerçek aktarım testi çalıştırılmadı.

#### APP-01.2 çalışma alanı ve koruma sınırları

**Çalışma alanı:** Yeni uygulama depo kökündeki [app](<../app/README.md>) klasöründe geliştirilecek. Bu görevde yalnız klasör ve yönlendirme belgesi oluşturuldu; kaynak kod, paket bildirimi, bağımlılık veya üretim çıktısı eklenmedi. Böylece şirket belgelerinin yolu ve mevcut prototip adresi değişmedi.

**Geri dönüş noktası:** Uygulama kaynaklarının mevcut Git kaydı `9ff0677292ea03ff8af14adeb266ae90705e18a1` olarak kaydedildi. APP-01.1 plan değişikliği ve sentetik test verisi görev başlangıcında çalışma ağacındaydı; bu commit'in parçası oldukları varsayılmadı. Kayıt örneği yerinde ve değişmeden korundu; bu görevde commit/tag veya push yapılmadı.

| Sınıf | Kaynak ve işlem sınırı |
| --- | --- |
| Koru | Yetkili şirket/personel/birim belgeleri, [Ofis Yerleşimi](<02 - Ofis ve Fiziksel Yerleşim/Ofis Yerleşimi.md>), [kaynak SVG](<02 - Ofis ve Fiziksel Yerleşim/Tek Katlı Ofis Planı.svg>) ve ona bağlı PNG görselleri kendi konumlarında kalır. Ajan/skill yönergeleri korunur. |
| Aktar | APP-01.1 envanterindeki görüntüleyici, stüdyo, ağ kuralları, rehber içeriği ve belge okuyucu sorumlulukları ilgili uygulama görevlerinde taşınır. Bu aşamada kaynak dosyalar app içine kopyalanmaz veya taşınmaz. |
| Türet | Yeni uygulamanın ihtiyaç duyduğu sahne/rehber/yayın verisi yetkili kaynaklardan üretilir. Göreli belge yolları yeni dizinden ayrıca eşlenir; sahne dosyasını kopyalamak bağlantıları otomatik düzeltmez. |
| Test kaynağı | [Sentetik kayıt](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/test-verileri/localstorage-v2-ornek.json>) güvenli aktarım testi için korunur. Kişisel tarayıcı kaydı test verisi olarak silinmez veya üzerine yazılmaz. |
| Sonradan kaldırılabilir | Karşılıkları yeni uygulamada doğrulanan prototip giriş/arayüz/kod dosyaları ve kullanılmayan kopyalar yalnız APP-15.2'de adaydır. İçe aktarma, sahne eşdeğerliği, lisans ve bütün referans kontrolleri geçmeden silinmez; aday listesi silme kararı değildir. |

**Kütüphane ve varlık kaynağı:** [Three.js lisansı](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/vendor/three/LICENSE>) MIT bildirimidir; yerel modül başlığı da aynı lisansı ve `170` sürüm işaretini taşır. [OrbitControls](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/vendor/three/addons/controls/OrbitControls.js>) aynı Three.js modülüne bağlıdır. Aktarım sırasında telif/lisans bildirimi korunacak; npm bağımlılığına geçilirse mevcut vendor ancak ilgili kontrollerden sonra kaldırılabilecek. Proje SVG/PNG/JSON varlıkları depo kaynaklarıdır; incelenen uygulama giriş/stil/görüntüleyici/Markdown dosyalarında harici font veya uzaktan varlık URL'si bulunmadı. Depoda bu proje varlıklarına ait ayrı bir lisans bildirimi tespit edilmedi; üçüncü taraf yeni varlık eklenirse kaynağı ve lisansı kaydedilir.

**Belge ve üretim ilişkileri:** [Sahne üreticisi](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/sahne-olustur.py>) kaynak SVG, organizasyon şeması ve birim kataloğunu okur; JSON çıktısını mevcut prototip dizinine yazar. [Prototip girişi](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html>) ofis/kapsam belgelerine ve kaynak SVG'ye bağlanır; sahne de personel/birim belgelerine 68 göreli bağlantı taşır. Statik yayın paketi bu ilişkilerin gereken kısmını APP-14.1'de içermeli; bütün depoyu yayın kökü yapmak gerekmez.

**Silme koşulu:** Kaynağın Git'te erişilebilirliği, yeni uygulamadaki karşılığı, kayıt aktarımı ve güncel import/dosya/bölüm bağlantıları birlikte doğrulanır. Lisans ve kaynak çizimler korunur; bu görevde hiçbir dosya silinmedi.

**Bitiş ölçütü:** Yeni çalışma alanı ve kaynak listesi belli; şirket/ofis verisi ve mevcut kayıtlar kayıpsız korunuyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** APP-01.1 kaynak ve örnek kayıt kontrolleri yukarıdadır. APP-01.2'yi verifier rolü bağımsız kontrol etti: 16 prototip/test dosyasının SHA-256 değeri değişmedi; şirket/ofis izlenen kaynaklarında fark yok, çalışma alanında yalnız README var. İlgili üç belgedeki 51 göreli bağlantı/bölüm hedefi ve diff biçim kontrolü geçti; kalan bulgu yok. APP-01 iş paketi ve M0 tamamlandı. Kişisel tarayıcı kaydına erişilmedi; uygulama veya tarayıcı çalışma zamanı testi yapılmadı.

### APP-02 - Yeni proje ve geliştirme kontrolleri

- [x] **APP-02.1 - Seçilen araçlarla yeni uygulama iskeletini kur.**
  - [x] APP-02.1.1 - Paket bildirimi, kilit dosyası ve desteklenen geliştirme ortamını oluştur; kurulum/çalıştırma komutlarını yaz.
  - [x] APP-02.1.2 - Arayüz, ortak çekirdek, 3B sahne, rehber, kayıt ve BT modülleri için sorumluluklara göre klasörleri ayır.
  - [x] APP-02.1.3 - Giriş ekranını ve yerel geliştirme sunucusunu çalıştır; statik üretim çıktısının da açıldığını kontrol et.
- [x] **APP-02.2 - Tekrarlanabilir doğrulama hattını kur.**
  - [x] APP-02.2.1 - Tür, lint ve üretim derlemesi komutlarını ekle; temiz kurulumda çalıştır.
  - [x] APP-02.2.2 - Simülasyon kuralları için birim, kullanıcı akışı için tarayıcı test altyapısını kur; küçük bir gerçek davranışla doğrula.
  - [x] APP-02.2.3 - Bu kontrolleri ücretsiz kullanım sınırını koruyan CI işine bağla; doğrulanmış yayın hazırlığı komutunu başarısız kontrolde durdur. Gerçek yayın bağımlılığını APP-14.2.2'de doğrula.

**Bitiş ölçütü:** Temiz kurulumdan aynı statik çıktı üretilebiliyor; tür/lint/test/derleme komutları çalışıyor.

#### APP-02.1 kurulum ve çalışma kanıtı

08.12.2026 - [Uygulama çalışma alanı ve komutları](<../app/README.md>), [paket bildirimi](<../app/package.json>) ve [kilit dosyası](<../app/package-lock.json>) oluşturuldu. Doğrulanan ortam Node.js 26.12.1 ve npm 11.20.0; React 19.3.1, TypeScript 7.0.2 ve Vite 8.4.2 kuruldu. Ürün/teknoloji kararının yetkili kaynağı kapsam belgesidir; bu sürümler yalnız gerçekleştirilen kurulumun kanıtıdır.

- **Tekrarlanabilir kurulum:** `npm ci --offline --cache /private/tmp/syscurecorp-npm-cache --no-audit --no-fund` önceden indirilen paketlerle geçti. npm, macOS için isteğe bağlı fsevents kurulum betiğinin onaylanmadığını bildirdi; kurulum, sunucu ve derlemeyi engellemedi. Temiz önbellekle internetten kurulum ayrıca çalıştırılmadı.
- **Tür ve üretim:** `npm run build` geçti; TypeScript kontrolünden sonra yalnız HTML/CSS/JavaScript içeren statik `dist` çıktı. Node modülleri ve üretim çıktısı Git dışında tutulur; kullanıcı tarayıcısı için backend oluşturulmadı.
- **Sorumluluk ayrımı:** Uygulama kabuğu, ortak arayüz, çekirdek, sahne, rehber, kayıt ve BT modüllerinin klasörleri ayrıldı. Kabuk dışındaki klasörler yalnız yer tutucudur; ortak sözleşme veya BT davranışı uygulanmış sayılmaz.
- **Geliştirme ve üretim gözlemi:** Ana ajan CUA/IAB ile `127.0.0.1:5173` ve `127.0.0.1:4173` adreslerinde giriş başlığını/metnini gördü; boş ekran veya Vite hata katmanı yoktu. İki sayfanın hata/uyarı kayıtları boştu; üretim sayfası yenilenince tekrar açıldı.
- **Dar ekran ve klavye:** Geliştirme ekranında Tab + Enter ile İçeriğe geç bağlantısı ana içeriğe odaklandı. Üretim ekranında 390 × 844 görünümde metinler okundu ve belge genişliği görünüm genişliğiyle aynıydı; geçici görünüm ayarı geri alındı. Bu kontrol 3B ofis veya bütün tarayıcıların kullanılabilirlik kabulü değildir.
- **Sınır:** Giriş ekranı iskelettir; Başla/Devam, rehber, 3B ofis, kayıt ve BT modülleri henüz yok. Lint, otomatik test ve CI hattı APP-02.2'de açıktır. Yayın veya hesap yapılandırması yapılmadı.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Verifier, paket/kilit/ortam uyumunu ve klasör ayrımını bağımsız kontrol etti; üretim derlemesini çalıştırdı, kendi geçici tarayıcı sekmesinde geliştirme ve üretim ekranını açtı, hata/uyarı saptamadı. Korunan 16 prototip/test dosyasının SHA-256 değerleri değişmedi. Dört ilgili belgedeki 70 göreli dosya yolu doğrulandı; ana ajan bölüm hedeflerini de kontrol etti. Diff biçim kontrolü geçti; kalan bulgu yok. Temiz kurulumu ana ajan çalıştırdı; verifier ayrıca tekrarlamadı. APP-02.1 kapandı; APP-02.2 kanıtı aşağıdadır.

#### APP-02.2 doğrulama hattı kanıtı

08.12.2026 - Komutlar ve kullanım sınırları [uygulama yönergesinde](<../app/README.md#geliştirme-kontrolleri>); bağımlılık sürümleri [paket bildiriminde](<../app/package.json>) ve [kilit dosyasında](<../app/package-lock.json>) izlenir. Oxlint 1.97.0, Vitest 5.1.2 ve Playwright 1.65.2 kuruldu. Mevcut TypeScript sürümüne destek vermeyen lint eklentisi eklenmedi; tür kontrolü TypeScript'te, lint kontrolü Oxlint'te kaldı.

- **Temiz kurulum ve komutlar:** `npm ci --offline --cache /private/tmp/syscurecorp-npm-cache --no-audit --no-fund` geçti; indirilen npm önbelleği kullanıldı. `npm run verify` tür → lint → birim → statik derleme → tarayıcı sırasını başarıyla tamamladı. fsevents isteğe bağlı kurulum betiği ve terminal renk değişkeni uyarıları kontrolü engellemedi.
- **Gerçek kural:** [Birim testi](<../app/tests/unit/network-cidr.test.js>) mevcut motoru salt okunur olarak içe aktarır; CIDR'den ağ/yayın/ağ geçidi/havuz hesabı, küçük havuz ve bozuk girdi reddi için 6 kontrol geçti. Bu test yeni ağ modülü değildir; örnek adresler kullanıcıya ait BT tasarım kararı sayılmaz.
- **Gerçek tarayıcı:** [Chromium testi](<../app/tests/e2e/entry.spec.ts>) statik üretim ekranını açtı, Tab + Enter ile ana içeriğe geçti ve yenileme sonrası tekrar gördü; sayfa/konsol/ağ hatası saptamadı. Ayrı 4273 önizleme sunucusu ve geçici test bağlamı kullanıldı; kişisel tarayıcı kaydına erişilmedi.
- **Hata kapısı:** Geçici başarısız birim testiyle `npm run build:verified` çıkış kodu 1 verdi; statik derleme ve tarayıcı adımına geçmedi. Deneme dosyası aynı işlemde kaldırıldı; hata bastırma veya boş testte başarı seçeneği eklenmedi.
- **CI yapılandırması:** [Uygulama kontrolleri](<../.github/workflows/app-checks.yml>) aynı komutu standart Linux'ta, tek iş ve 10 dakika sınırıyla çalıştırır. Genel depo koşulu özel depoda işi başlatmaz; yazma izni, cache/artifact yükleme ve dağıtım adımı yoktur. YAML yerelde ayrıştırıldı. Başarısız adımı yoksayan ayar bulunmaz.
- **Ücretsiz kullanım dayanağı:** Genel depoda standart GitHub çalıştırıcıları [resmi kullanım belgesine](https://docs.github.com/en/actions/concepts/billing-and-usage) göre ücretsizdir. Özel depo kotasına güvenerek ücret riski alınmaz; depo görünürlüğü değiştirilmedi.
- **Sınır ve yayın bağımlılığı:** Commit/push ve uzak GitHub işi çalıştırılmadı; hesap kotası/erişimi sınanmadı. Bu görevde hazırlanan CI yapılandırması ile yerelde gözlenen test sonucu ayrıdır. APP-14'te gerçek yayın başarılı `validate` sonucuna ve doğrulanmış derleme komutuna bağlanacak; Cloudflare'ın bağımsız otomatik yayını şimdiden engellenmiş sayılmaz.

**Plan sırası açıklığı:** Bağımsız incelemede APP-02.2.3'ün “yayın adımını durdur” ifadesinin henüz bulunmayan gerçek dağıtımı kapsıyor gibi okunabildiği görüldü. Ölçüt bu aşamadaki doğrulanmış yayın hazırlığı komutuna netleştirildi; gerçek yayın bağımlılığı APP-14.2.2'ye açıkça yazıldı. Uzak CI veya Cloudflare kabulü yapılmış sayılmaz.

**APP-02.2 bağımsız doğrulama:** Verifier nihai `npm run verify` komutunu çalıştırdı; tür/lint, 6 birim testi, statik derleme ve 1 Chromium akışı geçti. Paket/kilit/engine uyumu, korunan 16 kaynak dosyasının SHA-256 değerleri, 78 göreli dosya/bölüm bağlantısı ve diff biçimi geçti. Negatif testin kaydı incelendi; verifier bu denemeyi yeniden çalıştırmadı. İncelenen kapsamda kalan kod bulgusu yok. APP-02.2 ve APP-02 yerel geliştirme kalite kapısı tamamlandı; uzak yürütme ve gerçek yayın kontrolleri APP-14'te açık.


### APP-03 - Ortak şirket ve modül sözleşmesi

- [x] **APP-03.1 - Tek şirket durumunu ve modül sınırlarını tanımla.**
  - [x] APP-03.1.1 - Kişi/oda/masa/cihaz kimliklerini kaynak belgelerle eşleştir; şirket referans verisiyle değişen simülasyon verisini ayır.
  - [x] APP-03.1.2 - Ağ, sistem, kimlik, güvenlik, uygulama, veri/yedekleme ve teşhis durumlarını ayrı alanlarda tut; her modülün okuma/yazma sahipliğini yaz.
  - [x] APP-03.1.3 - Ortak eylem, sonuç ve değerlendirme sözleşmesini kur; bir modülün başka modülü sıfırlamadığını test et.
- [x] **APP-03.2 - Rehber ve kayıt sözleşmesini kur.**
  - [x] APP-03.2.1 - Rehber adımına amaç, önkoşul, açıklama, işlem, beklenen sonuç, hata yardımı ve başarı ölçütü alanlarını tanımla.
  - [x] APP-03.2.2 - Şirket durumu, rehber adımı/fazı ve kayıt sürümünü birlikte taşıyan veri şemasını ve dönüştürme kurallarını belirle.
  - [x] APP-03.2.3 - Ağ erişimi, sunucu hizmeti ve izin kararı arasındaki sınırı uzmanlarla incele; BT tasarım değerleri için kullanıcı karar noktalarını kaydet.

**Bitiş ölçütü:** Ortak tipler ve sınır testleri var; sözleşme örnek modül/adaptör testleriyle arayüzden bağımsız doğrulandı. Bütün gerçek BT modüllerinin tamamlanması bu kapının önkoşulu değildir.

#### APP-03.1 ortak şirket ve modül kanıtı

08.12.2026 - Mimari seçenek, kaynak ilişkileri, okuma/yazma sahipliği ve sınırlar [çekirdek sözleşmesinde](<../app/src/core/README.md>) tutulur. Kişi/birim listeleri ikinci bir belgede elle çoğaltılmadı; IP/VLAN, sunucu veya erişim politikası seçilmedi.

- **Gerçek kaynak eşlemesi:** [Referans üreticisi](<../app/scripts/company-reference.mjs>) organizasyon, birim kataloğu ve sahne dosyasını okuyarak 44 kişi, 24 birim, 29 oda, 44 masa ve 45 donatıyı eşledi. Kimlik/ad/birim uyuşmazlığı, yinelenen kimlik ve eksik ilişki derlemeyi durdurur. Üretilmiş JSON Git dışında tutulur, geliştirme/tür/birim/derleme öncesi yeniden üretilir ve kaynak özetini taşır; yetkili kaynak değildir.
- **Cihaz sınırı:** Sabit donatı ile kullanıcının eklediği cihaz ayrı tutuldu. [Cihaz sözleşmesi](<../app/src/core/device-reference.ts>) mevcut `uid` değerlerini korur; oda, varsa masa ve kişi ilişkilerini sınar. Korunan sentetik kaydın 20 cihazı bu kontrolden geçti; 5 koridor/oda dışı cihazın mevcut null oda değeri koordinatlı yerleşim olarak korundu. Eksik koordinat ve oda dışı masa çakışması ayrıca reddedildi. Bu kanıt kayıt aktarımı veya çalışan ağ simülasyonu değildir.
- **Ortak durum ve işlemler:** [Çekirdek](<../app/src/core/company-contract.ts>) yedi BT alanını ayırır; her modülün açık merge işlemi yalnız kendi alanını günceller. Başka modüle ait/desteklenmeyen işlem, geçersiz veya kopyalanamayan veri mevcut durumu değiştirmez. İç modül adaptörleri için sözleşmedir; güvenilmeyen eklenti sandbox'ı veya tamamlanmış BT modeli değildir.
- **Değerlendirme:** İşlem başarısı öğrenme başarısından ayrıldı. Her değerlendirme kendi şirket/modül revizyon bağlamını taşır; boş/eski/yanlış modül sonucu başarı sayılmaz. Bağımsız incelemenin bulduğu eski bağımlı sonucu yeniden geçerli sayma boşluğu düzeltildi; ağ sonucu yenilenip eski sistem sonucu bırakıldığında başarı oluşmadığı sınandı.
- **Test kapsamı:** Kaynak uyumu ve bozuk ilişki reddi, yedi hedef modülde diğer altı alanın korunması, payload referansının ayrılması, hatalı işlemde değişmeme, cihaz kimlikleri ve değerlendirme güncelliği test edildi. Arayüz değişmedi ve çekirdek giriş ekranına henüz bağlanmadı.
- **Geliştirme hattı:** Kaynak üretimi paket komutlarına bağlandı; CI yol filtreleri yetkili kaynak ve örnek kayıt değişikliklerini de kapsar. Yeni bağımlılık, backend veya yayın hizmeti eklenmedi. Uzak CI/yayın bu görevin kanıtı değildir.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Verifier güncel diskte tür/lint ve 4 dosyada 37 birim testini bağımsız çalıştırdı; kaynak eşleme, modül koruma, hatada değişmeme, cihaz ilişkileri ve değerlendirme bağlamı geçti. İnceleme sırasında bulunan değerlendirme ve koridor cihazı temsil sorunları düzeltildi ve tekrar sınandı; kalan bulgu yok. Korunan 16 kaynak dosyasının SHA-256 değerleri değişmedi; Bağımsız kontrolde 88 belge/bölüm bağlantısı ve diff biçimi geçti; ana ajan son plan güncellemesinden sonra 93 bağlantıyı yeniden doğruladı ve son kodla üretim derlemesini de geçirdi. Bağımsız tam hat Chromium testiyle ara kodda geçti; son çekirdek düzeltmeleri sonrası tür/lint/birim ve derleme tekrarlandı, arayüz değişmediği için Chromium yeniden çalıştırılmadı. APP-03.1 kapandı; APP-03.2 kanıtı aşağıdadır. Gerçek BT modülü, kayıt aktarımı veya 3B entegrasyon kabulü yapılmış sayılmaz.

#### APP-03.2 rehber ve birleşik kayıt kanıtı

09.12.2026 - [Rehber ve kayıt sözleşmesi](<../app/src/guide/README.md>) alanların, sürüm kurallarının, uzman sınır incelemesinin ve kullanıcı karar noktalarının açıklamasıdır. Bu görevde gerçek içerik kataloğu, rehber paneli, IndexedDB yazımı veya kayıt aktarımı kurulmadı.

- **Adım sözleşmesi:** [Rehber tipleri](<../app/src/guide/guide-contract.ts>) amaç, önkoşul, açıklama, işlem, beklenen sonuç, yardım ve başarı ölçütünü taşır. Katalog kimlikleri/bağımlılıkları, aktif adım/faz ve tamamlanma geçmişi doğrulanır; bilinmeyen, yinelenen veya önkoşulu eksik adım reddedilir.
- **Gerçek tamamlanma koşulu:** Başarı, adaptör sonucunun içindeki ölçüt kimliğiyle de eşleşen güncel kanıt ister. `completeGuideStep` yalnız aktif Uygula adımında bu kanıtla geçmişi günceller; düğme/işlem başarısı veya faz değişimi tek başına yeterli değildir. Kaydedilmiş tamamlanma kimlikleri geçmiş bilgisidir, güncel hizmet başarısı için yeniden değerlendirme gerekir.
- **Tek kayıt adayı:** [Kayıt sözleşmesi](<../app/src/storage/save-contract.ts>) biçim/sürüm 1, katalog revizyonu, şirketin bütün modül durumları ve rehberin adım/faz/geçmiş bilgisini birlikte taşır. Saf fonksiyonlar yalnız ayrılmış aday veya açıklamalı hata döndürür; mevcut duruma ve tarayıcı deposuna yazmaz.
- **Uyumluluk ve dönüşüm:** Bozuk veri, bilinmeyen sürüm, farklı şirket kaynağı ve farklı rehber revizyonu sessizce uygulanmaz. Eski ham v2 ve dışa aktarma zarfı `legacy-needs-migration` olarak tanınır; gerçek alan eşlemesi APP-06'da yapılacaktır. Eski kayıtta bulunmayan rehber adımı uydurulmaz, özgün kayıt silinmez.
- **İşlem/kayıt uyumu:** [Ortak JSON denetimi](<../app/src/core/json-value.ts>) hem işlemde hem kayıtta kullanılır. Map/Date/fonksiyon/undefined, sonlu olmayan sayı, döngü ve gizli alan kayıpsızmış gibi kabul edilmez; modül değerlerinin derinliği iki tarafta aynı seviyeden ölçülür. Başarılı JSON işlemleri sonrası kayıt üretimi sınır derinlikleriyle sınandı.
- **Uzman incelemesi:** Ağ ve sistem uzmanları yetkili BT kapsamını salt okunur inceledi. Ağ yolu, DNS/servis durumu, kimlik/grup, güvenlik izni ve uygulama hazır oluşu ayrı tutuldu. Ağ başarısının servis/izin adımını tamamlamadığı negatif test eklendi. IP/VLAN kararları APP-07, servis/DNS APP-08, grup/izin APP-09'da kullanıcıya bırakıldı; yeni teknik değer seçilmedi.
- **Kontrol sınırı:** Genel kayıt zarfı ayrıntılı gelecek BT alanlarının semantiğini doğrulamaz; bu iş ilgili adaptörlere aittir. Dosya boyutu/kota, iki sekme, atomik IndexedDB ve JSON içe aktarma arayüzü APP-06'da sınanacaktır. Harici lab, gerçek altyapı veya yayın sonucu iddia edilmez.

**APP-03.2 bağımsız doğrulama:** Verifier nihai diskte tür/lint ve 6 dosyada 81 birim testini bağımsız çalıştırdı. Ölçüt kimliği, JSON işlem/kayıt uyumu ve derinlik sınırı bulguları düzeltildi ve yeniden doğrulandı; kalan bulgu yok. Korunan 16 kaynak dosyası aynı; bağımsız kontrolde 101 belge/bölüm bağlantısı ve diff biçimi geçti, son belge güncellemesi sonrası ana ajan bağlantıları yeniden kontrol etti. Ana ajanın son üretim derlemesi geçti. Ara kodda bağımsız tam hat ve Chromium akışı geçti; son değişiklikler arayüz dışı olduğu için nihai tür/lint/birim/derleme tekrarlandı, tarayıcı tekrarlanmadı. APP-03.2 ve APP-03 iş paketi tamamlandı; M1 ofis aktarımını bekliyor.

### APP-04 - Mevcut 3B ofisin aktarılması

- [x] **APP-04.1 - Onaylı ofisi yeni uygulamaya taşı.**
  - [x] APP-04.1.1 - Oda, masa, personel ve sistem odası verisini tek kaynaktan yükle; 44 kişiyi sahnede kaynak kimlikleriyle doğrula.
  - [x] APP-04.1.2 - Sahne çizimi, kamera ve seçim davranışını ortak şirket durumundan ayır; açma/kapatmada kaynakları temizle.
  - [x] APP-04.1.3 - Eski ve yeni sahneyi aynı açıdan karşılaştır; oda/masa seçimlerini ve mevcut görünüm kararlarını doğrula.

#### APP-04.1 aktarım ve doğrulama kanıtı

- **Kaynak ve kimlik:** [Üretici](<../app/scripts/company-reference.mjs>) yetkili [sahne JSON'unu](<02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/ofis-sahnesi.json>) şirket belgeleriyle doğrulayıp Git dışında tutulan sahne çıktısını üretir. [Kimlik testi](<../app/tests/unit/office-scene-data.test.ts>) 29 oda, 44 kişi/masa, 45 donatı ve sistem odasındaki iki şematik kabini doğruladı; ikinci elle düzenlenen liste yoktur.
- **Uygulama:** [Sahne bileşeni](<../app/src/scene/OfficeScene.tsx>) kamera, seçim ve WebGL kaynaklarını yönetir; [geometri modülü](<../app/src/scene/office-geometry.ts>) yerleşimi çizer. Sahneyi kapatıp yeniden açma, oda ve masa seçimi, görünür vurgu ve 45°/90° kamera yerel Chromium'da geçti. Ortak şirket durumu ve rehber/kayıt sözleşmesi bu çizim katmanına karıştırılmadı.
- **Görsel karşılaştırma:** Ana ajan eski prototip ile yeni üretim önizlemesini aynı genel kamera açısından tarayıcıda karşılaştırdı; oda/masa/koridor ve sistem odası yerleşimi korundu. Bağımsız incelemenin kaidenin zemini örttüğü bulgusu eski kotlarla düzeltildi; son görüntüde oda ve koridor zeminleri görünür. Görsel çizim ayrıntıları piksel düzeyinde aynı değildir; kaynak kimlikleri ve temel görünüm/etkileşim kararları doğrulandı.
- **Kontroller ve sınır:** Son `npm run verify` tür/lint, 82 birim testi, 2 Chromium testi ve üretim derlemesini geçirdi. Kaynak sayısını arayüzde referanstan okuma ve şematik kabini seçilebilir kılma değişiklikleri sonrası tür/lint/derleme tekrar geçti. 16 korunan kaynak dosyasının SHA-256 değeri aynı; [Three.js MIT bildirimi](<../app/public/licenses/three-MIT.txt>) kaynakla birebir ve üretim paketinde var. Son derleme yaklaşık 786 kB JavaScript parçası için optimizasyon uyarısı verdi; performans bütçesi APP-13.2'de ölçülecek. Eski prototip silinmedi, yayın yapılmadı.
- [x] **APP-04.2 - Sahneye erişimi ve hata durumlarını tamamla.**
  - [x] APP-04.2.1 - Etiketler yanında kişi/birim/oda araması kur; sonuca odaklanırken aktif rehber adımını koru.
  - [x] APP-04.2.2 - Seçilen öğenin kısa kartını ve Göreve dön eylemini kur; kart kapatılınca yanlış seçim veya kayıt değişikliği oluşmasın.
  - [x] APP-04.2.3 - Yükleniyor, eksik dosya, WebGL desteklenmiyor ve sahne kaybı durumlarını anlaşılır geri bildirimle ele al.

**Bitiş ölçütü:** Onaylı ofis korunuyor; arama, kamera ve seçim çalışıyor; sahne hatası sessiz boş ekran oluşturmuyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** APP-04.1 kanıtı yukarıda; verifier rolü kaynak, kod, kamera/vurgu/durum, lisans ve düzeltmeleri bağımsız denetledi. Son tarayıcı görüntüsünü ana ajan gözledi. APP-04.2 kanıtı aşağıda; verifier üç alt ölçütü ve APP-04 bitiş ölçütünü bağımsız geçti (üç P3 notu düzeltildi ve yeniden doğrulandı). APP-04 paket kapısı ve M1 kapandı.

#### APP-04.2 uygulama kanıtı (bağımsız doğrulandı)

09.12.2026 - Ana ajan uyguladı; verifier rolü güncel diskte bağımsız kontrol etti, P3 düzeltmeleri yeniden doğrulandı.

- **Arama:** [Arama dizini](<../app/src/scene/office-search.ts>) üretilmiş sahne JSON'undan 44 kişi/masa ve 29 odayı türetir; ikinci elle liste yoktur. Türkçe katlamalı (İ/ı, ş/ğ/ü/ö/ç ve ASCII yazım) kişi adı, birim kodu/adı ve oda adı/kimliğiyle aranır. Sonuç seçilince [sahne bileşeni](<../app/src/scene/OfficeScene.tsx>) kamerayı öğeye odaklayıp vurgular; rehber arayüzü ve kalıcı kayıt henüz olmadığından aktif rehber adımı ve kayıt bu yoldan etkilenmez.
- **Kart:** Seçim kartında kimlik, oda ve birim bilgisi; **Göreve dön** (kartı kapatır, odağı sahne alanına döndürür, vurguyu korur) ve **Kapat** (kartı ve vurguyu temizler) eylemleri var. Tarayıcı testi kart kapatma sonrası `localStorage` anahtar sayısının değişmediğini doğruladı.
- **Hata durumları:** Yükleniyor göstergesi; eksik/bozuk sahne verisinde [doğrulama](<../app/src/scene/office-geometry.ts>) ve çizim hatasında anlaşılır metin; WebGL açılamadığında ayrı metin; sahne bağlantısı kaybında (`webglcontextlost`) durma ve metin. Hata hâlinde sahne ve ölü kamera düğmeleri kaldırılır; açıklama ve **Sahneyi yeniden dene** sahne alanının içinde ortalı panelde görünür, destek hâlâ yoksa yeniden deneme hatayı tekrar gösterir. Erken çıkışlar WebGL bağlamını da bırakır; çizim döngüsündeki hata "yükleniyor"da takılmadan aynı hata yoluna döner. Sessiz boş ekran oluşmaz.
- **Kontroller:** Ana ajanın son `npm run verify` hattı tür/lint, 90 birim testi (arama dosyasında 8 test) ve 6 Chromium testi (arama→kart→Göreve dön/Kapat, sonuçsuz arama, WebGL yok, sahne kaybı→yeniden deneme) ile üretim derlemesini geçirdi. Ana ajan üretim önizlemesinde arama kutusu, hazır sahne ve WebGL hata panelini gözledi. Korunan prototip/şirket belgelerine dokunulmadı; ürün kodu değişiklikleri yalnız `app/src/app`, `app/src/scene` ve `app/tests` altındadır; ayrıca bu plan güncellemesi ile ajan model eşlemesi ([sync_agents.py](<../.agents/sync_agents.py>), [.opencode/agents/verifier.md](<../.opencode/agents/verifier.md>)) vardır.
- **Sınır:** Bağımsız verifier alt ajanı önce model kullanılamadığı için açılamadı; kullanıcının onayıyla OpenCode verifier eşlemesi hızlı modele alınarak kontrol tamamlandı (Codex/Antigravity setleri değişmedi). Bozuk sahne verisinin tam kullanıcı paneli, verinin derleme zamanı importu nedeniyle kaynak değiştirmeden tarayıcıda tetiklenemedi; yol birim ve kod kanıtıyla doğrulandı. Uzak CI/yayın ve performans bütçesi değişmedi.

### APP-05 - Rehber ve sade ekran akışı

- [x] **APP-05.1 - Rehber merkezli arayüzü uygula.**
  - [x] APP-05.1.1 - Başla ve kayıt varsa Kaldığım yerden devam et girişini, bölüm/adım bilgisini tasarla; mevcut kayıtta yeni başlangıç/sıfırlama için yedekleme ve açık kullanıcı eylemi belirle.
  - [x] APP-05.1.2 - Öğren ve Uygula fazlarını aynı panelde kur; görev, beklenen sonuç ve durum her adımda görünür olsun.
  - [x] APP-05.1.3 - Ayrı Ofis/Ayarlar/Ağ testi sekmelerindeki işlevleri görev içi araçlara taşı; gereksiz ana menü girişlerini kaldır.
- [x] **APP-05.2 - Görevden işlemi ve sonucunu yönet.**
  - [x] APP-05.2.1 - Yapılandır ve Sonucu dene kartlarını ilgili hedefe bağla; aç/kapat/yeniden aç aynı rehber bağlamını korusun.
  - [x] APP-05.2.2 - Aktif adıma uygun araçları öne çıkar; hata durumunda neden ve ilk düzeltme eylemini göster.
  - [x] APP-05.2.3 - Dersleri gezmek ile tamamlamak arasını ayır; önkoşulsuz/boş durumda yanlış başarı oluşmadığını test et.

**Bitiş ölçütü:** Kullanıcı tek panelden ne öğreneceğini, ne yapacağını ve sonucu görebiliyor; arama/ayar/test rehberden koparmıyor.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** APP-05.1 ve APP-05.2 kanıtları aşağıda; verifier her iki ana görevin alt ölçütlerini ve tek-panel bitiş ölçütünü bağımsız geçti. APP-05.2'deki düşük bulgu (kart kapalıyken başarı metni) giderildi ve yeniden doğrulandı. APP-05 paket kapısı kapandı.

#### APP-05.1 uygulama kanıtı (bağımsız doğrulandı)

09.12.2026 - Ana ajan uyguladı; verifier rolü güncel diskte bağımsız kontrol etti.

- **Giriş:** Açılışta giriş paneli görünür: **Başla** ve ilerleme yokken devre dışı **Kaldığım yerden devam et**; bölüm/adım bilgisi (Başlangıç oryantasyonu, katalog indeksinden türetilen adım konumu) gösterilir. İlerleme varken Devam etkinleşir ve açık **İlerlemeyi sıfırlayıp yeniden başla** eylemi ile sınır metni (kalıcı kayıt/JSON yedeği APP-06'da; bu sürümde ilerleme oturum belleğinde, yenilemede girişe dönülür) görünür.
- **Rehber paneli:** [Rehber paneli](<../app/src/app/GuidePanel.tsx>) aynı panelde Öğren/Uygula fazlarını sunar; görev, beklenen sonuç ve durum her fazda görünür. Faz değişimi yalnız faz alanını günceller; tamamlama veya başarı üretilmez (`completeGuideStep` arayüzden çağrılmaz).
- **Katalog sınırı:** [Oryantasyon kataloğu](<../app/src/guide/guide-catalog.ts>) tek yer tutucu adım taşır; BT dersi ve BT tasarım değeri değildir. `module` alanı sözleşme gereğidir; oryantasyon kanıtı APP-05.2'de bağlandı, gerçek dersler APP-07 ve sonrasında katalogu büyütecektir. Ayrıntı [rehber sözleşmesinde](<../app/src/guide/README.md>) tutulur.
- **Araçlar:** Ayrı Ofis/Ayarlar/Ağ testi ana sekmesi yoktur (`role="tab"` sayısı 0). Arama, kamera ve sahne aç/kapat görev alanında, rehber panelinin yanında durur; arama ile seçim aktif fazı değiştirmez. **Göreve dön** artık odağı rehber paneline taşır.
- **Kontroller:** Ana ajanın son `npm run verify` hattı tür/lint, 92 birim testi (oryantasyon kataloğu dahil) ve 7 Chromium testi (giriş, Başla→panel, faz değişimi, Devam/sıfırlama, arama→kart, hata yolları) ile üretim derlemesini geçirdi; giriş ve çalışma alanı üretim önizlemesinde görsel olarak gözlendi. Verifier bağımsız tarayıcı akışında 31/31 kontrolü ve `npm run verify` hattını tekrarladı; konsol/sayfa hatası yok, `localStorage` boş kaldı.
- **Sınır:** Seçim kartı sahne katmanıdır ve alt-sol sahne alanını kısmen örter; dar ekran ve dokunmatik değerlendirmesi APP-13.2'dedir. Kalıcı kayıt APP-06'dadır. Yalnız Chromium sınanmıştır.

#### APP-05.2 uygulama kanıtı (bağımsız doğrulandı)

09.12.2026 - Ana ajan uyguladı; verifier rolü güncel diskte bağımsız kontrol etti ve düşük bulgu düzeltildikten sonra yeniden doğruladı.

- **Kartlar ve bağlam:** [Rehber paneli](<../app/src/app/GuidePanel.tsx>) **Yapılandır** kartıyla hedef araca (arama kutusuna) odaklanır; **Sonucu dene** kartı beklenen sonucu denetler. Kart açma/kapatma, sahne kapat/aç ve başlangıca dön/devam sonrasında adım, faz ve tamamlanma geçmişi korunur.
- **Kanıt ayrımı:** [Kanıt adaptörü](<../app/src/guide/orientation-evidence.ts>) yalnız Uygula fazında, bir kişi/masa seçiliyken ve seçim kartı görünürken `completeGuideStep` kanıtı üretir. Öğren fazında seçim, seçim yokluğu, kişi/masa dışı seçim ve kapalı kart tamamlamaz; ilerleme değişmez.
- **Hata geri bildirimi:** Her başarısız denemede neden metni ve ilk düzeltme eylemi (Uygula fazına geç, arama kutusuna odaklan veya seçim kartını aç) panelde `role="alert"` ile görünür. Uygula fazında arama aracı turuncu vurgu ve "görev aracı" etiketiyle öne çıkar; tamamlanınca vurgu kalkar.
- **Kontroller:** Ana ajanın son `npm run verify` hattı tür/lint, 96 birim testi (kanıt adaptörü dahil) ve 9 Chromium testi ile üretim derlemesini geçirdi; çalışma alanı üretim önizlemesinde görsel olarak gözlendi. Verifier tam hattı ve bağımsız tarayıcı akışlarını tekrarladı; konsol/sayfa hatası yok, `localStorage` boş kaldı. Kart kapalıyken başarı metni bulgusu giderildi: kapalı kart artık tamamlamaz ve ilk eylem kartı yeniden açar.
- **Sınır:** Oryantasyon kanıtı seçimden türetilen yer tutucu bir değerlendirmedir; gerçek BT adımları kendi modül kanıtlarını APP-07 ve sonrasında üretecektir. Kalıcı kayıt APP-06'dadır. Yalnız Chromium sınanmıştır.

### APP-06 - Yerel kayıt, devam ve yedekleme

- [x] **APP-06.1 - Birleşik yerel kayıt ve devamı uygula.**
  - [x] APP-06.1.1 - IndexedDB kayıt katmanını sürümlü şemayla kur; şirket durumu ve rehber ilerlemesini tutarlı tek kayıt olarak yaz.
  - [x] APP-06.1.2 - Sayfa yenileme ve tarayıcıyı yeniden açmada adım/faz/cihaz/bağlantı/ayarların geri geldiğini test et.
  - [x] APP-06.1.3 - Depolama reddi, kota, kayıt hatası ve iki açık sekme çakışmasını ele al; kullanıcıya kaydedilmedi durumunu göster.
- [x] **APP-06.2 - Yedekleme ve eski kayıt geçişini uygula.**
  - [x] APP-06.2.1 - JSON indir/yükle, dosya boyutu/şema/sürüm/kimlik ilişkisi doğrulaması ve geri dönüş kopyası ekle; geçici alanda doğrulanan kaydı atomik uygula.
  - [x] APP-06.2.2 - Aynı origin'deki eski localStorage kaydını doğrulanmış aktarım ve tekrar çalıştırma kontrolüyle taşı; farklı origin'den eski uygulamanın JSON çıktısıyla aktar, başarılı yeni kayıt görülmeden eskiyi silme.
  - [x] APP-06.2.3 - Ayrı tarayıcı profili ve farklı yayın adresinde kayıtların ayrı kaldığını, JSON ile elle taşındığını test et; kayıt kaybı sınırını arayüzde açıkla.
- [x] **APP-06.3 - İlk küçük uçtan uca uygulamayı doğrula.**
  - [x] APP-06.3.1 - Mevcut ağ motorunu sınırlı bir adaptörle kullanarak aynı 44 kişilik ofiste tek rehber adımından cihaz yerleştir ve bağlantı kur; ortak duruma ve kayda bağla. Ağ modülünün tam ayrıştırmasını APP-07'de tamamla.
  - [x] APP-06.3.2 - Sayfayı yenileyip aynı görev/cihaz/bağlantıya dön; JSON yedeğini ayrı profilde yükleyip aynı sonucu doğrula.
  - [x] APP-06.3.3 - Bu dilimi statik üretim önizlemesinde dene; hesap erişimi varsa erken Cloudflare demosunu ayrıca dene ve sınırlı kapsamını yaz. Hesap erişimi yoksa yerel üretim kontrolüyle modül geliştirmesine geç, gerçek yayın kontrolünü APP-14'te açık tut.

**Bitiş ölçütü:** İlk görev/cihaz/bağlantı dilimi statik çıktıda çalışıyor; kapatıp açınca aynı durumdan devam ediyor, yedek geri yükleniyor ve bozuk dosya mevcut kaydı bozmuyor. Bu kapı geçmeden bütün BT modüllerini genişletme.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** APP-06.1, APP-06.2 ve APP-06.3 kanıtları aşağıda; Codex yeniden kontrolünün iki bulgusu giderildi ve bağımsız verifier yeniden doğruladı. APP-06 paketi ve M2 kapandı.

#### APP-06.1 önceki uygulama kanıtı (yeniden kontrol bulguları aşağıda)

09.12.2026 - Ana ajan uyguladı; verifier rolü iki turda bağımsız kontrol etti (giriş metni, bozuk kayıt mesajı ve belge düzeltmeleri yeniden doğrulandı).

- **Kayıt katmanı:** [IndexedDB katmanı](<../app/src/storage/indexeddb-save.ts>) sürümlü tek kaydı sıra numaralı zarfla saklar; yazma öncesi kayıt sözleşmesi doğrulaması zorunludur. Açılışta geçerli kayıt yüklenir, bozuk kayıt uygulanmadan bildirilir; güvenli tam sayı olmayan zarf sırası ayrıca bozuk kayıt olarak ele alınır.
- **Devam:** İlerleme değişimleri otomatik yazılır ("Kayıt güncel" göstergesi). Sayfa yenileme ve tarayıcıyı yeniden açmada adım/faz/tamamlanma geri gelir; girişte **Kaldığım yerden devam et** etkinleşir. Bu dilimde cihaz/bağlantı durumu henüz üretilmediği için zarf bu alanları ileride taşıyacak yapıda saklanır.
- **Hata ve çakışma:** Depolama yoksa/bozuksa hata bandı görünür ve sekme yine çalışır; kaydedilemedi durumu gizlenmez. İki sekme çakışmasında eski sıra numarasıyla yazan sekme çakışma bandını alır; sessiz üzerine yazma yoktur, zorla kaydetme ayrı açık eylemdir.
- **Kontroller:** Ana ajanın son `npm run verify` hattı tür/lint, 98 birim testi ve 12 Chromium testi ile üretim derlemesini geçirdi. Verifier tam hattı, bağımsız tarayıcı akışlarını (kalıcılık, iki sekme, depolama yokluğu, bozuk kayıt ve gerçek tarayıcı yeniden açma) tekrarladı; konsol/sayfa hatası yok, `localStorage` yazılmadı.
- **Sınır:** Elle bozulmuş zarf durumunda arayüzde onarım düğmesi yoktur; durum açıkça bildirilir ve kayıt değiştirilmez (içe aktarma/geri dönüş yolu APP-06.2'dedir). Kota hatası fiilen doldurularak tetiklenmedi; genel depolama reddi yolu doğrulandı. Yalnız Chromium sınanmıştır.

#### APP-06.1 Codex yeniden kontrolü — 09.12.2026

Kullanıcının son commit sonrası kontrol isteği kapsamında mevcut değişiklikler incelendi; uygulama kodu değiştirilmedi, commit yapılmadı. Son commit `ff2f9d8` (APP-05.2). Testler kişisel kayıttan ayrı geçici Chromium profillerinde yürütüldü.

- **Normal akış:** `http://127.0.0.1:5173/` üzerinde kullanıcının 1–11 kontrolü geçti: boş giriş, Öğren/Uygula, turuncu görev aracı, kişi kartı, tamamlama, yenileme, devam, Chromium işlemini tamamen kapatıp aynı profille açma, iki sekme çakışması/isteyerek kaydetme ve sıfırlama. `records/current` zarfında `record.guide` ve `record.company` var; `localStorage` boş kaldı. Normal akışta konsol/sayfa hatası gözlenmedi.
- **Bulgu 1 — bozuk kayıt korunmuyor:** Sıra numarası geçerli, `record` içeriği bozuk bir zarf yüklenince hata gösteriliyor. Ardından **Başla** seçilince ayrı bir üzerine yazma onayı olmadan yeni kayıt yazılıyor; bozuk içerik kayboluyor. [Uygulama](<../app/src/app/App.tsx>) bozuk kaydın sırasını alıyor; [IndexedDB katmanı](<../app/src/storage/indexeddb-save.ts>) yazmadan önce yalnız sıra alanına baktığı için bu kaydı korumuyor. Önceki “bozuk kayıt değiştirilmez” iddiası bu senaryoda geçerli değil.
- **Bulgu 2 — tek sekmede yanlış çakışma:** Yazma henüz tamamlanmadan Uygula → Öğren değişiminde önceki yazma depoya ulaşabiliyor, ancak iptal edilmiş effect sonucu sıra referansına işlenmiyor; sonraki yazma kendi önceki yazmasını başka sekme sanıyor. Tarayıcıda transaction tamamlanma bildirimi 300 ms geciktirilip ikinci faz değişimi 100 ms sonra yapılarak tek sekmede tekrar üretildi. Kullanıcı “Başka bir sekme…” bandını görüyor, son faz otomatik kaydedilmiyor. Yazmalar sıraya alınmalı ve tamamlanan yazmanın sırası kaybolmamalı.
- **Güncel otomatik hat:** Tür/lint, 98 birim testi ve üretim derlemesi geçti. İlk Chromium koşusunda 11/12 geçti, bir seçim kartı testi 30 saniye sınırına takıldı. Diğer tarayıcı süreçleri bitince tek başına tekrarlanan `npm run test:e2e` 12/12 geçti (2,1 dakika). Mevcut testler aşağıdaki iki hata senaryosunu kapsamıyor; ek geçici tarayıcı scriptleriyle tekrar üretildiler.
- **Ek hata kontrolü:** `put` sırasında enjekte edilen `QuotaExceededError` kullanıcıya “Depolama alanı doldu” ve “Kaydedilemedi” olarak gösterildi. Gerçek disk/kota doldurulmadı.
- **Sınır:** Tarayıcı simülasyonu ve yerel web uygulaması sınandı; kontrollü BT labı veya canlı yayın kontrolü yapılmadı. Cihaz/bağlantı üreten akış APP-06.3'te; bu kontrolde bu alanların gerçek kullanım sonrası geri yüklenmesi kanıtlanmadı. Yalnız Chromium kullanıldı. Geçici script ve ekran görüntüleri depo dışındadır.
- **Düzeltme (09.12.2026, OpenCode):** İki bulgu giderildi — bozuk kayıt otomatik yazmayla korunur ve yalnız açık **Bozuk kaydı yenisiyle değiştir** eylemiyle onarılır; yazmalar tek kuyrukta sıralanır, tamamlanan yazmanın sırası kaybolmaz. Giriş onarımı force yazar, zarf sırası record eksik olsa da taşınır ve güvenli tam sayı olmayan sıra bozuk zarf olarak ele alınır. Regresyon testleri (bozuk kayıt koruması/onarıma, hızlı faz değişimi) eklendi; bağımsız verifier yeniden doğruladı.

#### APP-06.2 uygulama kanıtı (bağımsız doğrulandı)

09.12.2026 - Ana ajan uyguladı; verifier rolü güncel diskte bağımsız kontrol etti.

- **JSON yedek:** [Aktarma katmanı](<../app/src/storage/save-transfer.ts>) yedeği indirir; içe aktarma boyut sınırı ve sözleşme doğrulamasından geçici alanda geçer, uygulamadan önce geri dönüş kopyası saklanır ve kayıt atomik yazılır. Bozuk ya da uyumsuz dosya mevcut kaydı değiştirmez; yanlış sürüm ve uyumsuz bağlam açık mesajla reddedilir.
- **Eski kayıt göçü:** [Göç katmanı](<../app/src/storage/legacy-migration.ts>) aynı adresteki v2 kaydını ve dışa aktarma zarfını tanır; ağ verisi `network` modül değerleri olarak korunur, rehber ilerlemesi uydurulmaz. Yeni kayıt yazılıp geri okunarak doğrulandıktan sonra eski kayıt silinir. Göçen cihazlar bu dilimde sahnede görüntülenmez.
- **Profil/adres sınırı:** Kayıt profil ve adrese bağlıdır; ayrı profilde kayıt kendiliğinden gelmez, JSON yedekle taşınır (tarayıcı testiyle doğrulandı). Arayüz, kayıt kaybı sınırını ve JSON taşıma yolunu yazar.
- **Kontroller:** Ana ajanın son `npm run verify` hattı tür/lint, 104 birim testi ve 17 Chromium testi ile üretim derlemesini geçirdi. Verifier tam hattı ve bağımsız tarayıcı akışlarını tekrarladı; konsol/sayfa hatası yok, kişisel kayıtlara dokunulmadı.
- **Sınır:** Kota hatası genel depolama reddi yoluyla doğrulandı, disk fiilen doldurulmadı. Yalnız Chromium sınanmıştır; farklı adres ayrımı test altyapısında ayrı bağlam/profil ile, canlı yayın adresinde ayrıca APP-14'te doğrulanacaktır.

#### APP-06.3 uygulama kanıtı (bağımsız doğrulandı)

09.12.2026 - Ana ajan uyguladı; verifier rolü güncel diskte bağımsız kontrol etti.

- **Sınırlı adaptör:** [Ağ dilimi adaptörü](<../app/src/modules/network/network-slice.ts>) korunan prototip motorunun `validateLinkCandidate` doğrulamasını salt okunur kullanır; motor dosyası değişmedi. Dilim tek masaüstü cihaz + tek erişim anahtarı (Access-SW-01, cat6) ile sınırlıdır; tam topoloji APP-07'dedir.
- **Uçtan uca adım:** [Rehber kataloğu](<../app/src/guide/guide-catalog.ts>) revizyonu `slice-1` oldu; oryantasyon tamamlanınca panel dilim adımına ilerler. Seçili masaya cihaz yerleştirilir (sahnede işaret görünür), anahtara motor onayıyla bağlanır; cihaz ve bağlantı şirket durumunun `network` modülünde kayıtla birlikte taşınır. Kanıt, motorun güncel doğrulamasını ister; Öğren fazı, cihazsız ve bağlantısız denemeler tamamlamaz.
- **Devam ve yedek:** Yenilemede görev, cihaz ve bağlantı sürer; JSON yedek ayrı profilde yüklenince aynı sonuç gelir (birim ve tarayıcı testleriyle doğrulandı). Eski katalog revizyonundaki kayıtlar sessizce taşınmaz; uyumsuzluk bandı ve açık onarım yolu çalışır.
- **Kontroller:** Ana ajanın son `npm run verify` hattı tür/lint, 107 birim testi ve 18 Chromium testi ile üretim derlemesini geçirdi (e2e üretim önizlemesinde koşar); çalışma alanı üretim önizlemesinde görsel olarak gözlendi. Verifier tam hattı ve statik önizlemede bağımsız akışı tekrarladı; motor dosyası ve korunan belgeler değişmedi.
- **Sınır:** Hesap erişimi doğrulanmadığı için erken Cloudflare demosu denenmedi; yerel üretim önizlemesiyle geçildi, gerçek yayın APP-14'te açık tutulur. Rehber sıfırlaması yalnız ilerlemeyi sıfırlar; şirket durumundaki cihaz/bağlantı korunur ve tamamlama motor yeniden doğrulamasından geçer. Yalnız Chromium sınanmıştır.

### APP-07 - Ağ ve iletişim modülü

- [x] **APP-07.1 - Mevcut ağ motorunu uzman modülüne ayır.**
  - [x] APP-07.1.1 - Cihaz/port/kablo/PoE/kapsama ve topoloji kurallarını sahne çizimi ile ders metninden ayır; mevcut doğru davranışlar için karşılaştırma testleri ekle.
  - [x] APP-07.1.2 - Fiziksel bağlantı ve adresleme gereksinimlerini kullanıcıya seçeneklerle sun; seçilen VLAN/IP/erişim değerlerini yetkili BT belgesinde kaydet.
  - [x] APP-07.1.3 - Bağlantı, IP atama, ağ geçidi erişimi ve paket sonucunu diğer modüllere ortak sözleşmeyle sun.
- [ ] **APP-07.2 - Ağ rehberini bütün şirkete uygula.**
  - [ ] APP-07.2.1 - Uç cihaz, kablolama, switch/PoE/Wi-Fi, uplink, VLAN, IP/DHCP ve paket akışını küçük Öğren/Uygula adımlarına ayır. Önceki kısa adımlar ve toplu kurulum araçları korunur; her kavramın gerekçesi, kullanıcı işlemi ve gözlenen sonucu ayrıntılı ders akışında yeniden doğrulanır.
  - [ ] APP-07.2.2 - Beklenen istemci IP/maske/ağ geçidini göster; boş topoloji, kopuk kablo, eksik trunk ve dolu havuz örneklerini kullanıcıya denetip neden, ilk düzeltme eylemi ve düzeltme sonrası sonucu rehberde doğrula.
  - [ ] APP-07.2.3 - 44 çalışanın uygun uç bağlantısını ve ortak yazıcı/AP/telefon gibi ek cihazları değerlendir; çalışan ağ yolunu göster. Ortak yazıcının kurulum ve ağ erişimi adımı eklenir. Güvenlik politikasıyla izin/ret kabulü APP-09.2 ve APP-13'te yapılır.
  - [ ] APP-07.2.4 - Uçtan uca ders sırasını ve kapsamını belirle: şirket ihtiyaçları ve mevcut onaylı topolojiden başlayıp cihaz/port/kablo, erişim, VLAN/trunk, IP/DHCP, yönlendirme/WAN, hata giderme ve son ağ kabulüne ilerleyen ders haritasını hazırla. Her dersin önkoşulu, Öğren açıklaması, Uygula işlemi, beklenen sonucu ve başarı/başarısızlık kanıtı belli olsun; bölüm uygulamada bulunabilir ve adımlar arasında gezilebilir olsun. Kavram açıklamaları için [Öğrenme Rehberleri](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/Öğrenme Rehberleri/01 - Ağ Departmanı ve Temel Kavramlar.md>) kullanılır; görev takibi burada kalır.
  - [ ] APP-07.2.5 - Fiziksel kurulumu öğret ve uygulat: sistem odası, çekirdek/erişim anahtarı ve uç cihaz rollerini topoloji üzerinde açıkla; cihazın yeri, port kapasitesi, kablo türü ve bağlantı uçlarını göstererek bir örnek yolu kullanıcıya kurdur. Yanlış port/kablo ve bağlantısız uçta nedeni göster; doğru bağlantıdan sonra hat durumunu yeniden denetle. 44 masaya yayma aracı örnek kurulumu ve sonucu anlamanın yerine geçmesin.
  - [ ] APP-07.2.6 - PoE ve kablosuz erişimi ayrıntılandır: AP ve IP telefonun veri/enerji bağımlılıklarını, PoE desteği ve bütçesini, kablosuz istemci ilişkilendirmesi ve simüle kapsama sonucunu açıkla ve uygulat. PoE yok/yetersiz ve kablosuz bağlantı yok durumlarında düzeltme sonrası sonucu denetle; ortak yazıcıyı ağa ekleyip ağ erişimini göster. Yazdırma servisi kurulumu bu ağ dersinin kabulü değildir.
  - [ ] APP-07.2.7 - VLAN ve trunk kurulumunu öğret ve uygulat: onaylı plandaki birim/ağ eşlemesini, uç portunun access rolünü ve anahtarlar arası trunk/uplink rolünü açıkla. Kullanıcı bir uç ve uplink üzerinde ayarı yapıp sonucunu görsün; eksik/yanlış VLAN veya trunk durumunu oluştur, düzelt ve yolun geri geldiğini doğrula. Onaylı VLAN değerlerini [yetkili BT belgesinden](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>) kullan.
  - [ ] APP-07.2.8 - IP ve DHCP kurulumunu öğret ve uygulat: alt ağ, maske, ağ geçidi ve DHCP havuzunun ilişkisini onaylı plan üzerinden açıkla. Seçili istemcinin aldığı gerçek değerleri beklenenlerle karşılaştır; adres alamama, yanlış alt ağ/geçit ve havuz doluluğunu ayrı nedenlerle gösterip düzeltme sonrası yeniden dene. 44 uç için adresleme özetini sun; sunucu modülünün DNS hizmeti kurulumunu bu adıma taşıma.
  - [ ] APP-07.2.9 - Yönlendirme ve WAN çıkışı dersini ekle: aynı VLAN, farklı VLAN, ağ geçidi ve WAN hedefi yollarını ayırt et; çekirdek, yönlendirici/firewall ve WAN bağlantısının sorumluluğunu açıkla. Onaylı erişim planıyla birden fazla VLAN'dan istemci–ağ geçidi–WAN hedefi yolunu motor sonucuyla göster; eksik uplink/geçit/WAN bağlantısında başarısızlığı ve düzeltme sonrası başarıyı denetle. Gerçek internet bağlantısı kurulmaz; yeni teknik değer gerekiyorsa kullanıcı seçimi yetkili BT belgesine kaydedilmeden kesinleştirilmez. ACL oluşturma ve yasak erişim kabulü APP-09.2'de kalır.
  - [ ] APP-07.2.10 - Rehbere katmanlı hata giderme alıştırmaları ekle: kullanıcı belirtiyi incelesin, fiziksel hat/enerji, VLAN/trunk ve IP/geçit kontrolleri arasından uygun olanı seçsin, nedeni düzeltsin ve tekrar denesin. Yanlış müdahale başarı sayılmasın; kontrollü arıza denemeleri diğer cihazları ve mevcut ilerlemeyi kaybettirmesin. Bu görev ağ dersinin alıştırmalarıdır; modüller arası arıza senaryoları APP-12'de kalır.
  - [ ] APP-07.2.11 - Genişletilen rehberi sıfır kayıttan son ağ kabulüne kadar doğrula: örnek yolu kullanıcı işlemleriyle kur, 44 çalışana yay, uygun ek cihazları ve farklı VLAN'lardan temsilî ağ geçidi/WAN yollarını sonuçlarıyla göster. Her dersin olumlu ve olumsuz sonucunu, düzeltme sonrası yeniden denemeyi, yenileme ve JSON yedek geri yükleme sonrasında ilerleme/şirket durumunun korunmasını doğrula. Katalog sürümü değişirse önceki kayıtlar için veri kaybı yaratmayan uyumluluk veya açık kurtarma yolunu sına. Tür/lint, ilgili birim ve tarayıcı kontrolleri ile bağımsız kabul incelemesinin kanıtlarını kaydet; çalıştırılmayan ortamları ayrı belirt.

**Uygulama sırası / sorumluluk:** İlk alt görev APP-07.2.4'tür; ardından APP-07.2.5–APP-07.2.10 dersleri ve APP-07.2.11 kabulü gelir. APP-07.2.1–APP-07.2.3 üst kapsam ölçütleri bu teslimlerle yeniden doğrulanır. Ağ uzmanlığı içerik ve davranışı, UX/rehber ve frontend uzmanlıkları kullanıcı akışını, QA kabul kontrollerini kapsar; uzman seçimi [Ajan ve Skill Rehberi](<Ajan ve Skill Rehberi/README.md>) üzerinden yapılır. Yeni BT tasarım kararlarını kullanıcı verir. Efor: Büyük; kesin takvim verilmedi.

**Bitiş ölçütü:** Kullanıcı aynı şirketin boş ağ durumundan başlayarak nedenini anlayıp bir örnek yolu kendisi kurar, kurulumu 44 çalışana ve uygun ek cihazlara yayar; fiziksel bağlantı, PoE/Wi-Fi, VLAN/trunk, IP/DHCP, ağ geçidi ve WAN sonuçlarını gözler. Hatalar nedenleriyle ayrılır ve düzeltme sonrası yeniden sınanır; yalnız toplu kurulum düğmelerine basmak veya tek uçtan çekirdeğe yol bulmak tamamlanma için yeterli değildir. Devam kaydı ve JSON yedeği korunur. Simülasyon gerçek ölçüm gibi sunulmaz. Bütün alt görevler ve bağımsız kabul incelemesi geçmeden APP-07 kapatılmaz ve APP-08 başlatılmaz; servis/DNS kurulumu APP-08, güvenlik politikasıyla izin/ret kabulü APP-09, bütün modüllerin son kabulü APP-13 kapsamındadır.

**Tamamlanma kanıtı / bağımsız doğrulayıcı:** Önceki APP-07.1 ve APP-07.2 uygulama kanıtları aşağıda korunur. 10.12.2026 kullanıcı isteğiyle APP-07.2 ve APP-07 paket kapısı yeniden açıldı; önceki bağımsız kontrol genişletilen öğretim kapsamını tamamlanmış saydırmaz. Güncel kapsamın uygulaması ve yeniden bağımsız kabulü bekliyor.

#### APP-07.1 önceki teslim kanıtı (yeniden kontrol bulgusu aşağıda)

09.12.2026 - Ana ajan uyguladı; verifier rolü güncel diskte bağımsız kontrol etti.

- **Ayrım:** [Ağ modülü](<../app/src/modules/network/README.md>) motoru tek [adaptörden](<../app/src/modules/network/engine-adapter.ts>) çağırır; [donanım görünümü](<../app/src/modules/network/hardware.ts>) cihaz/port/PoE alanlarını, [topoloji katmanı](<../app/src/modules/network/topology.ts>) bağlantı doğrulama ve değerlendirme özetini, [dilimi adaptörü](<../app/src/modules/network/network-slice.ts>) yeni sınırı kullanır. Korunan motor dosyası değişmedi; ders metinleri sözleşme çıktılarına girmez, çizim sahne modülündedir.
- **Karşılaştırma testleri:** Katalog alanları, beş bağlantı durumu ve referans topoloji metrikleri motorla canlı karşılaştırılır; PoE bütçe/port yardımcıları katalog değerleriyle sınanır. Yeni modül motor davranışını korur.
- **Kullanıcı kararı kaydı:** VLAN/IP ve ACL seçenekleri kullanıcıya sunuldu; seçilen motor referans planı (VLAN 10/20/30/40/50/99/100, 10.10.x alt ağları, ağ geçidi .1, DHCP) ve motor ACL seti [yetkili BT belgesine](<../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>) işlendi; değerler motorla birebir doğrulandı.
- **Ortak sözleşme:** [Sözleşme çıktıları](<../app/src/modules/network/network-contract.ts>) bağlantı özeti, parametrik IP atama (havuz bitimi ve geçersiz CIDR durumlarıyla), ağ geçidi erişimi ve paket yolunu yapısal olarak sunar; senaryo değeri gömmez. Negatif sınır durumları testlidir.
- **Kontroller:** Ana ajanın son `npm run verify` hattı tür/lint, 113 birim testi ve 18 Chromium testi ile üretim derlemesini geçirdi. Verifier tam hattı ve motor karşılaştırmalarını bağımsız tekrarladı; motor/prototip dosyaları değişmedi.
- **Sınır:** Donanım görünümü kapsama gibi bazı motor alanlarını taşımaz; davranış motor değerlendirmesinde korunur, APP-07.2 ihtiyaca göre genişletecektir. Sözleşmenin üretim tüketicisi APP-07.2 rehberidir. Yalnız Chromium sınanmıştır; simülasyon gerçek ölçüm değildir.

#### APP-07.1 Codex yeniden kontrolü — 09.12.2026

- **Geçen akış:** Çalışan geliştirme sunucusunda `http://127.0.0.1:5173/` ayrı Chromium bağlamıyla açıldı. Giriş, Başla, Levent Özer seçimi, oryantasyon, cihaz yerleştirme, Access-SW-01 bağlantısı ve ikinci adımın tamamlanması geçti; konsol/sayfa hatası yok. Kişisel kayıtlar kullanılmadı.
- **Belge:** Yetkili BT belgesindeki yedi VLAN satırı motorun varsayılanlarıyla birebir eşleşti; ACL cümlesi beş motor kuralını yansıtıyor. Önceki kullanıcı onayının sohbet kaydı bu kontrolde mevcut değil; teknik karar değiştirilmedi.
- **Bulgu — paket yolu erişilebilirlik sayılıyor:** [Paket sözleşmesi](<../app/src/modules/network/network-contract.ts>) `findPacketPath` içinde ham kabloların grafiğini dolaşıyor; enerji, etkin bağlantı, VLAN ve paket motorunun sonucunu kullanmıyor. `ep-voip` telefon `sw-c1200-24t` PoE vermeyen anahtarına Cat6 ile bağlandığında topoloji `powered: false`, `statusCode: ERR_NO_POE`; korunan motorun `simulatePacket` sonucu `ok: false` (PoE enerji yok) iken sözleşme `reachable: true`, bir atlama döndürüyor. Diğer modüller bu sonucu paket başarısı sanabilir. APP-07.1.3 motorun gerçek paket değerlendirmesini yapısal sonuca dönüştürmeli; salt fiziksel yol gerekiyorsa ayrı anlamda sunulmalı. Bu karşı örnek mevcut testlerde yoktur.
- **Kontrol:** Tür/lint, 113 birim testi ve üretim derlemesi geçti. Üretim önizlemesinde 18/18 Chromium testi geçti (3,0 dakika); yeni PoE karşı örneği mevcut testlerin dışındadır. İncelenen dört Markdown dosyasında 117 göreli dosya bağlantısı ve diff biçim kontrolü geçti.
- **Sınır:** Yalnız yerel web uygulaması ve tarayıcı simülasyonu sınandı; kontrollü BT labı ve canlı yayın sınanmadı. Uygulama kodu değiştirilmedi; commit yapılmadı.

#### APP-07.1.3 paket sonucu düzeltmesi (09.12.2026, OpenCode)

- **Bulgu (Codex):** `findPacketPath` yalnız kablo grafiğine bakıyor; PoE almayan IP telefonda motor paket başarısızlığı dönerken sözleşme erişilebilir diyordu.
- **Düzeltme:** Erişilebilirlik artık motor değerlendirmesine bağlı: yoldaki tüm düğümler enerjili olmalı, gerçek uç cihazlar `linkUp` olmalı (pasif patch panel gibi ara düğmelerde linkUp aranmaz). Fiziksel yol tanıda korunur; reachable yalnız bu koşullar sağlanırsa true olur.
- **Regresyon:** PoE'suz anahtara bağlı `ep-voip` karşı örneği motor `simulatePacket` sonucuyla karşılaştırmalı teste eklendi; pozitif referans yolu (patch panel üzerinden) korundu. Bağımsız verifier düzeltmeyi yeniden doğruladı; tam hat 114 birim + 18 Chromium geçti.

#### APP-07.2 uygulama kanıtı (bağımsız doğrulandı)

10.12.2026 - Ana ajan uyguladı; verifier rolü güncel diskte bağımsız kontrol etti ve düzeltmeleri yeniden doğruladı. Aşağıdaki kanıt önceki teslim kapsamına aittir; yeniden açılan uçtan uca öğretim kapsamının kabulü bekliyor.

- **Adımlar:** [Rehber kataloğu](<../app/src/guide/guide-catalog.ts>) revizyonu `network-1` oldu; dilimden sonra 44 masa, kablolama, PoE/Wi-Fi, uplink/VLAN, IP/DHCP ve paket adımları küçük Öğren/Uygula görevleriyle gelir. Her adımda görev, beklenen sonuç ve durum görünür; tamamlama motor değerlendirmesiyle olur.
- **Toplu kurulum:** [Ağ rehberi adaptörü](<../app/src/modules/network/network-guide.ts>) 44 masaüstü cihazı, 19 oda anahtarını, AP/telefonu, çekirdek/uplinkleri ve onaylı plan VLAN atamasını ortak şirket durumuna yazar; cihaz ve bağlantılar kayıtla taşınır. Panel beklenen aralık/maske/geçidi ve aynı ucun gerçek değerini gösterir.
- **Hata durumları:** Boş topoloji, eksik kablo, eksik trunk/uplink ve dolu havuz denemeleri neden + ilk eylemle reddedilir; IP kanıtı atanan VLAN'ın alt ağını ister. İlk bağımsız kontrolde bulunan VLAN taşıma/panel eşleşmesi bulgusu giderildi ve motor karşı kanıtıyla yeniden doğrulandı (44 uçta uyuşmazlık 0).
- **Kapsama:** 44 çalışanın tamamı uç bağlantısına, 19 odada AP'ye sahiptir; seçili masadaki IP telefon PoE ile enerjilidir. Paket adımı uçtan çekirdeğe motor değerlendirmeli yolu gösterir; sonuçlar gerçek ölçüm gibi sunulmaz.
- **Kontroller:** Ana ajanın koşuları: tür/lint ve **116 birim testi** her seferinde geçti; Chromium koşuları makine yükü altında zaman aşımları verdi, etkilenen testler izole tekrarlarda geçti (tam akış testi 39,5 sn'de yeşil). Verifier aynı flake desenini doğruladı ve kendi tam koşusunda 18/19 e2e + izole yeşil tekrar elde etti; kod bulgusu düzeyinde engel yoktur.
- **Sınır:** Çok yollu topolojilerde paket yolu en kısa yolu seçer; alternatif yol değerlendirmesi APP-07.2 sonrası ihtiyaçta ele alınacaktır. Ortak yazıcı rehberi bu dilimde adım olarak yoktur; AP/telefon kapsanır. Yalnız Chromium sınanmıştır.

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
  - [ ] APP-14.2.2 - Derleme komutu, çıktı dizini ve yayın dalını ayarla; yayını başarılı CI doğrulamasına ve doğrulanmış derleme komutuna bağla, başarısız kontrolde gerçek yayının durduğunu sına; önizleme adresinde paketi yayımla.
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
| Uçtan uca ağ kurulum öğretimi | Önceki kısa/toplu kurulum akışı yeterli kabul edilmiyor; ders haritası, kullanıcı işlemleri, WAN ve hata giderme ile güncel kabul yukarıdaki alt görevlerde | APP-07.2.1–APP-07.2.11 |
| Ağ rehberi ve sonraki modüllerin sınırı | Ağ geçidi/WAN burada; DNS/servis kurulumu APP-08, ACL ve izin/ret APP-09, bütünleşik kabul APP-13. Yeni teknik değerler için kullanıcı seçimi gerekir | APP-07.2.4, APP-07.2.9 |
| Genişletilen rehberin kayıt uyumluluğu | Katalog değişikliğinde mevcut ilerlemenin korunması veya açık kurtarma yolu doğrulanacak | APP-07.2.11 |
| OpenCode ücretsiz Muse erişimi | Model kimliği resmî katalogdan doğrulandı; canlı model çağrısı yapılmadı. Ücretsiz dönem sona ererse model seçimi yeniden değerlendirilecek. | Araç yapılandırması |
| BT senaryosu IP/VLAN, servis ve izin değerleri | İlgili yetkili BT belgesi; kullanıcı karar verir | APP-07.1.2, APP-08.1.3, APP-09.1.3 |
| Eski kayıt biçimi ve yayın origin'i farklılığı | Korunan örnek kayıt ve geçiş testi | APP-01.1.3, APP-06.2, APP-14.2.3 |
| Hedef ekranlar, temsili cihazlar ve ölçüm bütçesi | Test ölçütleri; sonuçlar bu görevde izlenir | APP-13.2 |
| Uzak CI çalıştırması ve yayın kapısı | Yerel yapılandırma hazır; GitHub yürütmesi ve gerçek yayın bağımlılığı yayın hazırlığında doğrulanır | APP-14.1, APP-14.2 |
| Ücretsiz yayın hesabına erişim | Kullanıcının hesabında yayın sırasında doğrulanır | APP-14.2.1 |
| Dar ekran kullanılabilirliği | Yeni uygulamanın görev akışında doğrulanır | APP-13.2.1 |

## Aktif devir notu

- **Tarih / Ajan:** 10.12.2026 - Codex ana ajanı.
- **Mevcut alt görev:** Kullanıcının istediği plan düzeltmesi tamamlandı; APP-07.2 ve APP-07 yeniden açık. İlk uygulama alt görevi APP-07.2.4 - Uçtan uca ders sırasını ve kapsamını belirle; henüz uygulanmadı. APP-08 başlatılmayacak.
- **Son doğrulanan sonuç:** [Rehber kataloğu](<../app/src/guide/guide-catalog.ts>) kısa açıklamalarla toplu kurulum adımları ve ilk uçtan çekirdeğe paket denemesi içeriyor. Önceki uygulama kanıtları korunuyor; ayrıntılı uçtan uca öğretimin eksikleri APP-07.2.4–APP-07.2.11 alt görevlerine yazıldı, APP-07.2.1–APP-07.2.3 yeniden açıldı.
- **Son kontrol:** Bu değişiklik yalnız çalışma planını kapsar; 132 kutu (56 tamamlandı, 76 açık), 101 benzersiz alt görev kimliği, 87 göreli dosya bağlantısı ve diff biçim kontrolü geçti. Önceki teslimdeki 116 birim testi ve Chromium tekrarları bu oturumda yeniden çalıştırılmadı; yeni rehberin kabul kanıtı değildir. M1 ve M2 tamamlanmış kalır.
- **Bekleyen kontrol:** Ders haritasının hazırlanması, ayrıntılı derslerin uygulanması, ağ geçidi/WAN ve hata giderme akışları, 44 çalışan/ek cihaz kabulü, kayıt uyumluluğu ve genişletilen kapsamın bağımsız kabul incelemesi.
- **İlk devam adımı:** Yalnız APP-07.2.4 için ilgili rehber ve yetkili BT kaynaklarını okuyup önkoşul, kavram, kullanıcı işlemi ve kanıtları içeren ders haritasını hazırlamak. Onaylı teknik değerleri korumak; yeni karar gerekiyorsa seçenekleri kullanıcıya sunmak.

### OpenCode model değişikliği devir eki — 09.12.2026

- **Ajan / alt görev:** Codex; kullanıcının isteğiyle DeepSeek yerine geçici ücretsiz Muse kullanımını yapılandırma.
- **Sonuç:** Ana/küçük model ve 32 OpenCode alt ajanı ücretsiz Muse sürümüne eşitlendi; yeniden üretimde aynı seçim korunur. Codex ve Antigravity içerikleri değişmedi.
- **Kontrol:** Eşitleme kontrolü, JSON/model eşleşmesi ve diff biçim kontrolü uygulanır. Canlı OpenCode çağrısı ve oturum içinde model keşfi sınanmadı.
- **İlk devam adımı:** Yeni OpenCode oturumunda model erişimini kontrol et; uygulama çalışmasında güncel Aktif devir notundaki APP-07.2.4 alt görevinden devam et.
