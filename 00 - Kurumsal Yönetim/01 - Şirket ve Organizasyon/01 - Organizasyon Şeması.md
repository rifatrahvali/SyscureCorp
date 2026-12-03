# Organizasyon Şeması

Bu belge kişi, unvan, birim ve doğrudan yönetici ilişkisinin tek kaynağıdır. Birim adları ve üst birim ilişkileri [Birim Kataloğu](<02 - Birim Kataloğu.md>) belgesindedir. Kişi profilleri, bağlı oldukları birim belgelerindeki Ekip tablosundan açılır; görev tanımı ve sınırlarını ayrıntılandırır.

## Kadro

Her kişi doğrudan yöneticisinin altında yer alır. Köşeli parantez, birimin kodunu ve adını gösterir; aynı birimdeki sonraki kişilerde tekrarlanmaz. Müdürü bulunmayan departmanlarda doğrudan yönetici ilgili direktördür.

```text
P001 Selim Karaca - Genel Müdür [ORG-001 - Genel Müdürlük]
├── P002 Derya Aksoy - Teknik Operasyonlar Direktörü [DIR-001 - Teknik Operasyonlar Direktörlüğü]
│   ├── P004 Ayşe Demir - Mimarlık Tasarım Müdürü [DEP-001 - Mimarlık ve Tasarım]
│   │   ├── P005 Ece Yılmaz - Kıdemli Mimar
│   │   ├── P006 Berk Aydın - Mimar
│   │   ├── P007 Zeynep Çelik - İç Mimar
│   │   ├── P008 Nilay Arslan - BIM Uzmanı
│   │   └── P009 Kerem Koç - Teknik Ressam
│   ├── P010 Emre Kaplan - Mühendislik Birim Müdürü [DEP-002 - Mühendislik]
│   │   ├── P011 Tuna Yıldız - İnşaat Mühendisi
│   │   ├── P012 Eylül Kılıç - Statik Proje Mühendisi
│   │   ├── P013 Bora Aslan - Elektrik Mühendisi
│   │   ├── P014 Deniz Güneş - Makine Mühendisi
│   │   ├── P015 İpek Bulut - Harita Mühendisi
│   │   └── P016 Oğuz Öztürk - Metraj ve Keşif Mühendisi
│   └── P017 Hakan Şimşek - Proje ve Şantiye Müdürü [DEP-003 - Proje ve Şantiye]
│       ├── P018 Umut Polat - Şantiye Şefi
│       ├── P019 Nehir Acar - Saha İnşaat Mühendisi
│       ├── P020 Alper Erdem - Proje Planlama Uzmanı
│       └── P021 Burcu Can - İş Sağlığı ve Güvenliği Uzmanı
├── P003 Murat Özdemir - Ticari İşler Direktörü [DIR-002 - Ticari İşler Direktörlüğü]
│   └── P022 Seda Yavuz - Satış ve Gayrimenkul Müdürü [DEP-004 - Satış ve Gayrimenkul]
│       ├── P023 Aslı Tunç - Gayrimenkul Danışmanı
│       └── P024 Yusuf Demirtaş - Satış Temsilcisi
├── P034 Deniz Arman - Pazarlama, Kurumsal İletişim ve Müşteri İlişkileri Direktörü [DIR-003 - Pazarlama, Kurumsal İletişim ve Müşteri İlişkileri Direktörlüğü]
│   ├── P025 Melis Toprak - Pazarlama Uzmanı [DEP-005 - Pazarlama ve Kurumsal İletişim]
│   └── P032 Pelin Taş - Müşteri Temsilcisi [DEP-006 - Müşteri İlişkileri ve Çağrı Merkezi]
├── P035 Barış Yalçın - Mali İşler Direktörü [DIR-004 - Mali İşler Direktörlüğü]
│   └── P026 Özge Tekin - Finans ve Muhasebe Müdürü [DEP-007 - Finans ve Muhasebe]
│       ├── P027 Mert Uslu - Muhasebe Uzmanı
│       └── P028 Ceren Ateş - Finans Uzmanı
├── P036 Selin Arı - Satın Alma Direktörü [DIR-005 - Satın Alma Direktörlüğü]
│   ├── P029 Levent Özer - Satın Alma Sorumlusu [DEP-008 - Satın Alma]
│   └── P030 Gizem Kurt - Satın Alma Uzmanı
├── P037 Aylin Ersoy - İnsan Kaynakları ve İdari İşler Direktörü [DIR-006 - İnsan Kaynakları ve İdari İşler Direktörlüğü]
│   ├── P031 Erdem Bozkurt - İnsan Kaynakları Uzmanı [DEP-009 - İnsan Kaynakları]
│   └── P039 Dilan Şen - İdari İşler Uzmanı [DEP-010 - İdari İşler]
└── P038 Cem Aydın - Bilgi Teknolojileri Direktörü [DIR-007 - Bilgi Teknolojileri Direktörlüğü]
    ├── P033 Onur Ekinci - Help Desk Uzmanı [DEP-011 - Help Desk ve Son Kullanıcı Hizmetleri]
    ├── P040 Serkan Eren - Sistem ve Sunucu Uzmanı [DEP-012 - Sistem ve Sunucu Yönetimi]
    ├── P041 Merve Kılıç - Ağ ve İletişim Uzmanı [DEP-013 - Ağ ve İletişim Altyapısı]
    ├── P042 Tolga Akın - Bilgi Güvenliği ve Erişim Uzmanı [DEP-014 - Bilgi Güvenliği ve Erişim]
    ├── P043 Buse Uçar - Kurumsal Uygulamalar ve Yazılım Uzmanı [DEP-015 - Kurumsal Uygulamalar ve Yazılım]
    └── P044 Canan Erdem - Veri ve Yedekleme Uzmanı [DEP-016 - Veri, Yedekleme ve İş Sürekliliği]
```

Başlangıç kadrosu 44 kişidir: 1 Genel Müdür, 7 direktör ve 36 departman çalışanı. Kişi sicilleri kalıcıdır; kullanımdan kalkan sicil başka bir kayda verilmez.

## Kodlar

| Tür | Son tahsis | Sıradaki kod | Kapsam |
| --- | --- | --- | --- |
| ORG | [ORG-001 - Genel Müdürlük](<ORG-001 - Genel Müdürlük.md>) | ORG-002 | Üst yönetim alanı |
| DIR | [DIR-007 - Bilgi Teknolojileri Direktörlüğü](<../../70 - Bilgi Teknolojileri Direktörlüğü/DIR-007 - Bilgi Teknolojileri Direktörlüğü.md>) | DIR-008 | Genel Müdürlüğe bağlı direktörlük |
| DEP | [DEP-016 - Veri](<../../70 - Bilgi Teknolojileri Direktörlüğü/06 - Veri, Yedekleme ve İş Sürekliliği/DEP-016 - Veri, Yedekleme ve İş Sürekliliği.md>), Yedekleme ve İş Sürekliliği | DEP-017 | Bir direktörlüğe bağlı departman |
| P | [P044 Canan Erdem](<../../70 - Bilgi Teknolojileri Direktörlüğü/06 - Veri, Yedekleme ve İş Sürekliliği/P044 - Canan Erdem.md>) | P045 | Kişi sicili |

Kodlar kalıcıdır; kullanımdan kalkan kod başka bir kayda verilmez. Kişi sicili pozisyondan bağımsızdır.
