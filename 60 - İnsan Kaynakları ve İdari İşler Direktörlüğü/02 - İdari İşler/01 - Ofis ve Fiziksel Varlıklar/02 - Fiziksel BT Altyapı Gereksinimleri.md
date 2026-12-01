# Fiziksel BT altyapı gereksinimleri - B02

**Durum:** İncelemeye hazır, 24.11.2026; 25.11.2026'da destek talebi ifadeleri kuruluş odağına göre sadeleştirildi. Bu belge [B01 yerleşim taslağını](<01 - Ofis Yerleşim Taslağı.md>) BT kuruluşuna girdi olacak **konum ve bağlantı ihtiyaçlarına** dönüştürür. Bina kabuğu, cihaz listesi ve ağ tasarımı henüz yoktur. Buradaki alanlar öneri; cihaz, priz, kablo veya hizmet kurulmuş değildir.

## Yerleşimden çıkan fiziksel ihtiyaç

| Bölge / alan | İş ve cihaz konumu gerekçesi | Güç ve veri ihtiyacı için kayıt |
| --- | --- | --- |
| 44 çalışma noktası, 16 departman | Her kişinin işine uygun uç cihaz ve varsa masa çevresi donanımı çalışabilmeli | Masa/kişi eşleşmesi, cihaz türü, güç gereksinimi, kablolu/kablosuz bağlantı ihtiyacı ve değişiklik payı C08–C10'da doldurulur. 44 masa otomatik olarak 44 veri prizi veya aynı sayıda cihaz demek değildir |
| DEP-001/002/003 teknik çalışma adaları | Çizim, model, hesap ve ileride saha verisi üzerinde çalışılır; ortak incelemeye yakınlık gerekir | Ekran ve iş istasyonu sınıfı, yerel bağlantı ve güç yükü gerçek dosya/iş yüküne göre BT tasarımında belirlenir |
| DEP-006 müşteri temsilcisi ve DEP-004 satış | Konuşma ve ileride görüşme işlevleri için mahremiyet ve kesintisiz çalışma gerekir | Sesli iletişim kurulacaksa uç cihaz, kulaklık ve bağlantı türü ayrıca seçilir; bugün telefon/çağrı altyapısı yoktur |
| DEP-007/008/009 mali, tedarik ve İK | Hassas bilgiyle çalışırlar; kablo ve ekran konumu ortak alandan görülme/erişilme etkisi taşır | Fiziksel görüş hattı ve güvenli belge saklama değerlendirilir; erişim yetkisi C fazında belirlenir |
| BT çalışma adaları ve BT görüşme/cihaz teslim noktası | Kullanıcıyla cihaz/ihtiyaç inceleme ve uzmanlar arası teknik çalışma | Görüşme noktasında geçici cihaz bağlama ve güvenli bekletme gereksinimi; normal çalışma masalarıyla karıştırılmaz |
| Müşteri, mahrem, teknik inceleme ve genel toplantı odaları | Ortak görüntüleme veya toplantı işlevi; müşteri odasında içerik sunumu | Her oda için ekran, ses/görüntü, kullanıcı bağlantısı ve güç ihtiyacı kullanım senaryosuyla sayılır; oda başına otomatik cihaz atanmaz |
| Olası ortak baskı/pafta alanı | DEP-001/002 büyük çizimleri inceleyebilir; baskı gereksinimi henüz ölçülmedi | Baskı sıklığı ve formatı netleşirse gürültü, havalandırma, güç ve bağlantı konumu değerlendirilir; plotter seçilmedi |
| Giriş/bekleme ve mola alanı | Ziyaretçi akışı ile çalışan alanı ayrılır | Ekran, kablosuz erişim veya ziyaretçi cihazı ancak iş ihtiyacı ve güvenlik tasarımında belirlenir |

## Teknik hacim ve cihaz hazırlama alanı

1. **Telekomünikasyon/teknik hacim adayı:** Bina planında, dış hat girişinin ve çalışma bölgelerine kablo yollarının değerlendirilebileceği, yetkisiz kullanıma açık olmayan, bakım erişimi bulunan bir alan aranır. Bu aşamada ayrı sunucu odası, raf adedi veya cihaz markası seçilmez. Gerekli hacim; yerel ağ/sistem mimarisi, dış bağlantı, güç, iklimlendirme ve bakım erişimi C09–C10'da belirlendikten sonra kesinleşir.
2. **BT hazırlama ve geçici saklama alanı:** DEP-011 görüşme/teslim noktasına yakın, cihazın teslim öncesi durumunun ve sorumlusunun izlenebileceği kilitlenebilir alan ihtiyacı vardır. Kullanıcıyla görüşme noktası ile arka hazırlama/saklama işlevi ayrı düşünülür. Gerçek cihaz veya stok var sayılmaz.
3. **Ortak baskı/teknik inceleme noktası:** DEP-001/002/003'ün çizim inceleme alanına yakın aday konum korunur; baskı cihazı ihtiyacı kanıtlanırsa alanın güç, gürültü ve servis erişimi incelenir.
4. **Fiziksel sınır:** Teknik hacim veya hazırlama alanı kaçış, dolaşım ve elektrik panosu servis boşluğunu işgal etmemelidir. Gerçek bina çiziminde yetkili mimari/elektrik/mekanik inceleme gerekir; burada mevzuata uygunluk beyanı verilmez.

## Elektrik, veri ve kablo güzergâhı için çalışma yöntemi

| Adım | Üretilecek bilgi | Sorumluluk sınırı |
| --- | --- | --- |
| Yerleşim noktalarını işaretle | B01'deki masa adaları, dört kapatılabilir oda, BT görüşme/teslim ve olası baskı alanı üzerinde ihtiyaç işareti | P039 fiziksel konumu; kullanıcı BT rolünde bağlantı/cihaz ihtiyacını belirler |
| Cihaz ve kullanım senaryosunu eşleştir | Nokta başına cihaz sınıfı, taşınabilirlik, kablolu/kablosuz gereksinimi ve güç bağımlılığı | C08–C10 teknik seçimidir; bu belge sayıyı uydurmaz |
| Kablo yolu adaylarını karşılaştır | Teknik hacimden çalışma bölgelerine erişilebilir güzergâh, bakım erişimi, olası genişleme ve diğer tesisatla çakışma | P039 bina planı; BT ağ gereksinimi; yetkili elektrik/mimari uygulama incelemesi |
| Güç gereksinimini doğrula | Masa, ortak alan ve teknik hacimde cihazların yük/ süreklilik ihtiyacı; pano kapasitesi ve besleme uygunluğu | BT ihtiyacı girdisi; elektrik projesi ve güvenli uygulama yetkili uzman işidir |
| Etiket ve kabul planı | Oda/masa/çıkış/kablo/sonlandırma eşleşmesi, as-built kayıt ve bağlantı testi kanıtı | TIA-606 yaklaşımı referans; kurulum ve test F fazında kullanıcı işidir |

**İlk kayıt alanları:** taslak alan kimliği, ilişkili DEP/DIR, P veya ortak kullanım, cihaz senaryosu, güç ihtiyacı, veri/iletişim ihtiyacı, kablo yolu adayı, fiziksel kısıt, karar sahibi, tasarım sürümü ve test durumu. Bu aşamada yeni alan/masa kodları tahsis edilmez; kalıcı kimlik sistemi D02'de tanımlanınca mevcut kayıtlarla eşleştirilir. Şema üzerindeki masa işaretleri uygulama noktası değildir.

## C fazına devir ve açık kararlar

- **C08:** 44 kişinin gerçek uç cihaz işlevleri ve ortak alan kullanım senaryoları; kablolu/kablosuz bağlantı gereksinimleri.
- **C09–C10:** Yerel/uzak hizmet kapsamı, ağ ve sistem mimarisi, fiziksel cihaz türü, teknik hacim boyutu, bağlantı sayısı, güç yükü, süreklilik ve güvenlik sınırları. Bunlar kullanıcının BT rollerinde vereceği teknik kararlardır.
- **B01/B02 birlikte revizyon:** Bina ölçüsü, giriş/çekirdek, mevcut pano ve tesisat, kullanılabilir şaft/asma tavan, taşıyıcı ve kaçış planı geldiğinde masa adalarıyla kablo yolu birlikte kontrol edilir. Aynı şema gerektiğinde revize edilir.
- **Uygulama:** Kablo, pano, priz veya cihaz kurulumu için yetkili uygulama ve teknik kabul ayrıca planlanır. Laboratuvar kapsamı seçilmeden fiziksel/üretim sistemine dokunulmaz.

## Kaynak, şirket tercihi ve doğrulama

- **Mesleki kaynak:** [TIA standart aileleri](https://tiaonline.org/our-work/standards/), erişim 24.11.2026: TIA-568 yapısal kablolama, TIA-569 yollar ve hacimler, TIA-606 etiketleme/belgeleme, TIA-607 topraklama/bağlama konularını ayırır. Standartların tam metni bu çalışmada incelenmedi; sayısal mesafe, priz adedi veya uygunluk iddiası çıkarılmadı.
- **Mesleki kaynak:** [TIA TR-42 komitesi](https://tiaonline.org/standard-committee/tr-42-i-telecommunications-cabling-systems/), erişim 24.11.2026: bina içi kablo, yol, alan, yönetim ve saha testinin birlikte ele alınmasını destekler.
- **Şirket kaydı:** [Organizasyon Şeması](<../../../00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>), [B01 yerleşimi](<01 - Ofis Yerleşim Taslağı.md>), [İdari İşler](<../DEP-010 - İdari İşler.md>) ve [Ağ ve İletişim Altyapısı](<../../../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>), erişim 24.11.2026.
- **Taslak tercih:** Tek teknik hacim adayı, BT hazırlama/saklama işlevi ve bölge bazlı güç/veri incelemesi. Fiziksel bina ve BT çözümü seçilene kadar kesin plan değildir.

**Doğrulama:** B01'deki sekiz çalışma bölgesi, 44 masa, 16 departman ve ortak görüşme/toplantı alanları kapsandı. Cihaz/priz/kablo adedi, teknik hacim ölçüsü ve güzergâh bilinmediği için açık bırakıldı. Kullanıcı incelemesi bekliyor; fiziksel kurulum veya kabul yapılmadı.
