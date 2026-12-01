# SYSCURE - Çalışma Planı

[Belge dizini](<../README.md>)

- Tek aktif görev ve ilerleme kaynağıdır.
- Güncelleme Tarihi:
- Güncelleme Saati:

## Projenin Amacı
- Yeni kurulmuş şirketin BT altyapısını sıfırdan tasarlamak, kontrollü ortamda kurmak, bu deneyimi etkileşimli 3B izometrik ofis ve mesleki portföye dönüştürmek.

## Şimdi neredeyiz?
- **Hazır:** 
- **Aktif faz:** 
- **Sıradaki küçük iş:** 
- **Belge düzeni:** 
- **Çalışan otomasyon:** 

## Sabit başlangıç kararları

- BT direktör ve uzman rollerini kullanıcı yürütür. BT kararları ve çözümleri kullanıcı tarafından tamamlanır. Rol belgeleri [C fazından](#c---bt-meslekleri-ihtiyaçları-ve-kuruluş-tasarımı) erişilebilir.
- BT dışındaki şirket işlerini ilgili kurumsal roller yürütür; 
    - kullanıcı onların projelerini, arsa işlemlerini, faturalarını veya satışlarını tasarlayıp işletmek zorunda değildir. 
    - Bu rollerin iş kapsamı, sorumlulukları, iş ilişkileri, ürettiği bilgiler, çalışma yeri ve BT ihtiyaçları gerektiği kadar ayrıntılı belirlenir.
- Dış dünyada satın alma, ödeme, fatura, sipariş, mesaj gönderme, gerçek hesap/erişim veya üretim sistemi değişikliği yapılmaz. İnternet yalnız araştırma için okunur. Gerçek bağlantılar işlem aracı olarak kullanılmaz.
- Kurumsal belgelerde mesleki dil kullanılır. 
- BT destek talebi ve ticket akışı kapsam dışıdır.

## Kuruluş başlangıcı ve hedef deneyim

- Kuruluş senaryosunun başlangıç koşulları [Şirket Profili](<01 - Şirket ve Organizasyon/00 - Şirket Profili.md#başlangıç-durumu>) belgesinde tutulur.
- İlk ihtiyaçlar iş yükü, ortak çalışma, hesap, cihaz, uygulama ve bağlantı gereksinimleridir. 

- Ofis yerleşimi, odalar, masalar, cihaz konumları ve elektrik/veri bağlantıları BT tasarımına girdi verir. 
- Teknik işlemler seçilecek kontrollü ortamda yürütülür; model kaydı ve laboratuvarda uygulanan işlem ayrılır. 
- Kurulum, yapılandırma, test ve kabul için kanıt üretilir. 
- Nihai 3B ofiste çalışan, mekân, cihaz ve yapılan iş aynı kayıtlara bağlanır. 
- Blender dahil hiçbir araç henüz seçilmedi.

## Küçük işler nasıl yürütülecek?

1. Bir oturumda varsayılan olarak **tek alt görev** seçilir. Bir belge bölümü veya bir süreç ele alınır; birden çok birimin tüm belgeleri tek seferde hazırlanmaz.
2. İş genişse başlamadan aynı görev kodu altında küçük parçalara ayrılır; her parça burada izlenir. Unvanlarda bir defada en fazla 1–3 rol işlenir.
3. İş başlangıcında hedef, gerekli kaynak ve somut çıktı açıklanır. Kullanıcıya zaten kararlaştırılmış konu tekrar sorulmaz.
4. Araştırma gereken yerde önce kaynaklar okunur; kaynak bulgusu, şirket kararı ve açık varsayım ayrılır. Belirsizliği kesin gerçek gibi yazma.
5. Önce yetkili belge düzenlenir; ardından görev satırına tarih, çıktı bağlantısı, doğrulama ve varsa açık konu yazılır.
6. Kapanışta yalnız ne değiştiği, büyük plandaki yeri ve sıradaki küçük iş sunulur. Sıradaki büyük faz aynı oturumda kendiliğinden başlatılmaz.
7. Ertelenen hiçbir konu sohbet içinde bırakılmaz; aşağıdaki açık konular tablosuna kaydedilir. İlgili işe dönüldüğünde kapatılır.

Durumlar: **Bekliyor / Çalışılıyor / İncelemeye hazır / Tamamlandı / Karar gerekiyor / Ertelendi.** Belgenin yazılması, kullanıcı tarafından incelenmesi ve gerçek uygulama birbirinden ayrıdır. Kaynak ve tutarlılık kontrolü tamamlanan çıktı “İncelemeye hazır” olabilir; ilgili kullanıcı kararı geldikten sonra kapatılır. Kullanıcı daha geniş çalışma isterse kapsam onun talebine göre genişletilir.

## Büyük resim ve çalışma sırası

| Faz | Hedef | Geçiş ölçütü |
| --- | --- | --- |
| [A](#a---kurumsal-temel-bilgiler) | Şirket çerçevesi, birimler, görevler ve kadro bağlılıkları | Her kişi için birim ve yönetici açık |
| [B](#b---ofis-ve-fiziksel-yerleşim) | Ofis ve fiziksel yerleşim | Ekip/masa/oda ve teknik hacim taslağı hazır |
| [C](#c---bt-meslekleri-ihtiyaçları-ve-kuruluş-tasarımı) | BT kuruluş ihtiyaçları, roller ve teknik tasarım | İlk hizmetin kurulum sırası ve kabul ölçütü hazır |
| [E](#e---tek-hizmetle-kuruluş-denemesi) | Tek hizmetle kuruluş denemesi | Seçilen hizmet uçtan uca denenir; kanıt kaydedilir |
| [F](#f---aşamalı-kurulum-ve-kullanıma-açılış) | Aşamalı kurulum ve kullanıma açılış | Hizmetler sırayla kurulur, test edilir ve açılır |
| G | Bakım ve iyileştirme | Kurulu hizmetlerin izlenmesi ve bakımı |
| H | 3B ofis ve mesleki portföy | Görsel ortam teknik kayıtlarla ilişkilidir |

Proje geliştirme ve diğer iş birimlerinin derin operasyonları ilk proje veya ilgili ihtiyaç doğduğunda ayrı iş olarak açılır. Ofis ve BT kuruluşunu bekletmez.

## A - Kurumsal temel bilgiler

- Şirketin faaliyet alanı ve kuruluş koşulları [Şirket Profili](<01 - Şirket ve Organizasyon/00 - Şirket Profili.md>) belgesindedir.
- A02 kadro kaydı, birim yapısı ve kimlik sayaçları [Organizasyon Şeması ve Birim Kataloğu](<01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>) belgesindedir.
- Yönetim sorumlulukları ve çalışma ihtiyaçları [Genel Müdürlük](<01 - Şirket ve Organizasyon/ORG-001 - Genel Müdürlük.md>) belgesindedir.

## B - Ofis ve fiziksel yerleşim

- B01 için [kadro dağılımı](<01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md#ofis-planlaması-için-kadro-görünümü>).
- B02 için [Fiziksel BT Altyapı Gereksinimleri](<../60 - İnsan Kaynakları ve İdari İşler Direktörlüğü/02 - İdari İşler/01 - Ofis ve Fiziksel Varlıklar/02 - Fiziksel BT Altyapı Gereksinimleri.md>).

## C - BT meslekleri, ihtiyaçları ve kuruluş tasarımı

- BT iş alanları ve birim belgeleri için [Bilgi Teknolojileri Direktörlüğü](<../70 - Bilgi Teknolojileri Direktörlüğü/DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>).

## E - Tek hizmetle kuruluş denemesi

## F - Aşamalı kurulum ve kullanıma açılış

## Açık konular ve unutulmaması gereken işler

- B01 Ofis Yerleşim Taslağı dosyası çalışma alanında eksik. Dosya eklendiğinde B02'deki iki B01 bağlantısı kontrol edilecek.

## Tamamlama kaydı ve sonraki oturum


