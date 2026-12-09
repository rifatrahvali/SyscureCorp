# SyscureCorp - Ajan ve Skill Rehberi

Bu belge, SyscureCorp geliştirme ve BT tasarımı görevlerinde uzmanlıkların nasıl seçileceğini tanımlar. Şirket kadrosu ve proje sınırları için [Proje Kapsamı](<../00 - Proje Kapsamı.md>), ortak çalışma ve devir kuralları için [AGENTS.md](<../../AGENTS.md>) esas alınır.

## Rol seçimi

Temel iş akışı üç rolle yürütülür:

| Rol | Kullanım |
| --- | --- |
| [explorer](<../../.codex/agents/explorer.toml>) | Salt okunur keşif; yetkili kaynak, dosya bağımlılığı, uzmanlık ve kontrol önerisi. |
| [worker](<../../.codex/agents/worker.toml>) | Atanan dosyalarda sınırlı uygulama; değişiklik ve kabul ölçütü kanıtlarının teslimi. |
| [verifier](<../../.codex/agents/verifier.toml>) | Uygulamayı değiştirmeden bağımsız doğrulama; bulguların ve çalıştırılamayan kontrollerin raporu. |

Bu roller koordinasyonun temelini sağlar; BT uzmanlığı gereken işte aşağıdaki ilgili uzman rol seçilir. Ana ajan her alt göreve hedef, dosya sınırı, kabul ölçütü, yetki ve bağımlılıkları verir; planı ve devir notunu kendisi günceller.

Rol dosyaları çalışma talimatıdır; araç izinlerini veya ana oturumun sınırlarını genişletmez. Tanım değişikliğinin çalışan bir alt ajana kendiliğinden yüklendiği varsayılmaz; yeni görevde kullanılan rolün güncel tanımı kontrol edilir.

| İş | Rol ve teslim |
| --- | --- |
| Kullanıcı ihtiyacı ve ekran akışı | [İş analisti](<../../.codex/agents/business_analyst.toml>) veya [UX tasarımcısı](<../../.codex/agents/ux_designer.toml>) kullanım senaryosu, görünür sonuç ve gerektiğinde ekran taslağı hazırlar. |
| Web stüdyosu ve 3B etkileşim | [Frontend mühendisi](<../../.codex/agents/frontend_engineer.toml>) ekranı ve sahne davranışını uygular. [QA mühendisi](<../../.codex/agents/qa_engineer.toml>) aynı akışı tarayıcıda sınar. [3B stüdyo etkileşimi](<../../.agents/skills/syscurecorp-3d-interaction/SKILL.md>) kullanılır. |
| Rehberli ders | [Ağ mühendisi](<../../.codex/agents/network_engineer.toml>) veya konunun BT uzmanı örneğin doğruluğunu inceler. [UX tasarımcısı](<../../.codex/agents/ux_designer.toml>) kavram, görev ve geri bildirimi sıralar. [Rehberli BT dersi](<../../.agents/skills/syscurecorp-lab-lesson/SKILL.md>) kullanılır. |
| Tarayıcıda kayıt ve JSON yedekleme | [Frontend mühendisi](<../../.codex/agents/frontend_engineer.toml>) kayıt katmanını uygular; [QA mühendisi](<../../.codex/agents/qa_engineer.toml>) devam, aktarım ve hatalı kayıt davranışını sınar. |
| BT simülasyon modülleri | [Ağ mühendisi](<../../.codex/agents/network_engineer.toml>), [sistem mühendisi](<../../.codex/agents/system_engineer.toml>), [güvenlik mühendisi](<../../.codex/agents/security_engineer.toml>), [kimlik ve erişim mühendisi](<../../.codex/agents/iam_engineer.toml>) ve [yedekleme ve felaket kurtarma uzmanı](<../../.codex/agents/disaster_recovery.toml>) kendi alanında seçenek, gerekçe ve doğrulama önerir. Teknik kararı kullanıcı verir. |

[Ajan kataloğu](<docs/agent-catalog.md>) ve [skill kataloğu](<docs/skill-catalog.md>) erişilebilen uzmanlıkları listeler. Görev için proje kapsamına uygun roller seçilir; BT alanlarının sorumlulukları [BT Hizmet Kapsamı ve Öncelik Sırası](<../../70 - Bilgi Teknolojileri Direktörlüğü/00 - BT Kuruluş Tasarımı/00 - BT Hizmet Kapsamı ve Öncelik Sırası.md>) belgesindedir.

## Uygulama ve doğrulama

1. Ana ajan hedefi, ortamı, yetkili kaynakları, dosya kapsamını ve kabul ölçütünü belirler. Örneğin BT Katmanları paneli için “Ağ ve Bağlantı seçilince belirlenen öğeler sahnede görünür, seçim kaldırılınca gizlenir” gibi bir davranış tarif edilir.
2. Gerekli uzmanlık belirlenir. Çok ajanlı çalışma istendiğinde bağımsız incelemeler paralel yürütülebilir. Uygulama, ortak tasarım ve teknik ölçütler belirlendikten sonra yapılır. Sonucu değişikliği uygulamayan doğrulayıcı kontrol eder.
3. Kaynak kod incelemesi ile tarayıcıda gözlenen davranış ayrı kanıtlarla raporlanır. Kullanıcıya ait teknik kararlar belirgin bırakılır. [Ajan sonuç şablonu](<templates/agent-result.md>) ve [karar kaydı şablonu](<templates/decision-record.md>) gerektiğinde kullanılır.

Yerel Codex proje ajanlarını `.codex/agents/` (`.toml`) altında, Antigravity (Gemini) proje alt ajanlarını `.agents/agents/` (`.md`) altında, OpenCode proje alt ajanlarını ise `.opencode/agents/` (`.md`) altında bulur (OpenCode varsayılan modelleri kök dizindeki [opencode.json](<../../opencode.json>) dosyasındadır); tüm araçlar ortak proje skill'lerini `.agents/skills/` altında keşfeder. Rol tanımlarının tek kaynağı `.codex/agents/*.toml` dosyalarıdır; değişiklik sonrası `python3 .agents/sync_agents.py` çalıştırılarak `.agents/agents/*.md` ve `.opencode/agents/*.md` karşılıkları güncellenir ve `python3 .agents/sync_agents.py --check` ile eşleşme doğrulanır. Ajan ve skill keşfini proje kökünden açılan yeni bir Codex, Antigravity veya OpenCode oturumunda kontrol et. [ChatGPT Work çağırma metni](<workflows/chatgpt-work-prompt.md>), yerel yapılandırmanın kullanılmadığı ortamlarda rolleri tarif etmek için başvuru metnidir.
