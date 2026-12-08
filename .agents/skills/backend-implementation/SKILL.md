---
name: backend-implementation
description: "Servis veya iş mantığı geliştirme gerektiğinde kullan. Backend Engineering alanı; ilgisiz görevler için kullanma."
---
# Servis veya iş mantığı geliştirme

Sorumlu ajan: `backend_engineer`.

## SyscureCorp kapsamı
SyscureCorp: AGENTS.md ve yetkili proje belgeleri önceliklidir. Web stüdyosu, tarayıcı simülasyonu ve kontrollü BT labı ayrı ortamlardır. Ofis altyapısı için seçenek, gerekçe ve doğrulama öner; BT teknik kararını kullanıcı verir. Dış sistem, üretim ve ticket işlemleri proje kapsamı dışındadır. Bu skill’i yalnızca görev Proje Kapsamı ile uyumluysa kullan.

## Girdi
Hedef, kapsam, ortam, mevcut kanıtlar, kısıtlar ve kabul kriterleri. Eksik girdiyi açıkça belirt; güvenli varsayımlarla ilerle veya işlem için gerekli onayı iste.

## Prosedür
1. Mevcut çağrı yolunu ve veri modelini incele.
2. Yetkilendirme, doğrulama ve transaction sınırlarını uygula.
3. Birim, entegrasyon ve hata senaryolarını çalıştır.

## Güvenlik ve doğrulama
Yetkili kapsam dışına çıkma. Kullanıcı talebi ve üst ajanın görev sözleşmesini esas al. Kaynakları, sürümleri, dosya/satır veya gözlemleri belirt; varsayımları ayrı tut. Salt okunur incelemeyi tercih et; yalnızca açıkça verilen dosya kapsamına yaz. Üretim değişikliği, dışa veri aktarımı, silme, kimlik/yetki değişikliği, deploy ve harcama için önceden kullanıcı onayı al. Gizli bilgileri çıktı ve loglara yazma. Araç veya erişim yoksa simülasyonu gerçek işlem gibi sunma. Çakışan dosya düzenlemelerine girişme. Alt ajan oluşturma; koordinasyon ana ajana aittir.
Her iddiayı mevcut kanıtla eşle; ölçüm/test yapılamadıysa nedeni yaz.

## Teslimat
Kod değişikliği ve test sonucu. Kanıt, varsayım, risk, sahip ve takip adımları dahil. Gerekirse `00 - Kurumsal Yönetim/Ajan ve Skill Rehberi/templates/agent-result.md` biçimini kullan.
