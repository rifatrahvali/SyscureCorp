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
  await expect(panel.getByText(/Tamamlanan adım: 1/)).toBeVisible();
  await expect(panel.getByText('Bu adım tamamlandı.')).toBeVisible();

  // Sahne kapatılıp açılsa da faz ve tamamlanma korunur.
  await page.getByRole('button', { name: '3B ofisi kapat' }).click();
  await page.getByRole('button', { name: '3B ofisi aç' }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  await expect(panel.getByRole('button', { name: 'Uygula' })).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.getByText(/Tamamlanan adım: 1/)).toBeVisible();

  // Girişte de tamamlanan adım bilgisi sürer.
  await page.getByRole('button', { name: 'Başlangıca dön' }).click();
  await expect(page.getByText(/Tamamlanan adım: 1/)).toBeVisible();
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
  await expect(page.getByRole('region', { name: 'Rehber paneli' }).getByRole('button', { name: 'Uygula' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('region', { name: 'Rehber paneli' }).getByText('Bu adım tamamlandı.')).toBeVisible();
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
