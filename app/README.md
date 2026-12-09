# SyscureCorp uygulama çalışma alanı

Yeni uygulamanın çalıştırılabilir iskeleti bu klasördedir. Giriş ekranı açılır; 3B ofis, rehber, BT modülleri ve kayıt işlevleri henüz aktarılmadı. Görülen ekran nihai arayüz tasarımı değildir.

- Amaç, sınırlar ve teknoloji seçimi: [Proje Kapsamı](<../00 - Kurumsal Yönetim/00 - Proje Kapsamı.md>).
- Görevler, aktarım kaynakları ve temizlik sınırları: [Çalışma Planı](<../00 - Kurumsal Yönetim/00 - Çalışma Planı.md>).

Şirket belgeleri ve mevcut prototip kendi konumlarında korunur.

## Geliştirme ortamı

Desteklenen Node.js aralıkları 22.12–22.x, 24.x ve 26 veya üzeridir; npm 10 veya üzeri gerekir. Doğrulanan ortam Node.js 26.12.1 ve npm 11.20.0'dır; [Node sürüm dosyası](<.node-version>) bu ortamı belirtir. Bağımlılıkların tam sürümleri [kilit dosyasında](<package-lock.json>) tutulur.

Depo kökünden:

```sh
cd app
npm ci
npm run dev
```

Terminalin gösterdiği yerel adresi aç. Varsayılan adres `http://127.0.0.1:5173` olur; port doluysa Vite başka port seçebilir.

## Statik üretim çıktısı

```sh
npm run build
npm run preview
```

Derleme önce TypeScript kontrolünü çalıştırır ve ardından `dist` klasörüne statik dosyaları üretir. Önizleme adresi varsayılan olarak `http://127.0.0.1:4173` olur. `dist/index.html` dosyasını doğrudan açmak yerine önizleme sunucusunu kullan. Bu komutlar internete yayın yapmaz.

Geliştirme bağımlılıklarını indirdikten sonra uygulama yerelde backend, hesap veya ortam anahtarı gerektirmeden açılır.

## Geliştirme kontrolleri

İlk tarayıcı testi öncesinde test tarayıcısını bir kez indir:

```sh
npx --no-install playwright install --only-shell chromium
npm run verify
```

Linux ortamında tarayıcının sistem bağımlılıkları da gerekiyorsa ilk komutta `--with-deps` kullanılır. Test, normal tarayıcı profilini kullanmaz; ayrı ve geçici bir Chromium bağlamında çalışır.

| Komut | Kontrol |
| --- | --- |
| `npm run typecheck` | Kaynaklar, testler ve araç yapılandırmalarında TypeScript kontrolü |
| `npm run lint` | Oxlint ile TypeScript/JavaScript/React kodunda hata ve uyarılar |
| `npm run test:unit` | Vitest ile tarayıcıdan bağımsız kurallar |
| `npm run test:e2e` | Statik derleme, 4273 portunda ayrı önizleme ve Chromium kullanıcı akışı |
| `npm run verify` | Tür → lint → birim → derleme → tarayıcı sırası; ilk hatada durur |
| `npm run build:verified` | Yayın hazırlığı için aynı tam kontrol kapısı; bütün kontroller geçince `dist` çıktısı kullanılabilir |

Birim testleri, korunan [ağ motorunun](<../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/network-engine.js>) CIDR/havuz hesabını, kaynak belgelerle şirket referansının eşleşmesini ve modüller arasında durumun korunmasını sınar. Kaynak kod kopyalanmaz veya değiştirilmez; yeni ağ modülü tamamlandı sayılmaz. Yeni simülasyon kuralları geliştirildikçe testleri `tests/unit` altında eklenir. Tarayıcı testi giriş ekranı → klavyeyle içeriğe geçiş → sayfa yenileme davranışını sınar; rehber veya kayıt kabulü değildir.

4273 portu başka bir süreçte kullanılıyorsa test mevcut sunucuyu kullanmadan hata verir. Hata kanıtları `test-results` altında tutulur; bu klasör Git'e veya yayın paketine alınmaz. Test dosyası yoksa birim testi başarıyla boş geçmez; CI'da yanlışlıkla bırakılan `test.only` tarayıcı kontrolünü başarısız yapar.

## CI ve yayın kapısı

[GitHub Actions yapılandırması](<../.github/workflows/app-checks.yml>) ilgili değişikliklerde ve elle başlatıldığında aynı `npm run verify` komutunu çalıştırır. Tek standart Linux işi, 10 dakika sınırı ve eski çalışmayı iptal etme kullanılır. Artifact/cache yüklenmez ve yazma yetkisi verilmez.

Sıfır bütçe için CI işi yalnız genel depoda çalışır; özel depoda dakika kotasına veya ücretli kullanıma güvenerek başlatılmaz. Depo görünürlüğü değiştirilmez. Genel depolarda standart çalıştırıcıların ücretsiz kullanımı [GitHub'ın resmi belgesinde](https://docs.github.com/en/actions/concepts/billing-and-usage) açıklanır; politika yayın sırasında tekrar kontrol edilir.

Bu görev yalnız CI dosyasını hazırlar; commit/push, uzak CI çalıştırması ve dağıtım yapmaz. Gerçek yayın bağlantısı APP-14'te kurulacaktır. O aşamada doğrulanmış derleme komutu kullanılmalı ve yayın işi başarılı `validate` sonucuna bağlı olmalıdır; ayrı bir Cloudflare otomatik yayınının sırf bu dosya eklendi diye engellendiği varsayılmaz. `npm run build` hızlı yerel derlemedir ve tam kalite kapısı yerine geçmez.

## Kaynak sorumlulukları

| Klasör | Sorumluluk |
| --- | --- |
| `src/app` | Uygulama kabuğu, giriş ekranı ve genel stiller |
| `src/ui` | Tekrar kullanılabilir arayüz bileşenleri |
| `src/core` | Ortak şirket durumu ve modül sözleşmeleri |
| `src/scene` | 3B çizim, kamera ve seçim |
| `src/guide` | Öğren ve Uygula akışının yönetimi |
| `src/storage` | Yerel kayıt ve JSON yedekleme |
| `src/modules` | BT davranışlarının birbirinden ayrılan modülleri |

Uygulama kabuğu ve arayüzden bağımsız ortak şirket çekirdeği hazırdır. Çekirdek henüz giriş ekranına bağlanmadı; diğer özellik klasörlerindeki `.gitkeep` dosyaları çalışan özellik anlamına gelmez.

## Ortak şirket çekirdeği

Kimlik eşlemesi, mimari tercih ve modül okuma/yazma sahipliği [çekirdek sözleşmesinde](<src/core/README.md>) açıklanır. `npm run reference:generate` yetkili şirket/sahne kaynaklarını doğrular ve Git dışında tutulan referans verisini üretir. Geliştirme, tür kontrolü, birim testi ve derleme öncesinde bu komut otomatik çalışır; temiz checkout'ta üretilmiş dosya elle hazırlanmaz. Kaynak uyuşmazlığında komut hata verir.

Ortak çekirdeğe ek olarak [rehber ve birleşik kayıt sözleşmesi](<src/guide/README.md>) hazırdır. [3B ofis aktarımı](<src/scene/README.md>) uygulama sahnesi, kamera ve seçimi açıklar. Rehber/kayıt sözleşmeleri arayüze ve IndexedDB ile kalıcı kayda bağlandı (APP-05/APP-06.1); JSON yedek indir/yükle ile eski kayıt göçü APP-06.2'de eklendi, ayrıntılı BT davranışları sonraki görevlerdedir.
