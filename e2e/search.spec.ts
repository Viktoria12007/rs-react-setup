import { catalog, expect, test } from './fixtures.ts';

test('filters the list, resets the page and keeps the search in the URL', async ({ page }) => {
  const { list, card, pagination, search } = catalog(page);

  await page.goto('?page=3');
  await expect(card('Rick 41')).toBeVisible();

  await search.fill('rick');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page).toHaveURL('?page=1&search=rick');
  await expect(list.getByText('23 characters found')).toBeVisible();
  await expect(card('Rick 1')).toBeVisible();
  await expect(card('Morty 2')).toBeHidden();

  await pagination.getByRole('button', { name: 'Next' }).click();
  await expect(page).toHaveURL('?page=2&search=rick');
  await expect(list.getByRole('listitem')).toHaveCount(3);

  await page.reload();
  await expect(search).toHaveValue('rick');
  await expect(card('Rick 45')).toBeVisible();
});

test('says when nothing is found and goes back to the previous list', async ({ page }) => {
  const { list, card, pagination, search } = catalog(page);

  await page.goto('');
  await expect(card('Rick 1')).toBeVisible();

  await search.fill('nobody');
  await search.press('Enter');
  await expect(list.getByText('No characters found for “nobody”.')).toBeVisible();
  await expect(pagination).toBeHidden();

  await page.goBack();
  await expect(card('Rick 1')).toBeVisible();
  await expect(search).toHaveValue('');
});
