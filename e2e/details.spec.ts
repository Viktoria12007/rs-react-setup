import { catalog, expect, test } from './fixtures.ts';

test('opens a character beside the list and closes it', async ({ page }) => {
  const { card, details } = catalog(page);

  await page.goto('?page=2');
  await expect(card('Rick 21')).toBeVisible();
  await expect(details).toBeHidden();

  await card('Rick 21').click();
  await expect(page).toHaveURL('characters/21?page=2');
  await expect(details.getByRole('heading', { name: 'Rick 21' })).toBeVisible();
  await expect(details.getByText('Earth 21')).toBeVisible();
  await expect(card('Morty 22')).toBeVisible();

  await card('Morty 22').click();
  await expect(page).toHaveURL('characters/22?page=2');
  await expect(details.getByRole('heading', { name: 'Morty 22' })).toBeVisible();

  await details.getByRole('link', { name: 'Close details' }).click();
  await expect(details).toBeHidden();
  await expect(page).toHaveURL('?page=2');
  await expect(card('Rick 21')).toBeVisible();
});

test('opens a character from a direct link', async ({ page }) => {
  const { card, details } = catalog(page);

  await page.goto('characters/3?page=2');
  await expect(details.getByRole('heading', { name: 'Rick 3' })).toBeVisible();
  await expect(card('Rick 21')).toBeVisible();
});
