# DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri

**Üst yapı:** [DIR-007 Bilgi Teknolojileri Direktörlüğü](<../DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>). **Uzman:** P033 Onur Ekinci - Help Desk Uzmanı; doğrudan P038'e bağlıdır. Kimlik ve unvan [Organizasyon Şeması](<../../00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>) içindedir.

Departman, 44 çalışanın işe başlayabilmesi için ihtiyaç duyduğu cihaz, hesap, bağlantı ve uygulama işlevlerini kullanıcı gözüyle toplar. Başlangıçta hizmet kurulmadığından ilk iş arıza çözmek değil, A fazında belgelenen kuruluş ihtiyaçlarını derlemek ve ilgili BT uzmanına devretmektir. BT'ye destek talebi oluşturma ve ticket akışı bu aşamada kapsam dışıdır; hizmetler kullanıma açıldıktan sonra ihtiyaç duyulursa ayrı iş olarak değerlendirilir. P033 başka uzmanlık adına ağ/sunucu/güvenlik değişikliği yapmış kabul edilmez.

## Kuruluş ihtiyaçları ve kullanıcıya açılış akışı

| Aşama | P033'ün görevi | Çıktı / bitiş koşulu |
| --- | --- | --- |
| İhtiyaç toplama | Kişinin unvanını, çalışma yerini, yaptığı işi ve kullanacağı ortak bilgi/uygulamayı A fazı belgelerinden ve iş kapsamından derler | Kullanıcı–iş–cihaz/hesap/uygulama gereksinimi; teknik çözüm henüz seçilmez |
| Hazırlık | Onaylı ihtiyaç, cihaz/hesap hazırlığı ve kullanım bilgisinin kimde olduğunu izler | Açılış için eksik bağımlılık listesi |
| Kullanıma açılış | Kullanıcıya gerekli hizmetin nasıl kullanılacağını aktarır; kullanıcının erişimi doğrulamasını ister | Kullanıcı doğrulama kaydı; konuşma tek başına teknik test değildir |

Kuruluşta “internet çalışmıyor” gibi bir arıza kaydı açılmaz; henüz internet hizmeti yoktur. Birim ihtiyacı BT tasarımına girdi olur. Kurulum sırasında ortaya çıkan eksik veya hata, ilgili teknik uzmana devredilir ve test/kabul kaydında izlenir; BT'ye destek talebi ve ticket akışı bu aşamada kapsam dışıdır.

## Bilgi ve görev sınırları

İK'nın kişi/pozisyon ve yürürlük bilgisi, İdari İşler'in masa/cihaz konumu ve iş biriminin uygulama ihtiyacı P033'ün girdisidir. P033 bunları ihtiyaç envanterinde birleştirir; erişim kapsamı C fazında rol ve veri sahibi analizinden çıkarılır. Parola, gizli bilgi veya tüm personel dosyası ihtiyaç kaydına kopyalanmaz. Cihazın fiziksel teslimi, teknik kurulum, hesap yetkisi ve kullanıcı kabulü ayrı kanıtlar olarak izlenir.

## Ofis ve BT ihtiyaçları

| İhtiyaç | Gerekçe | Karar yeri |
| --- | --- | --- |
| Kullanıcıyla görüşme ve cihaz teslimine uygun nokta | İlk açılış ve cihaz teslimi kullanıcıyla birlikte yürütülür | B01 |
| Hazırlanacak cihaz için güvenli geçici alan | Teslim öncesi cihazın konumu ve sorumlusu bilinmelidir | B02 |
| İhtiyaç, devir, varlık ve kullanıcı kabul durumunu görme | Kuruluş işi sözlü takipte kaybolmamalıdır | C02/C08/C10 işlev ve yetki tasarımı |

**Kayıt çıktısı:** İhtiyaç sahibi, iş ihtiyacı, konum, gerekli hizmet, öncelik gerekçesi, devir ve kullanıcı doğrulaması. Kesin yer B, teknik kayıt ve yetki C fazında belirlenir.

**Dayanak:** [PeopleCert, ITIL 4 Service Desk](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/itil-1/itil4-practices-service-desk-3706/), erişim 22.11.2026. İleride destek işlevi ele alınırsa hizmet masası iş alanı için üst düzey karşılaştırmadır; bu aşamada destek talebi kapsam dışıdır.
