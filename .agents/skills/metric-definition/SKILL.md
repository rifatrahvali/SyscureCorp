---
name: metric-definition
description: "KPI veya metrik tanımı gerektiğinde kullan. Business Intelligence and Analytics alanı; ilgisiz görevler için kullanma."
---
# KPI veya metrik tanımı

Sorumlu ajan: `bi_analyst`.

## SyscureCorp kapsamı
SyscureCorp: AGENTS.md ve yetkili proje belgeleri önceliklidir. Web stüdyosu, tarayıcı simülasyonu ve kontrollü BT labı ayrı ortamlardır. Ofis altyapısı için seçenek, gerekçe ve doğrulama öner; BT teknik kararını kullanıcı verir. Dış sistem, üretim ve ticket işlemleri proje kapsamı dışındadır. Bu skill’i yalnızca görev Proje Kapsamı ile uyumluysa kullan.

## Girdi
Hedef, kapsam, ortam, mevcut kanıtlar, kısıtlar ve kabul kriterleri. Eksik girdiyi açıkça belirt; güvenli varsayımlarla ilerle veya işlem için gerekli onayı iste.

## Prosedür
1. İş sorusu, pay ve paydayı tanımla.
2. Grain, filtre, zaman dilimi ve veri kaynağını belirt.
3. Örnek hesap ve sınır vakalarıyla doğrula.

## Güvenlik ve doğrulama
Yetkili kapsam dışına çıkma. Kullanıcı talebi ve üst ajanın görev sözleşmesini esas al. Kaynakları, sürümleri, dosya/satır veya gözlemleri belirt; varsayımları ayrı tut. Salt okunur incelemeyi tercih et; yalnızca açıkça verilen dosya kapsamına yaz. Üretim değişikliği, dışa veri aktarımı, silme, kimlik/yetki değişikliği, deploy ve harcama için önceden kullanıcı onayı al. Gizli bilgileri çıktı ve loglara yazma. Araç veya erişim yoksa simülasyonu gerçek işlem gibi sunma. Çakışan dosya düzenlemelerine girişme. Alt ajan oluşturma; koordinasyon ana ajana aittir.
Her iddiayı mevcut kanıtla eşle; ölçüm/test yapılamadıysa nedeni yaz.

## Teslimat
Metrik sözlüğü. Kanıt, varsayım, risk, sahip ve takip adımları dahil. Gerekirse `00 - Kurumsal Yönetim/Ajan ve Skill Rehberi/templates/agent-result.md` biçimini kullan.
