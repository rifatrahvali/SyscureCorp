# AGENTS.md - SyscureCorp

Bu dosya, bu depoda çalışan tüm yapay zekâ ajanları (Codex, Gemini, Antigravity vb.) için ortak başlangıç ve çalışma protokolüdür. Amaç, oturum veya araç değiştiğinde bağlam kaybını önlemektir.

## 1. Oturum Başlangıcı (Zorunlu Okuma Sırası)

Yeni bir oturumda veya araç geçişinde iş yapmadan önce şu dosyaları sırayla oku:

1. [Çalışma Planı](<00 - Kurumsal Yönetim/00 - Çalışma Planı.md>) - Aktif aşama, son durum, sabit kararlar ve açık konuların tek kaynağı.
2. [Proje Kapsamı](<00 - Kurumsal Yönetim/00 - Proje Kapsamı.md>) - Proje amacı, şirket modeli, kapsam dışı sınırlar ve belge sorumluluk matrisi.
3. [Şirket Profili](<00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/00 - Şirket Profili.md>) - Faaliyet, gelir modeli ve başlangıç durumu.
4. Kadro, birim veya yetkiyle ilgili bir görev varsa ayrıca oku:
   - [Organizasyon Şeması](<00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>)
   - [Birim Kataloğu](<00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/02 - Birim Kataloğu.md>)

## 2. Değişmez Kurallar

- **Tek kaynak ilkesi:** Her bilginin tek bir yetkili belgesi vardır ([Proje Kapsamı](<00 - Kurumsal Yönetim/00 - Proje Kapsamı.md>) içindeki *Belge sorumlulukları* tablosu). Aynı bilgiyi ikinci bir dosyada kopyalama; bağlantı ver.
- **Kod + Ad kuralı:** Birim veya kişi kodu (`ORG-XXX`, `DIR-XXX`, `DEP-XXX`, `PXXX`) kullanıldığında yanında tam adı da yazılır (ör. `DIR-007 - Bilgi Teknolojileri Direktörlüğü`, `P038 Cem Aydın`). Yalnız kod yazılmaz.
- **Kalıcı kodlar:** `ORG`, `DIR`, `DEP` ve `P` kodları kalıcıdır; kullanımdan kalkan kod başka kayda verilmez. Sıradaki boş kodlar [Organizasyon Şeması](<00 - Kurumsal Yönetim/01 - Şirket ve Organizasyon/01 - Organizasyon Şeması.md>) belgesinden izlenir.
- **Tıklanabilir çapraz referanslar:** Dosya, birim veya kişi adı geçtiğinde göreli Markdown bağlantısı (`[Etiket](<göreli/yol.md>)`) kullanılır. Düzenleme sonrası kırık bağlantı bırakılmaz.
- **Rol ve kapsam sınırları:**
  - BT direktör ve uzman rollerini kullanıcı yürütür; BT teknik kararlarını ajanın tek başına kesinleştirmesi yasaktır.
  - BT dışı birimler modeldir; gerçek operasyon, satın alma, ödeme, sözleşme, resmî bildirim veya ticket akışı tasarlanmaz/yürütülmez.
- **Dil:** Kurumsal belgelerde sade, mesleki Türkçe kullanılır.

## 3. Çalışma ve Devir Protokolü (Kota / Araç Geçişi İçin)

Bir araçtan diğerine (ör. Codex ↔ Gemini) geçildiğinde bağlamın eksiksiz devredilmesi için:

1. **Tek alt görev:** Bir oturumda tek bir alt görev veya aşama maddesi ele alınır.
2. **Sohbette karar bırakma:** Alınan her karar, yeni açık konu veya kapanan madde mutlaka ilgili yetkili belgeye ve [Çalışma Planı](<00 - Kurumsal Yönetim/00 - Çalışma Planı.md>) belgesine işlenir.
3. **Çalışma Planını güncel tut:** Görev bitiminde (veya büyük bir adımdan sonra) [Çalışma Planı](<00 - Kurumsal Yönetim/00 - Çalışma Planı.md>) içindeki `Son güncelleme`, `Şimdiki hedef`, `Durum`, `Aşamalar` ve `Açık konular` bölümlerini güncelle.
4. **Bağlantı doğrulaması:** Dosya adı, yolu veya çapraz referans değiştirildiyse tüm Markdown bağlantılarının geçerli olduğunu doğrula.

### Uzmanlık ve skill seçimi

Arayüz, 3B etkileşim, rehberli ders veya BT tasarımı işlerinde [Ajan ve Skill Rehberi](<00 - Kurumsal Yönetim/Ajan ve Skill Rehberi/README.md>) üzerinden gerekli uzmanlığı ve doğrulama yöntemini seç. Web stüdyosu, tarayıcı simülasyonu ve kontrollü BT labı için gözlenen sonuçları ayrı belirt. Uzman ajanların değerlendirmeleri kullanıcıya seçenek sunar. BT tasarım kararını kullanıcı verir.

### Çok ajanlı çalışma (Codex, Antigravity ve OpenCode)

Kullanıcı çok ajanlı çalışma istediğinde ana ajan, seçili tek alt görevi koordine eder. Codex alt ajanları `.codex/agents/` altında, Antigravity (Gemini) alt ajanları [.agents/agents](<.agents/agents>) altında, OpenCode alt ajanları [.opencode/agents](<.opencode/agents>) altında tanımlıdır (OpenCode model ayarları [opencode.json](<opencode.json>) içindedir); tüm setler [sync_agents.py](<.agents/sync_agents.py>) ile eşit tutulur.

1. Ana ajan `explorer` ([Codex](<.codex/agents/explorer.toml>) / [Antigravity](<.agents/agents/explorer.md>) / [OpenCode](<.opencode/agents/explorer.md>)) rolünden yetkili belgeleri, etkilenen dosyaları ve işler arasındaki bağımlılıkları belirlemesini ister.
2. Ana ajan her `worker` ([Codex](<.codex/agents/worker.toml>) / [Antigravity](<.agents/agents/worker.md>) / [OpenCode](<.opencode/agents/worker.md>)) için teslim edilecek sonucu, düzenleyebileceği dosyaları ve tamamlanma ölçütünü belirtir. Gerektiğinde genel uygulayıcı yerine [Ajan ve Skill Rehberi](<00 - Kurumsal Yönetim/Ajan ve Skill Rehberi/README.md>) içinden bir uzman rol seçer. Bağımsız işleri paralel yürütür. Aynı dosyaya birden fazla iş dokunuyorsa bunları sıraya koyar.
3. Çalışanlar teslim ettikten sonra ana ajan, `verifier` ([Codex](<.codex/agents/verifier.toml>) / [Antigravity](<.agents/agents/verifier.md>) / [OpenCode](<.opencode/agents/verifier.md>)) rolünden diskteki son değişiklikleri tamamlanma ölçütlerine göre bağımsız olarak kontrol etmesini ister. Bir bulgu çıkarsa düzeltmeyi ilgili çalışana verir ve güncel sonucu yeniden doğrulatır.
4. Ana ajan doğrulama sonucunu ve tamamlanamayan kontrolleri kullanıcıya bildirir. Çok ajanlı çalışmada [Çalışma Planı](<00 - Kurumsal Yönetim/00 - Çalışma Planı.md>) ve içindeki aktif devir notunu yalnızca ana ajan günceller.

### Kota kesintisinde devam

- İşi yürüten ajan, anlamlı bir adım bittiğinde [Çalışma Planı](<00 - Kurumsal Yönetim/00 - Çalışma Planı.md>) içindeki **Aktif devir notu** bölümünü günceller. Burada tarih, işi yürüten ajan, mevcut alt görev, son doğrulanan sonuç, bekleyen kontrol ve ilk devam adımı yer alır. Sıradaki ajan aynı notu günceller.
- Yeni ajan, başlangıç belgelerini okuduktan sonra aynı çalışma klasöründe `git status --short --branch --untracked-files=all`, `git log -1 --oneline` ve `git diff HEAD` ile kayıtlı durumu karşılaştırır. Git'in henüz izlemediği görev dosyalarını ayrıca açar. Kota aniden dolmuşsa son devir notu ile diskteki iş arasındaki farkı belirleyip mevcut değişiklikleri koruyarak devam eder.
- Kullanıcının belirlediği ajan aktif işi yürütür. İncelemeye devredildiğinde, inceleyen ajan kontrollerini güncel dosyalarda tekrarlar. Önceki bulguları düzeltilmiş veya hâlâ geçerli saymadan önce doğrular.
