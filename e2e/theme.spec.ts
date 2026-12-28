import { expect, test } from '@playwright/test';
import { openShop, openView } from './fixtures.ts';

test('switches the theme and keeps it on the cart screen', async ({ page }) => {
  await openShop(page);
  const html = page.locator('html');
  const getBackground = () => html.evaluate((element) => getComputedStyle(element).backgroundColor);
  const lightBackground = await getBackground();

  await page.getByRole('button', { name: 'Dark theme' }).click();
  await expect(html).toHaveCSS('color-scheme', 'dark');
  expect(await getBackground()).not.toBe(lightBackground);

  await openView(page, 'Cart');
  await expect(page.getByRole('heading', { name: 'Cart' })).toBeVisible();
  await expect(html).toHaveCSS('color-scheme', 'dark');

  await page.getByRole('button', { name: 'Light theme' }).click();
  await expect(html).toHaveCSS('color-scheme', 'light');
  expect(await getBackground()).toBe(lightBackground);
});
