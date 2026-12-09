import { expect, test } from '@playwright/test';

test('3B ofiste masa ve oda seçimi ile açma kapama çalışır', async ({ page }) => {
  await page.setViewportSize({ width: 940, height: 709 });
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));

  await page.goto('/');
  await expect(page.getByText('Sahne hazır')).toBeVisible();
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
  await canvas.click({ position: { x: 253, y: 374 } });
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
