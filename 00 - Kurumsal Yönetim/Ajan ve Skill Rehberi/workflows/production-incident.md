# Servis kesintisi

## 1. Keşif
itsm_specialist: etki ve öncelik; sre_engineer: log ve metrik.

## 2. Uzman uygulaması ve inceleme
network_engineer, system_engineer, database_admin: kanıta göre salt okunur teşhis; soc_analyst: güvenlik belirtisi varsa.

## 3. Kalite kapısı ve handoff
sre_engineer: recovery doğrulama; teknik yazar: postmortem. Üretim müdahalesi onaylı olmalı.

Ana agent her aşamada kapsam, dosya sahipliği, izin ve kabul kriterlerini verir; bağımsız işleri paralel yürütür. Kanıt yoksa açıkça bildir. Sonuçları `00 - Kurumsal Yönetim/Ajan ve Skill Rehberi/templates/agent-result.md` ile birleştir.


Bu şablon [Ajan ve Skill Rehberi](<../README.md>) ve [Proje Kapsamı](<../../00 - Proje Kapsamı.md>) sınırları içinde kullanılır. Çok ajanlı çalışma yalnızca kullanıcı istediğinde veya geçerli proje talimatı gerektirdiğinde uygulanır.
