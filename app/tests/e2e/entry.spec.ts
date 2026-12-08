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
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'İçeriğe geç' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  await expect(page).toHaveURL(/#main$/);
  await page.reload();
  await expect(page.getByRole('heading', { name: 'Öğren ve Uygula', exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});
