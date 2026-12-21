import { catalog, expect, test } from './fixtures.ts';

test('shows the 404 page for an unknown URL and leads back to the catalog', async ({ page }) => {
  await page.goto('no/such/page');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await expect(page.getByText('/no/such/page')).toBeVisible();

  await page.getByRole('link', { name: 'Back to characters' }).click();
  await expect(page).toHaveURL('');
  await expect(catalog(page).card('Rick 1')).toBeVisible();
});
