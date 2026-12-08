# Ofis yerleşimi

Bina tek katlıdır. Sistem odası için ayrı bir teknik hacim ayrılır. [Tek Katlı Ofis Planı](<Tek Katlı Ofis Planı.svg>) oda ve masa yerleşiminin güncel çizimidir. Çizim tarayıcıda açıldığında çalışan adlarından personel profillerine, birim adlarından birim kartlarına geçilebilir.

![Tek katlı ofiste odalar, koridorlar ve isimli çalışma masaları](<Tek Katlı Ofis Planı.png>)

## Onaylanan yerleşim

- Ana giriş bekleme alanına açılır. Müşteri görüşme odası giriş holüne bitişiktir. Giriş koridorundan satış ekibine ve toplantı odasına ulaşılır.
- Tasarım, mühendislik ve şantiye ekiplerinin çalışma odaları aynı koridora açılır. Genel müdür ve direktörler için ayrı ofisler ayrılır.
- Mali kayıtlar ve personel görüşmeleri için kapalı odalar ayrılmıştır. Çağrı merkezi ayrı odadadır. Bire bir görüşme odası ortak kullanıma ayrılmıştır.
- Altı BT uzmanının çalışma yeri ortak bir odadadır. Bitişiğindeki sistem odasına personel koridorundan ayrı bir kapıyla girilir. Bu hacimde sürekli personel masası bulunmaz. Kabin simgeleri odanın işlevini gösterir. Donanım seçimi ve kapasite kullanıcının BT tasarım kararına bağlıdır.

Yerleşim, [Organizasyon Şeması](<../01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>) ve [Birim Kataloğu](<../01 - Şirket ve Organizasyon/02 - Birim Kataloğu.md>) esas alınarak hazırlanmıştır. Kullanıcı 06.12.2026 tarihinde oda düzenini ve komşulukları, mahremiyet için ayrılan odaları, altı BT uzmanının ortak çalışma alanını ve bitişiğindeki ayrı sistem odasını onayladı. Bina ölçüleri verilmediği için çizim ölçeksizdir; oda boyutları ve mobilya konumları şematiktir.

## 3B sanal ofis yerleşim taslağı

Onaylanan kat planındaki oda geometrisi, mahremiyet seviyeleri, 44 isimli masa ve ortak/servis donatıları [ofis-sahnesi.json](<3B Sanal Ofis/ofis-sahnesi.json>) içinde tutulur. [3B Sanal Ofis Görüntüleyici](<3B Sanal Ofis/index.html>) bu yerleşimin çalışan prototipidir; yeni uygulamaya aktarımı [Çalışma Planı](<../00 - Çalışma Planı.md>) içinde takip edilir.

Prototipi yerel olarak açmak için depo kökünde `python3 -m http.server 8000` komutu çalıştırılır ve tarayıcıda `00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html` yolu açılır. Yerleşim şematiktir; BT cihazları ve hizmetleri aynı ofisin Öğren ve Uygula simülasyonunda yapılandırılır.

![SyscureCorp tek katlı ofis 3B genel perspektif taslağı](<3B Sanal Ofis/Tek Katlı Ofis 3B.png>)

![BT uzman çalışma alanı ve penceresiz sistem odası 3B görünümü](<3B Sanal Ofis/Tek Katlı Ofis 3B - BT ve Sistem Odası.png>)
