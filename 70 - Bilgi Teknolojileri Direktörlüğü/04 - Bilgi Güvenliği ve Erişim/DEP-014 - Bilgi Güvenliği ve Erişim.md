# DEP-014 - Bilgi Güvenliği ve Erişim

**Üst yapı:** [DIR-007 Bilgi Teknolojileri Direktörlüğü](<../DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>). **Uzman:** P042 Tolga Akın - Bilgi Güvenliği ve Erişim Uzmanı; P038'e bağlıdır. [Organizasyon Şeması](<../../00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>).

Departman, iş sahiplerinin belirlediği bilgi ve hizmetler için kimin hangi erişime ihtiyaç duyduğunu, onayı ve kontrol kanıtını tanımlar. Başlangıçta gerçek hesap veya yetki yoktur. İK'dan kadro hareketi, birimlerden iş gerekçesi, sistem/uygulama ekiplerinden uygulanabilir kontrol bilgisi alınır. P042 iş birimi adına veri sahipliği kararı vermez; kendi talebini tek başına onaylayıp uygulamaz. Güvenlik ve erişimin somut ölçütleri kullanıcı tarafından C05 ve diğer BT işlerinde belirlenir.

## Erişim işinin kuruluş sırası

| Adım | P042'nin işi | Karar / devir |
| --- | --- | --- |
| İş gereksinimini alma | Kişinin pozisyonunu, yapacağı işi ve ihtiyaç duyduğu bilgi/hizmeti ayırır | İK kişi/pozisyon bilgisini; iş sahibi gerekçeyi doğrular |
| Dört boyutu ayırma | Hesap, uygulama, dosya ve işlemsel yetkinin aynı şey olmadığını kayda geçirir | Veri/uygulama sahibi uygun kapsamı onaylar |
| Ayrılık ve süre kontrolü | İsteyen, onaylayan ve uygulayan adımların çatışıp çatışmadığını; geçici erişimin bitişini kontrol eder | P038'e açık risk veya istisna; uygulama ilgili sistem/uygulama uzmanında |
| Sonuç ve değişiklik | Verilen erişimin onaylanan kapsamla uyuşmasını ve rol/ayrılışta gözden geçirilmesini ister | Test/kanıt C ve F fazında, henüz gerçek erişim yok |

Örneğin Satın Alma teklif kaydını hazırlayan kişinin Mali İşler ödeme serbest bırakma yetkisine otomatik sahip olduğu varsayılmaz. İK'nın “çalışan başladı” bildirimi de tüm uygulamalara erişim izni değildir. P042 iş sahiplerinin kararını denetlenebilir teknik gereksinime çevirir.

## Olay ve güvenlik bilgisi

Kuruluşta varlık, hesap, veri sahibi ve kritik hizmet bilgisi toplanır; henüz işletilen sistem olmadığı için yaşanmış güvenlik olayı kaydı açılmaz. İleride şüpheli davranış sistem veya ağ izlemesinden gelebilir; P042 durumu etkisi ve kanıtıyla kaydeder, P038'e taşır, ilgili uzmanla müdahale sınırını koordine eder. Olayı kapatma için sonuç ve doğrulama gerekir; teknik müdahale kendi kendine olmuş sayılmaz.

**Ofis/BT girdisi:** P042 için çalışma noktası, mahrem inceleme alanı ve erişim/olay kayıtlarına göreve uygun sınırlı görünürlük gerekir. Güvenlik kayıtlarının saklama ve erişimi C fazında kararlaştırılır; fiziksel yer B fazına girdidir.

**Kayıt çıktısı:** Hesap, uygulama, dosya ve yetki ihtiyacını ayıran kayıt; onay sahibi; erişim değişikliği/geri alma kanıtı gereksinimi. Erişim talebi akışı bu aşamada kapsam dışıdır; erişim kapsamı C fazında rol ve veri sahibi analizinden çıkarılır. Yer B, kontrol ve yetki C fazında.

**Dayanak:** [NIST, Cybersecurity Framework 2.0](https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20), erişim 22.11.2026; yönetişim, varlık ve koruma alanlarının birlikte ele alınması için çerçeve. Ayrıntı C05'te.

Ek dayanak: [NIST SP 800-53 Rev. 5](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final), erişim 22.11.2026; en az yetki ve görev ayrılığı yaklaşımı için. Şirkete uygulanacak kontrol seçimi C05'te yapılır.
