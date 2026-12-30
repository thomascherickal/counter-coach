import { test, expect } from '@playwright/test';

async function tabTo(page, locator) {
  for (let i = 0; i < 100; i += 1) {
    if (await locator.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('not reachable by keyboard');
}

test.beforeEach(({ page }) => page.route('https://openrouter.ai/**', (r) => r.fulfill({ json: { data: [] }, headers: { 'access-control-allow-origin': '*' } }))); // tabbing may pass the assistant

test('type the numbers, get the script, rehearse in call mode, by keyboard', async ({ page }) => {
  await page.goto('./#/');
  const fill = async (label, value) => {
    await tabTo(page, page.getByLabel(label, { exact: true }));
    await page.keyboard.type(value);
  };
  await fill('Offered base', '105000');
  await fill('Band low', '100000');
  await fill('Band high', '120000');
  await fill('Walk-away figure', '108000');
  await tabTo(page, page.getByRole('button', { name: 'See my script' }));
  await page.keyboard.press('Enter');
  await expect(page.getByText('below the figure you said you need')).toBeVisible();
  await expect(page.locator('main')).not.toContainText('108,000');
  await tabTo(page, page.getByRole('link', { name: 'Call mode' }));
  await page.keyboard.press('Enter');
  await expect(page.locator('.stage')).toContainText('Thank them');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.stage')).toContainText('115,000');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.stage')).toContainText('Count to ten');
  await page.goto('./#/');
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByLabel('Walk-away figure')).toBeHidden();
});
