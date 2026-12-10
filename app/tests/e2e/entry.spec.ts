import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('statik giriş açılır, klavyeyle içeriğe geçilir ve yenilemede tekrar yüklenir', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('requestfailed', request => errors.push(request.url()));

  await page.goto('/');
  await expect(page).toHaveTitle('SyscureCorp — Öğren ve Uygula');
  await expect(page.getByRole('heading', { name: 'Öğren ve Uygula', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Başla', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeDisabled();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'İçeriğe geç' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await expect(page).toHaveURL(/#main$/);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Öğren ve Uygula', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Başla', exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test('Başla çalışma alanını ve rehber panelini açar; fazlar aynı panelde değişir', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));

  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  const panel = page.getByRole('region', { name: 'Rehber paneli' });
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('heading', { name: 'Çalışma alanını tanı' })).toBeVisible();
  await expect(panel.getByText(/Beklenen sonuç:/)).toBeVisible();
  await expect(panel.getByText(/Durum:.*Öğren fazı/)).toBeVisible();
  await expect(page.getByText('Sahne hazır')).toBeVisible();

  await panel.getByRole('button', { name: 'Uygula' }).click();
  await expect(panel.getByRole('button', { name: 'Uygula' })).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.getByText(/Durum:.*Uygula fazı/)).toBeVisible();
  await expect(panel.getByText(/Yapılacak:/)).toBeVisible();

  // Başlangıca dönünce ilerleme korunur; devam aynı fazı geri getirir.
  await page.getByRole('button', { name: 'Başlangıca dön' }).click();
  await expect(page.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeEnabled();
  await page.getByRole('button', { name: 'Kaldığım yerden devam et' }).click();
  await expect(page.getByRole('region', { name: 'Rehber paneli' }).getByRole('button', { name: 'Uygula' })).toHaveAttribute('aria-pressed', 'true');

  // Açık sıfırlama eylemi ilerlemeyi Öğren fazına döndürür.
  await page.getByRole('button', { name: 'Başlangıca dön' }).click();
  await page.getByRole('button', { name: 'İlerlemeyi sıfırlayıp yeniden başla' }).click();
  await expect(page.getByRole('region', { name: 'Rehber paneli' }).getByRole('button', { name: 'Öğren' })).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});

test('gezmek tamamlamaz: Öğren fazı, boş seçim ve yanlış öğe nedeni gösterir', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  const panel = page.getByRole('region', { name: 'Rehber paneli' });

  // Öğren fazında kişi seçip denemek tamamlamaz; ilk düzeltme Uygula fazıdır.
  await page.getByLabel('Kişi, birim veya oda ara').fill('Levent');
  await page.getByRole('button', { name: /Levent Özer/ }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('alert')).toContainText('Uygula fazına geçin');
  await expect(panel.getByText(/Tamamlanan adım: 0/)).toBeVisible();
  await panel.getByRole('button', { name: 'Uygula fazına geç' }).click();
  await expect(panel.getByRole('button', { name: 'Uygula' })).toHaveAttribute('aria-pressed', 'true');

  // Uygula fazında kişi dışı seçim tamamlamaz; neden ve ilk eylem görünür.
  await page.getByLabel('Kişi, birim veya oda ara').fill('Sistem odası');
  await page.getByRole('button', { name: /Sistem odası/ }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('alert')).toContainText('kişi/masa değil');
  await expect(panel.getByText(/Tamamlanan adım: 0/)).toBeVisible();

  // Seçim temizlenince deneme yine tamamlamaz.
  await page.getByRole('button', { name: 'Seçim kartını kapat' }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('alert')).toContainText('Henüz bir kişi seçilmedi');
  await expect(panel.getByText(/Tamamlanan adım: 0/)).toBeVisible();
  expect(errors).toEqual([]);
});

test('Uygulada doğru seçim tamamlar; sahne ve kart açma kapama bağlamı korur', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));

  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  const panel = page.getByRole('region', { name: 'Rehber paneli' });
  await panel.getByRole('button', { name: 'Uygula' }).click();

  // Yapılandır kartı görev aracına odaklanır; araç Uygula fazında öne çıkar.
  await panel.getByRole('button', { name: 'Arama kutusuna odaklan' }).first().click();
  await expect(page.getByLabel('Kişi, birim veya oda ara')).toBeFocused();

  const search = page.getByLabel('Kişi, birim veya oda ara');
  await search.fill('Levent');
  await page.getByRole('button', { name: /Levent Özer/ }).click();
  // Kart kapalıyken deneme tamamlamaz; ilk eylem kartı yeniden açar.
  await page.getByRole('button', { name: 'Göreve dön' }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('alert')).toContainText('kartı kapalı');
  await expect(panel.getByText(/Tamamlanan adım: 0/)).toBeVisible();
  await panel.getByRole('button', { name: 'Seçim kartını aç' }).click();
  await expect(page.getByRole('button', { name: 'Seçim kartını kapat' })).toBeVisible();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  // Oryantasyon tamamlanınca panel önkoşulu sağlanan dilim adımına ilerler.
  await expect(panel.getByRole('heading', { name: 'İlk cihazı yerleştir ve bağla' })).toBeVisible();
  await expect(panel.getByText(/Tamamlanan adım: 1/)).toBeVisible();

  // Dilim: seçili masaya cihaz yerleştir, anahtara bağla, dene.
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: 'Cihazı yerleştir' }).click();
  await expect(panel.getByText(/Yerleştirilen cihaz: Levent Özer/)).toBeVisible();
  await panel.getByRole('button', { name: 'Anahtara bağla' }).click();
  await expect(panel.getByText(/Bağlantı: Levent Özer.*Access-SW-01/)).toBeVisible();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  // Dilim tamamlanınca panel 44 masa adımına ilerler (Öğren fazında).
  await expect(panel.getByRole('heading', { name: '44 masaya uç cihazları yerleştir' })).toBeVisible();
  await expect(panel.getByText(/Tamamlanan adım: 2/)).toBeVisible();
  await panel.getByRole('button', { name: 'Uygula' }).click();

  // Sahne kapatılıp açılsa da faz ve tamamlanma korunur.
  await page.getByRole('button', { name: '3B ofisi kapat' }).click();
  await page.getByRole('button', { name: '3B ofisi aç' }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  await expect(panel.getByRole('button', { name: 'Uygula' })).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.getByText(/Tamamlanan adım: 2/)).toBeVisible();

  // Girişte de tamamlanan adım bilgisi sürer.
  await page.getByRole('button', { name: 'Başlangıca dön' }).click();
  await expect(page.getByText(/Tamamlanan adım: 2/)).toBeVisible();
  expect(errors).toEqual([]);
});

test('tamamlanan adım yenilemede geri gelir (APP-06.1)', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  const panel = page.getByRole('region', { name: 'Rehber paneli' });
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await page.getByLabel('Kişi, birim veya oda ara').fill('Levent');
  await page.getByRole('button', { name: /Levent Özer/ }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByText(/Tamamlanan adım: 1/)).toBeVisible();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();

  await page.reload();
  await expect(page.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeEnabled();
  await expect(page.getByText(/Tamamlanan adım: 1/)).toBeVisible();
  await page.getByRole('button', { name: 'Kaldığım yerden devam et' }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  // Oryantasyon tamamlandığında aktif adım dilim adımıdır; yenilemede de öyle sürer.
  await expect(page.getByRole('region', { name: 'Rehber paneli' }).getByRole('heading', { name: 'İlk cihazı yerleştir ve bağla' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Rehber paneli' }).getByText(/Tamamlanan adım: 1/)).toBeVisible();
});

test('iki sekmede çakışan kayıt bildirilir ve zorla kaydetme çalışır', async ({ page, context }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await page.getByRole('region', { name: 'Rehber paneli' }).getByRole('button', { name: 'Uygula' }).click();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();

  const second = await context.newPage();
  await second.goto('/');
  await expect(second.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeEnabled();
  await second.getByRole('button', { name: 'Kaldığım yerden devam et' }).click();
  await second.getByRole('region', { name: 'Rehber paneli' }).getByRole('button', { name: 'Öğren' }).click();
  await expect(second.getByText('Kayıt güncel')).toBeVisible();

  // İlk sekme eski sıra numarasıyla yazmaya çalışınca çakışma bildirilir.
  await page.getByRole('region', { name: 'Rehber paneli' }).getByRole('button', { name: 'Öğren' }).click();
  await expect(page.getByRole('alert')).toContainText('Başka bir sekme');
  await page.getByRole('button', { name: 'Bu sekmenin ilerlemesini kaydet' }).click();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();
});

test('depolama yoksa hata bildirilir ama giriş ve çalışma alanı çalışır', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'indexedDB', { value: undefined, configurable: true });
  });
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('Kayıt deposuna erişilemedi');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Rehber paneli' })).toBeVisible();
  await expect(page.getByText('Kaydedilemedi', { exact: true })).toBeVisible();
});

test('JSON yedek ayrı profilde yüklenir ve ilerleme taşınır (APP-06.2.1/.3)', async ({ page, browser }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await page.getByRole('region', { name: 'Rehber paneli' }).getByRole('button', { name: 'Uygula' }).click();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'JSON yedek indir' }).click(),
  ]);
  const backupPath = await download.path();
  expect(backupPath).toBeTruthy();

  // Ayrı tarayıcı bağlamı = ayrı profil: kayıt kendiliğinden gelmez.
  const secondContext = await browser.newContext();
  const second = await secondContext.newPage();
  await second.goto(page.url());
  await expect(second.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeDisabled();
  await second.locator('#entry-import').setInputFiles(backupPath!);
  await expect(second.getByText(/Yedek yüklendi/)).toBeVisible();
  await expect(second.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeEnabled();
  await second.getByRole('button', { name: 'Kaldığım yerden devam et' }).click();
  await expect(second.getByRole('region', { name: 'Rehber paneli' }).getByRole('button', { name: 'Uygula' })).toHaveAttribute('aria-pressed', 'true');
  await secondContext.close();
});

test('bozuk JSON mevcut kaydı bozmaz (APP-06.2.1)', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();
  await page.locator('#workspace-import').setInputFiles({
    name: 'bozuk.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"format":123}'),
  });
  await expect(page.getByRole('alert')).toContainText('tanınmıyor');
  await expect(page.getByRole('region', { name: 'Rehber paneli' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeEnabled();
});

test('eski localStorage kaydı aktarılır ve doğrulama sonrası silinir (APP-06.2.2)', async ({ page }) => {
  const legacyPath = new URL('../../../00 - Kurumsal Yönetim/02 - Ofis ve Fiziksel Yerleşim/3B Sanal Ofis/test-verileri/localstorage-v2-ornek.json', import.meta.url);
  const legacy = await readFile(legacyPath, 'utf8');
  await page.addInitScript((value: string) => {
    localStorage.setItem('syscurecorp_network_studio_v2', value);
  }, legacy);
  await page.goto('/');
  const offer = page.getByRole('region', { name: 'Eski kayıt aktarımı' });
  await expect(offer).toContainText('20 cihaz');
  await page.getByRole('button', { name: 'Eski kaydı aktar' }).click();
  await expect(page.getByText(/Eski kayıt aktarıldı/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeEnabled();
  expect(await page.evaluate(() => localStorage.getItem('syscurecorp_network_studio_v2'))).toBeNull();
});

test('bozuk kayıt Başla ile ezilmez; onarım ayrı açık eylem ister (APP-06.1.3)', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();
  // Geçerli sıra numaralı ama bozuk içerikli zarf yaz.
  await page.evaluate(() => new Promise<void>((resolve, reject) => {
    const request = indexedDB.open('syscurecorp-saves', 1);
    request.onsuccess = () => {
      const db = request.result;
      const tx = db.transaction('records', 'readwrite');
      tx.objectStore('records').put({ record: { format: 'bozuk' }, sequence: 5, savedAt: 'x' }, 'current');
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => reject(tx.error);
    };
    request.onerror = () => reject(request.error);
  }));
  await page.reload();
  await expect(page.getByRole('alert')).toContainText('Kayıtlı ilerleme okunamadı');
  await expect(page.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeDisabled();
  // Başla tek başına bozuk kaydı ezmez; onarım düğmesi görünür ve kayıt yine bozuk kalır.
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Rehber paneli' })).toBeVisible();
  await expect(page.getByText(/kaydını güncelledi/)).toHaveCount(0);
  const sequence = await page.evaluate(() => new Promise<number | null>((resolve) => {
    const request = indexedDB.open('syscurecorp-saves', 1);
    request.onsuccess = () => {
      const db = request.result;
      const get = db.transaction('records', 'readonly').objectStore('records').get('current');
      get.onsuccess = () => { resolve((get.result as { sequence?: number })?.sequence ?? null); db.close(); };
    };
  }));
  expect(sequence).toBe(5);
  await page.getByRole('button', { name: 'Bozuk kaydı yenisiyle değiştir' }).click();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Kaldığım yerden devam et' })).toBeEnabled();
});

test('hızlı faz değişimi tek sekmede yanlış çakışma üretmez (APP-06.1.3)', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  const panel = page.getByRole('region', { name: 'Rehber paneli' });
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: 'Öğren' }).click();
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();
  await expect(page.getByText(/kaydını güncelledi/)).toHaveCount(0);
  await page.reload();
  await page.getByRole('button', { name: 'Kaldığım yerden devam et' }).click();
  await expect(page.getByRole('region', { name: 'Rehber paneli' }).getByRole('button', { name: 'Uygula' })).toHaveAttribute('aria-pressed', 'true');
});

test('dilim: cihaz ve bağlantı yedekle ayrı profile taşınır (APP-06.3)', async ({ page, browser }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  const panel = page.getByRole('region', { name: 'Rehber paneli' });
  // Oryantasyonu tamamla.
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await page.getByLabel('Kişi, birim veya oda ara').fill('Levent');
  await page.getByRole('button', { name: /Levent Özer/ }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('heading', { name: 'İlk cihazı yerleştir ve bağla' })).toBeVisible();
  // Cihazı yerleştir + bağla + dene.
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: 'Cihazı yerleştir' }).click();
  await panel.getByRole('button', { name: 'Anahtara bağla' }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('heading', { name: '44 masaya uç cihazları yerleştir' })).toBeVisible();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'JSON yedek indir' }).click(),
  ]);
  const backupPath = await download.path();
  expect(backupPath).toBeTruthy();

  const secondContext = await browser.newContext();
  const second = await secondContext.newPage();
  await second.goto(page.url());
  await second.locator('#entry-import').setInputFiles(backupPath!);
  await expect(second.getByText(/Yedek yüklendi/)).toBeVisible();
  await second.getByRole('button', { name: 'Kaldığım yerden devam et' }).click();
  const secondPanel = second.getByRole('region', { name: 'Rehber paneli' });
  await expect(secondPanel.getByRole('heading', { name: '44 masaya uç cihazları yerleştir' })).toBeVisible();
  await expect(secondPanel.getByText(/Tamamlanan adım: 2/)).toBeVisible();
  await expect(secondPanel.getByText(/Yerleştirilen masa:/)).toBeVisible();
  await secondContext.close();
});

test('ağ rehberi bütün şirketi kurar ve yenilemede sürer (APP-07.2)', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  const panel = page.getByRole('region', { name: 'Rehber paneli' });

  // Oryantasyon + dilim (Levent seçili kalır).
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await page.getByLabel('Kişi, birim veya oda ara').fill('Levent');
  await page.getByRole('button', { name: /Levent Özer/ }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('heading', { name: 'İlk cihazı yerleştir ve bağla' })).toBeVisible();
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: 'Cihazı yerleştir' }).click();
  await panel.getByRole('button', { name: 'Anahtara bağla' }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('heading', { name: '44 masaya uç cihazları yerleştir' })).toBeVisible();

  // 44 masa + kablolama.
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: 'Tüm masalara yerleştir' }).click();
  await expect(panel.getByText('44/44')).toBeVisible();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('heading', { name: 'Kablolama: oda anahtarlarına bağla' })).toBeVisible();
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: 'Oda anahtarlarını ekle ve bağla' }).click();
  await expect(panel.getByText(/Bağlı uç:/)).toBeVisible();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('heading', { name: 'PoE, telefon ve kablosuz erişim' })).toBeVisible();

  // PoE/Wi-Fi: Levent hâlâ seçili masa.
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: "AP'leri yerleştir ve bağla" }).click();
  await panel.getByRole('button', { name: 'Seçili masaya telefon yerleştir ve bağla' }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('heading', { name: 'Uplink ve VLAN atama' })).toBeVisible();

  // Uplink + VLAN, IP/DHCP, paket.
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: 'Çekirdek ve uplinkleri kur' }).click();
  await panel.getByRole('button', { name: "VLAN'ları ata" }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('heading', { name: 'IP, maske ve ağ geçidi doğrulama' })).toBeVisible();
  await expect(panel.getByText(/Beklenen \(VLAN/)).toBeVisible();
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByRole('heading', { name: 'Paket akışı: uçtan çekirdeğe' })).toBeVisible();
  await panel.getByRole('button', { name: 'Uygula' }).click();
  await panel.getByRole('button', { name: 'Sonucu dene', exact: true }).click();
  await expect(panel.getByText(/Tamamlanan adım: 8/)).toBeVisible();
  await expect(panel.getByText('Bu adım tamamlandı.')).toBeVisible();
  await expect(page.getByText('Kayıt güncel')).toBeVisible();

  await page.reload();
  await page.getByRole('button', { name: 'Kaldığım yerden devam et' }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  await expect(panel.getByText(/Tamamlanan adım: 8/)).toBeVisible();
});
