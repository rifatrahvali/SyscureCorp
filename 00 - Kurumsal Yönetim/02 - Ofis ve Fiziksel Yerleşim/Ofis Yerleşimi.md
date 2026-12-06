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

Aşama 3 - Çıktı 1 kapsamında, onaylanan kat planındaki oda geometrisi, mahremiyet seviyeleri, 44 isimli masa ve ortak/servis donatıları [ofis-sahnesi.json](<3B Sanal Ofis/ofis-sahnesi.json>) sahne verisine aktarılmış ve etkileşimli [3B Sanal Ofis Görüntüleyici](<3B Sanal Ofis/index.html>) hazırlanmıştır. Görüntüleyiciyi canlı yan panel özetleri ve yerleşik Markdown okuyucu (`belge.html`) ile birlikte tamamen çevrimdışı kullanmak için yerel HTTP sunucusu depo kök dizininden (`SyscureCorp`) `python3 -m http.server 8000` komutuyla başlatılmalı ve tarayıcıda `00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/index.html` yolu açılmalıdır. Sahne içinde `Döndür` / `Kaydır` modu, `WASD` / ok tuşlarıyla zemin düzleminde gezinme, çift tıkla oda veya masaya odaklanma ve yan panelden doğrudan personel profili ya da birim kartına geçme özellikleri yer alır.

Bu çıktı yalnız şematik yerleşim doğrulaması içindir: odalar, duvar/cam mahremiyet ayrımı, 44 isimli masa, ortak/servis mobilyaları ve penceresiz sistem odasındaki şematik kabin yer tutucuları gösterilir. Kullanıcı 06.12.2026 tarihinde 3B sanal ofis yerleşim taslağını (Aşama 3 - Çıktı 1) onayladı. BT cihaz, sunucu donanımı ve ağ katmanı Aşama 4-6 kurulumlarının ardından Çıktı 2'de modele işlenecektir.

![SyscureCorp tek katlı ofis 3B genel perspektif taslağı](<3B Sanal Ofis/Tek Katlı Ofis 3B.png>)

![BT uzman çalışma alanı ve penceresiz sistem odası 3B görünümü](<3B Sanal Ofis/Tek Katlı Ofis 3B - BT ve Sistem Odası.png>)
