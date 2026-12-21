import { test, expect } from './fixtures.ts';

test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('');
  await expect(page.getByRole('heading', { name: /character catalog/iu })).toBeVisible();
});
