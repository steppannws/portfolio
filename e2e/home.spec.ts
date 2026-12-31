import { expect, test } from '@playwright/test';

test('home leads with products and links back to the previous site', async ({ page }) => {
  await page.goto('./');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Forward deployed engineer and product maker.' })
  ).toBeVisible();
  await expect(page.locator('header canvas')).toBeAttached();
  await expect(page.locator('#products article')).toHaveCount(9);
  await expect(page.locator('#work tbody tr')).toHaveCount(7);

  await page.getByRole('link', { name: /previous site/ }).click();
  await expect(page).toHaveURL(/\/portfolio\/$/);
  await expect(page.getByRole('heading', { name: /Stepan Nikulenko/ })).toBeVisible();
});

test('"right now" rows jump to their product tile', async ({ page }) => {
  await page.goto('./');
  await page.locator('a[href="#remotego"]').click();
  await expect(page.locator('#remotego')).toBeInViewport();
});
