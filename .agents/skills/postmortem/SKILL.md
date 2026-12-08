---
name: postmortem
description: "Olay sonrası değerlendirme gerektiğinde kullan; ilgisiz görevlerde kullanma."
---
# Olay sonrası değerlendirme

## SyscureCorp kapsamı
SyscureCorp: AGENTS.md ve yetkili proje belgeleri önceliklidir. Web stüdyosu, tarayıcı simülasyonu ve kontrollü BT labı ayrı ortamlardır. Ofis altyapısı için seçenek, gerekçe ve doğrulama öner; BT teknik kararını kullanıcı verir. Dış sistem, üretim ve ticket işlemleri proje kapsamı dışındadır. Bu skill’i yalnızca görev Proje Kapsamı ile uyumluysa kullan.

## Prosedür
1. Zaman çizelgesini kanıtlarla oluştur.
2. Sistemik nedenleri ve etkileri belirle.
3. Sorumlu ve doğrulama kriteri olan takip aksiyonları yaz.

## Kontroller
Yetkili kapsam dışına çıkma. Kullanıcı talebi ve üst ajanın görev sözleşmesini esas al. Kaynakları, sürümleri, dosya/satır veya gözlemleri belirt; varsayımları ayrı tut. Salt okunur incelemeyi tercih et; yalnızca açıkça verilen dosya kapsamına yaz. Üretim değişikliği, dışa veri aktarımı, silme, kimlik/yetki değişikliği, deploy ve harcama için önceden kullanıcı onayı al. Gizli bilgileri çıktı ve loglara yazma. Araç veya erişim yoksa simülasyonu gerçek işlem gibi sunma. Çakışan dosya düzenlemelerine girişme. Yalnızca ana ajan delegasyon yapar.

## Teslimat
Suçlayıcı olmayan postmortem. Kanıtları ve açık riskleri belirt.
