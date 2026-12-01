# DEP-012 - Sistem ve Sunucu Yönetimi

**Üst yapı:** [DIR-007 Bilgi Teknolojileri Direktörlüğü](<../DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>). **Uzman:** P040 Serkan Eren - Sistem ve Sunucu Uzmanı; P038'e bağlıdır. [Organizasyon Şeması](<../../00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>).

Departman, kullanıcı kimliği ve kurumsal hizmetlerin üzerinde çalışacağı sistemler için kapasite, bağımlılık, yönetim ve test ihtiyaçlarını belirler. Henüz sunucu veya hesap yoktur. Kuruluşta diğer ekiplerden kullanıcı/hizmet ihtiyacını alır; ağ bağlantısı için DEP-013, yetki kontrolü için DEP-014, uygulama için DEP-015, koruma için DEP-016 ile devir noktalarını tanımlar. Ürün, mimari ve kurulum kararı C03 ve sonraki BT işleriyle kullanıcıya aittir.

## İş aşamaları ve devirler

| Aşama | P040'ın görevi | Girdi / çıktı |
| --- | --- | --- |
| Kuruluş ihtiyacı | 44 kişinin kimlik ve ortak hizmet ihtiyacını, hangi uygulamanın hangi sistem hizmetine dayandığını toplar | İK kadro bilgisi ve DEP-015 işlev ihtiyacı → hizmet/bağımlılık taslağı |
| Tasarım hazırlığı | Hizmetlerin bağlantı, yetki, saklama, yedekleme ve yönetim gereksinimlerini diğer BT alanlarıyla karşılaştırır | DEP-013/014/016 için açık sorular; C03 teknik kararına girdi |
| Kontrollü uygulama | Kullanıcı tarafından seçilen ortamda kurulum ve yapılandırma adımlarını ayrı iş ve test kanıtı olarak izler | Henüz yapılmadı; ileride kurulum, test ve geri alma kaydı |
| Günlük işletim | Açılan hizmetin durumunu ve değişiklik ihtiyacını değerlendirir | Hizmet durumu, müdahale ve kullanıcıya geri dönüş bilgisi |

Bir kullanıcı hesabının açılması İK'nın işe başlama bildirimi ve iş/veri sahibinin yetki kararı yerine geçmez. P040 sistem tarafındaki uygulamayı ancak yetkili iş akışıyla yapar; P042 kontrol/erişim sınırını, P044 koruma ve geri yükleme ihtiyacını ayrıca inceler. Hizmet kurulduğunda bağımlı uygulama ve ağ test edilmeden “hazır” durumu verilmez.

## Bilgi ve ofis/BT girdileri

Hizmet kayıtlarında amaç, sahibi, bağımlı kullanıcı/uygulama, bağlantı gereksinimi, yetki, değişiklik ve test durumu görünmelidir. P040'ın çalışma noktası, güvenli yönetim erişimi ve seçilecek sistemlerin fiziksel veya izole laboratuvar yerleşimi B/C fazında belirlenir. Cihaz adedi, sunucu türü, bulut/yerel tercih ve yönetici hesapları şimdi verilmez.

**Kayıt çıktısı:** Hizmet ihtiyacı, bağımlılık, kurulum/test önkoşulu ve değişiklik kanıtı gereksinimi. Yer B, teknik kapsam/erişim C fazında netleşir.

**Dayanak:** [BLS, Computer and Information Systems Managers](https://www.bls.gov/ooh/management/computer-and-information-systems-managers.htm), erişim 22.11.2026; kurulum ve bakım koordinasyonunun üst düzey çerçevesi. Ayrıntılı meslek işi C03'te incelenir.
