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
