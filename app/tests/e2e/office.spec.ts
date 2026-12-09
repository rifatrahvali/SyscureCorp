import { expect, test, type Page } from '@playwright/test';

async function openWorkspace(page: Page) {
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
}

test('3B ofiste masa ve oda seçimi ile açma kapama çalışır', async ({ page }) => {
  await page.setViewportSize({ width: 940, height: 709 });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));

  await openWorkspace(page);
  const scene = page.getByTestId('office-scene');
  expect(Number(await scene.getAttribute('data-camera-polar'))).toBeCloseTo(Math.PI / 4, 3);
  await page.getByRole('button', { name: '90° üstten' }).click();
  expect(Number(await scene.getAttribute('data-camera-polar'))).toBeCloseTo(0.005, 3);
  await page.getByRole('button', { name: '45° görünüm' }).click();
  expect(Number(await scene.getAttribute('data-camera-polar'))).toBeCloseTo(Math.PI / 4, 3);
  const canvas = page.locator('.office-scene canvas');
  await expect(canvas).toHaveCount(1);

  await canvas.click({ position: { x: 350, y: 304 } });
  await expect(page.getByText('P029', { exact: true })).toBeVisible();
  await expect(page.getByText('Levent Özer', { exact: true })).toBeVisible();
  // Kart katmanı sahneyi kapattığı için önce kapat, sonra oda seçimini tuval
  // oranına göre aynı noktadan yap (düzen değişirse de dayanıklı olsun).
  await page.getByRole('button', { name: 'Seçim kartını kapat' }).click();
  const box = await canvas.boundingBox();
  if (!box) throw new Error('Tuval bulunamadı');
  await page.mouse.click(box.x + box.width * 0.38, box.y + box.height * 0.6);
  await expect(page.getByText('room-18', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: '3B ofisi kapat' }).click();
  await expect(canvas).toHaveCount(0);
  await expect(page.getByText('Sahne kapalı')).toBeVisible();
  await page.getByRole('button', { name: '3B ofisi aç' }).click();
  await expect(canvas).toHaveCount(1);
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  expect(Number(await page.getByTestId('office-scene').getAttribute('data-camera-polar'))).toBeCloseTo(Math.PI / 4, 3);
  expect(errors).toEqual([]);
});

test('aramadan seçim kartı açılır; Göreve dön ve Kapat kaydı değiştirmez', async ({ page }) => {
  await openWorkspace(page);
  const storageBefore = await page.evaluate(() => Object.keys(localStorage).length);

  const search = page.getByLabel('Kişi, birim veya oda ara');
  await search.fill('Levent');
  await page.getByRole('button', { name: /Levent Özer/ }).click();
  await expect(page.getByText('P029', { exact: true })).toBeVisible();
  await expect(page.getByRole('complementary').getByText('Levent Özer', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Göreve dön' }).click();
  await expect(page.getByRole('button', { name: 'Seçim kartını kapat' })).toBeHidden();
  await expect(page.locator('#guide-panel')).toBeFocused();
  await expect(page.getByRole('region', { name: 'Rehber paneli' })).toBeVisible();

  await page.getByRole('button', { name: /Levent Özer/ }).click();
  await expect(page.getByText('P029', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Seçim kartını kapat' }).click();
  await expect(page.getByText('P029', { exact: true })).toBeHidden();
  expect(await page.evaluate(() => Object.keys(localStorage).length)).toBe(storageBefore);
});

test('sonuçsuz arama anlaşılır geri bildirim gösterir', async ({ page }) => {
  await openWorkspace(page);
  await page.getByLabel('Kişi, birim veya oda ara').fill('xyzzy-000');
  await expect(page.getByText(/Sonuç bulunamadı/)).toBeVisible();
});

test('WebGL yoksa hata ve yeniden deneme görünür', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      if (type.includes('webgl')) return null;
      return (original as (this: HTMLCanvasElement, ...a: unknown[]) => unknown).call(this, type, ...args);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Başla', exact: true }).click();
  await expect(page.getByRole('alert')).toContainText('WebGL');
  await expect(page.getByRole('button', { name: 'Sahneyi yeniden dene' })).toBeVisible();
  await expect(page.getByText('Sahne yüklenemedi')).toBeVisible();
  // Hata durumunda ölü sahne/kamera düğmeleri kalmamalı.
  await expect(page.locator('.office-scene canvas')).toHaveCount(0);
  await expect(page.getByRole('button', { name: '45° görünüm' })).toHaveCount(0);
  // Destek hâlâ yokken yeniden deneme "yükleniyor"da takılmadan hatayı tekrar gösterir.
  await page.getByRole('button', { name: 'Sahneyi yeniden dene' }).click();
  await expect(page.getByRole('alert')).toContainText('WebGL');
  await expect(page.getByText('Sahne yükleniyor…')).toBeHidden();
});

test('sahne bağlantısı kesilirse hata görünür ve yeniden deneme sahneyi geri getirir', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await openWorkspace(page);
  await page.evaluate(() => {
    document.querySelector('.office-scene canvas')?.dispatchEvent(new Event('webglcontextlost', { cancelable: true }));
  });
  await expect(page.getByRole('alert')).toContainText('3B sahne bağlantısı kesildi');
  await expect(page.locator('.office-scene canvas')).toHaveCount(0);
  await page.getByRole('button', { name: 'Sahneyi yeniden dene' }).click();
  await expect(page.getByText('Sahne hazır')).toBeVisible();
  await expect(page.locator('.office-scene canvas')).toHaveCount(1);
  expect(errors).toEqual([]);
});
