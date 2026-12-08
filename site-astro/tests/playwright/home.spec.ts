import { test, expect } from '@playwright/test';

test('home page renders profile, projects, essays and photos', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.name')).toHaveText('Jevan Goldsmith');
  await expect(page.locator('#newsletter')).toBeVisible();
  await expect(page.locator('.proj')).toHaveCount(4);
  await expect(page.locator('#essays a.essay').first()).toHaveAttribute('href', /^\/essays\/[a-z0-9-]+$/);
  await expect(page.locator('#jg .ph').first()).toBeAttached();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('photo filters and lightbox work', async ({ page }) => {
  await page.goto('/');
  const total = await page.locator('#jg .ph').count();
  await page.locator('#chips .chip[data-f="vn"]').click();
  const visible = await page.locator('#jg .ph:not([hidden])').count();
  expect(visible).toBeGreaterThan(0);
  expect(visible).toBeLessThan(total);
  await page.locator('#jg .ph:not([hidden])').first().click();
  await expect(page.locator('#lb')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#lb')).toBeHidden();
});

test('an essay title opens its standalone page', async ({ page }) => {
  await page.goto('/');
  const first = page.locator('#essays a.essay').first();
  const title = (await first.textContent())?.trim() || '';
  await first.click();
  await expect(page).toHaveURL(/\/essays\/[a-z0-9-]+(\.html)?$/);
  await expect(page.locator('h1')).toHaveText(title);
});

test('home page has no console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});
