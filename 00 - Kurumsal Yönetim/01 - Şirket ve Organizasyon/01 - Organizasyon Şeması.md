# Organizasyon Şeması ve Birim Kataloğu

## Organizasyon ve kadro

[A02 kadro kaydında](<../00 - Çalışma Planı.md#a---kurumsal-temel-bilgiler>) her kişi doğrudan yöneticisinin altında yer alır. Köşeli parantezde sırasıyla birim, unvan (UNV) ve pozisyon (POZ) kodları bulunur. Birim adları ve üst birim ilişkileri [birim kataloğunda](#kurumsal-birim-kataloğu) yer alır. Kadro ve bağlılıklar 21.11.2026 tarihinde kullanıcı tarafından uygun bulundu.

```text
P001 Selim Karaca - Genel Müdür [ORG-001 / UNV-001 / POZ-001]
├── P002 Derya Aksoy - Teknik Operasyonlar Direktörü [DIR-001 / UNV-002 / POZ-002]
│   ├── P004 Ayşe Demir - Mimarlık Tasarım Müdürü [DEP-001 / UNV-004 / POZ-004]
│   │   ├── P005 Ece Yılmaz - Kıdemli Mimar [DEP-001 / UNV-014 / POZ-014]
│   │   ├── P006 Berk Aydın - Mimar [DEP-001 / UNV-015 / POZ-015]
│   │   ├── P007 Zeynep Çelik - İç Mimar [DEP-001 / UNV-016 / POZ-016]
│   │   ├── P008 Nilay Arslan - BIM Uzmanı [DEP-001 / UNV-017 / POZ-017]
│   │   └── P009 Kerem Koç - Teknik Ressam [DEP-001 / UNV-018 / POZ-018]
│   ├── P010 Emre Kaplan - Mühendislik Birim Müdürü [DEP-002 / UNV-005 / POZ-005]
│   │   ├── P011 Tuna Yıldız - İnşaat Mühendisi [DEP-002 / UNV-019 / POZ-019]
│   │   ├── P012 Eylül Kılıç - Statik Proje Mühendisi [DEP-002 / UNV-020 / POZ-020]
│   │   ├── P013 Bora Aslan - Elektrik Mühendisi [DEP-002 / UNV-021 / POZ-021]
│   │   ├── P014 Deniz Güneş - Makine Mühendisi [DEP-002 / UNV-022 / POZ-022]
│   │   ├── P015 İpek Bulut - Harita Mühendisi [DEP-002 / UNV-023 / POZ-023]
│   │   └── P016 Oğuz Öztürk - Metraj ve Keşif Mühendisi [DEP-002 / UNV-024 / POZ-024]
│   └── P017 Hakan Şimşek - Proje ve Şantiye Müdürü [DEP-003 / UNV-006 / POZ-006]
│       ├── P018 Umut Polat - Şantiye Şefi [DEP-003 / UNV-025 / POZ-025]
│       ├── P019 Nehir Acar - Saha İnşaat Mühendisi [DEP-003 / UNV-026 / POZ-026]
│       ├── P020 Alper Erdem - Proje Planlama Uzmanı [DEP-003 / UNV-027 / POZ-027]
│       └── P021 Burcu Can - İş Sağlığı ve Güvenliği Uzmanı [DEP-003 / UNV-028 / POZ-028]
├── P003 Murat Özdemir - Ticari İşler Direktörü [DIR-002 / UNV-003 / POZ-003]
│   └── P022 Seda Yavuz - Satış ve Gayrimenkul Müdürü [DEP-004 / UNV-007 / POZ-007]
│       ├── P023 Aslı Tunç - Gayrimenkul Danışmanı [DEP-004 / UNV-029 / POZ-029]
│       └── P024 Yusuf Demirtaş - Satış Temsilcisi [DEP-004 / UNV-030 / POZ-030]
├── P034 Deniz Arman - Pazarlama, Kurumsal İletişim ve Müşteri İlişkileri Direktörü [DIR-003 / UNV-009 / POZ-009]
│   ├── P025 Melis Toprak - Pazarlama Uzmanı [DEP-005 / UNV-031 / POZ-031]
│   └── P032 Pelin Taş - Müşteri Temsilcisi [DEP-006 / UNV-032 / POZ-032]
├── P035 Barış Yalçın - Mali İşler Direktörü [DIR-004 / UNV-010 / POZ-010]
│   └── P026 Özge Tekin - Finans ve Muhasebe Müdürü [DEP-007 / UNV-008 / POZ-008]
│       ├── P027 Mert Uslu - Muhasebe Uzmanı [DEP-007 / UNV-033 / POZ-033]
│       └── P028 Ceren Ateş - Finans Uzmanı [DEP-007 / UNV-034 / POZ-034]
├── P036 Selin Arı - Satın Alma Direktörü [DIR-005 / UNV-011 / POZ-011]
│   ├── P029 Levent Özer - Satın Alma Sorumlusu [DEP-008 / UNV-035 / POZ-035]
│   └── P030 Gizem Kurt - Satın Alma Uzmanı [DEP-008 / UNV-036 / POZ-036]
├── P037 Aylin Ersoy - İnsan Kaynakları ve İdari İşler Direktörü [DIR-006 / UNV-012 / POZ-012]
│   ├── P031 Erdem Bozkurt - İnsan Kaynakları Uzmanı [DEP-009 / UNV-037 / POZ-037]
│   └── P039 Dilan Şen - İdari İşler Uzmanı [DEP-010 / UNV-038 / POZ-038]
└── P038 Cem Aydın - Bilgi Teknolojileri Direktörü [DIR-007 / UNV-013 / POZ-013]
    ├── P033 Onur Ekinci - Help Desk Uzmanı [DEP-011 / UNV-039 / POZ-039]
    ├── P040 Serkan Eren - Sistem ve Sunucu Uzmanı [DEP-012 / UNV-040 / POZ-040]
    ├── P041 Merve Kılıç - Ağ ve İletişim Uzmanı [DEP-013 / UNV-041 / POZ-041]
    ├── P042 Tolga Akın - Bilgi Güvenliği ve Erişim Uzmanı [DEP-014 / UNV-042 / POZ-042]
    ├── P043 Buse Uçar - Kurumsal Uygulamalar ve Yazılım Uzmanı [DEP-015 / UNV-043 / POZ-043]
    └── P044 Canan Erdem - Veri ve Yedekleme Uzmanı [DEP-016 / UNV-044 / POZ-044]
```

## Organizasyon terimleri ve kayıt ilişkisi

| Kavram | Bu projedeki anlamı | Kimlik ve kayıt kuralı |
| --- | --- | --- |
| Unvan | Yapılan işin türü ve standart görev adı | Aynı UNV kodu birden fazla pozisyonda kullanılabilir |
| Pozisyon | Bir birime ve unvana bağlı tekil kadro yeri | Pozisyondaki kişi değiştiğinde POZ kodu korunur |
| Kişi | Pozisyonda görev alan çalışan | [Kişi sicili (P)](#kimlik-tahsisi-ve-sayaçlar) |
| Doğrudan yönetici | Çalışanın günlük iş için rapor verdiği kişi veya yönetici pozisyonu | Şemada kişi bazında kaydedilir |

Müdürü bulunmayan departmanlarda kayıtlı doğrudan yönetici ilgili direktördür.

## Ofis planlaması için kadro görünümü

Başlangıç kadrosu **44 kişidir**. Direktörlük toplamı, direktörü ve bağlı departmanlardaki çalışanları kapsar.

| Birim kodu | Kişi sayısı |
| --- | ---: |
| ORG-001 | 1 |
| DIR-001 | 19 |
| DIR-002 | 4 |
| DIR-003 | 3 |
| DIR-004 | 4 |
| DIR-005 | 3 |
| DIR-006 | 3 |
| DIR-007 | 7 |
| DEP-001 | 6 |
| DEP-002 | 7 |
| DEP-003 | 5 |
| DEP-004 | 3 |
| DEP-005 | 1 |
| DEP-006 | 1 |
| DEP-007 | 3 |
| DEP-008 | 2 |
| DEP-009 | 1 |
| DEP-010 | 1 |
| DEP-011 | 1 |
| DEP-012 | 1 |
| DEP-013 | 1 |
| DEP-014 | 1 |
| DEP-015 | 1 |
| DEP-016 | 1 |

Bu dağılım, [B fazındaki](<../00 - Çalışma Planı.md#b---ofis-ve-fiziksel-yerleşim>) B01 oda ve masa planına girdi verir. Belirli oda, masa, saha ve uzaktan çalışma yerleri yerleşim çalışmasında ele alınır. Saha yerleşimi ilk proje kararıyla ele alınır.

## Kurumsal Birim Kataloğu

Birim adları, üst birim ilişkileri, kalıcı kodlar ve birim belgeleri burada kayıtlıdır. Katalogda **1 Genel Müdürlük, 7 direktörlük ve 16 departman** bulunur.

### Yönetim yapısı

Kuruluş düzeninde **Genel Müdürlük → Direktörlük → Departman** ilişkisi kullanılır. Genel Müdürlük üst yönetim alanı, direktörlük ana iş alanı, departman ise uzmanlık alanıdır. Genel Müdürlük altında departman ve departmanlarda müdür pozisyonu ihtiyaca göre açılır. “Birim” genel terimdir. Kayıtlarda ilgili düzey için “direktörlük” veya “departman” kullanılır.

| Kod | Direktörlük / üst alan | Üst kod |
| --- | --- | --- |
| ORG-001 | [Genel Müdürlük](<ORG-001 - Genel Müdürlük.md>) | - |
| DIR-001 | [Teknik Operasyonlar Direktörlüğü](<../../10 - Teknik Operasyonlar Direktörlüğü/DIR-001 - Teknik Operasyonlar Direktörlüğü.md>) | ORG-001 |
| DIR-002 | [Ticari İşler Direktörlüğü](<../../20 - Ticari İşler Direktörlüğü/DIR-002 - Ticari İşler Direktörlüğü.md>) | ORG-001 |
| DIR-003 | [Pazarlama, Kurumsal İletişim ve Müşteri İlişkileri Direktörlüğü](<../../30 - Pazarlama, Kurumsal İletişim ve Müşteri İlişkileri Direktörlüğü/DIR-003 - Pazarlama, Kurumsal İletişim ve Müşteri İlişkileri.md>) | ORG-001 |
| DIR-004 | [Mali İşler Direktörlüğü](<../../40 - Mali İşler Direktörlüğü/DIR-004 - Mali İşler Direktörlüğü.md>) | ORG-001 |
| DIR-005 | [Satın Alma Direktörlüğü](<../../50 - Satın Alma Direktörlüğü/DIR-005 - Satın Alma Direktörlüğü.md>) | ORG-001 |
| DIR-006 | [İnsan Kaynakları ve İdari İşler Direktörlüğü](<../../60 - İnsan Kaynakları ve İdari İşler Direktörlüğü/DIR-006 - İnsan Kaynakları ve İdari İşler.md>) | ORG-001 |
| DIR-007 | [Bilgi Teknolojileri Direktörlüğü](<../../70 - Bilgi Teknolojileri Direktörlüğü/DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>) | ORG-001 |

### Departmanlar

| Kod | Departman | Üst kod |
| --- | --- | --- |
| DEP-001 | [Mimarlık ve Tasarım](<../../10 - Teknik Operasyonlar Direktörlüğü/01 - Mimarlık ve Tasarım/DEP-001 - Mimarlık ve Tasarım.md>) | DIR-001 |
| DEP-002 | [Mühendislik](<../../10 - Teknik Operasyonlar Direktörlüğü/02 - Mühendislik/DEP-002 - Mühendislik.md>) | DIR-001 |
| DEP-003 | [Proje ve Şantiye](<../../10 - Teknik Operasyonlar Direktörlüğü/03 - Proje ve Şantiye/DEP-003 - Proje ve Şantiye.md>) | DIR-001 |
| DEP-004 | [Satış ve Gayrimenkul](<../../20 - Ticari İşler Direktörlüğü/01 - Satış ve Gayrimenkul/DEP-004 - Satış ve Gayrimenkul.md>) | DIR-002 |
| DEP-005 | [Pazarlama ve Kurumsal İletişim](<../../30 - Pazarlama, Kurumsal İletişim ve Müşteri İlişkileri Direktörlüğü/01 - Pazarlama ve Kurumsal İletişim/DEP-005 - Pazarlama ve Kurumsal İletişim.md>) | DIR-003 |
| DEP-006 | [Müşteri İlişkileri ve Çağrı Merkezi](<../../30 - Pazarlama, Kurumsal İletişim ve Müşteri İlişkileri Direktörlüğü/02 - Müşteri İlişkileri ve Çağrı Merkezi/DEP-006 - Müşteri İlişkileri ve Çağrı Merkezi.md>) | DIR-003 |
| DEP-007 | [Finans ve Muhasebe](<../../40 - Mali İşler Direktörlüğü/01 - Finans ve Muhasebe/DEP-007 - Finans ve Muhasebe.md>) | DIR-004 |
| DEP-008 | [Satın Alma](<../../50 - Satın Alma Direktörlüğü/01 - Satın Alma/DEP-008 - Satın Alma.md>) | DIR-005 |
| DEP-009 | [İnsan Kaynakları](<../../60 - İnsan Kaynakları ve İdari İşler Direktörlüğü/01 - İnsan Kaynakları/DEP-009 - İnsan Kaynakları.md>) | DIR-006 |
| DEP-010 | [İdari İşler](<../../60 - İnsan Kaynakları ve İdari İşler Direktörlüğü/02 - İdari İşler/DEP-010 - İdari İşler.md>) | DIR-006 |
| DEP-011 | [Help Desk ve Son Kullanıcı Hizmetleri](<../../70 - Bilgi Teknolojileri Direktörlüğü/01 - Help Desk ve Son Kullanıcı Hizmetleri/DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri.md>) | DIR-007 |
| DEP-012 | [Sistem ve Sunucu Yönetimi](<../../70 - Bilgi Teknolojileri Direktörlüğü/02 - Sistem ve Sunucu Yönetimi/DEP-012 - Sistem ve Sunucu Yönetimi.md>) | DIR-007 |
| DEP-013 | [Ağ ve İletişim Altyapısı](<../../70 - Bilgi Teknolojileri Direktörlüğü/03 - Ağ ve İletişim Altyapısı/DEP-013 - Ağ ve İletişim Altyapısı.md>) | DIR-007 |
| DEP-014 | [Bilgi Güvenliği ve Erişim](<../../70 - Bilgi Teknolojileri Direktörlüğü/04 - Bilgi Güvenliği ve Erişim/DEP-014 - Bilgi Güvenliği ve Erişim.md>) | DIR-007 |
| DEP-015 | [Kurumsal Uygulamalar ve Yazılım](<../../70 - Bilgi Teknolojileri Direktörlüğü/05 - Kurumsal Uygulamalar ve Yazılım/DEP-015 - Kurumsal Uygulamalar ve Yazılım.md>) | DIR-007 |
| DEP-016 | [Veri, Yedekleme ve İş Sürekliliği](<../../70 - Bilgi Teknolojileri Direktörlüğü/06 - Veri, Yedekleme ve İş Sürekliliği/DEP-016 - Veri, Yedekleme ve İş Sürekliliği.md>) | DIR-007 |

## Kimlik tahsisi ve sayaçlar

Her kimlik türünün bağımsız ve kalıcı bir sayacı vardır. Yeni kimlik, kendi türünde tahsis edilmiş en yüksek numaranın bir fazlasını alır. Kullanımdan kalkan kod başka bir kayda verilmez. Klasör adının başındaki sıralama numarası dosya düzeni içindir.

| Tür | Son tahsis | Sıradaki kod | Kayıt anlamı |
| --- | --- | --- | --- |
| ORG | ORG-001 | ORG-002 | Üst yönetim alanı |
| DIR | DIR-007 | DIR-008 | Genel Müdürlüğe bağlı direktörlük |
| DEP | DEP-016 | DEP-017 | Bir direktörlüğe bağlı departman |
| P | P044 | P045 | Kişi sicili |
| UNV | UNV-044 | UNV-045 | Standart unvan |
| POZ | POZ-044 | POZ-045 | Tekil kadro yeri |

Yeniden adlandırma aynı iş alanının devamıysa kod korunur. Ayrılan yeni iş alanı yeni kod alır. Arşivdeki eski birim kodları bu sayaçlara katılmaz.

Başlangıç kadrosunun sicilleri P001–P044 aralığındadır. Sicil kişiye aittir ve pozisyondan bağımsızdır.

Başlangıç kadrosundaki unvanların her biri farklıdır. Unvan kaydı açılırken önce mevcut standart unvanın kodu aranır. Yeni standart unvan için sıradaki UNV, yeni kadro yeri için sıradaki POZ kodu kullanılır. P sicili, UNV ve POZ numarası için kaynak olarak kullanılmaz. Görev kapsamları ilgili birim belgelerinde yazılır.
