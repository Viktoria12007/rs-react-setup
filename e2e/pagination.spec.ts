import { catalog, expect, test } from './fixtures.ts';

test('pages through the list and keeps the page in the URL', async ({ page }) => {
  const { list, card, pagination } = catalog(page);
  const prev = pagination.getByRole('button', { name: 'Prev' });
  const next = pagination.getByRole('button', { name: 'Next' });

  await page.goto('');
  await expect(card('Rick 1')).toBeVisible();
  await expect(list.getByRole('listitem')).toHaveCount(20);
  await expect(prev).toBeDisabled();

  await next.click();
  await expect(page).toHaveURL('?page=2');
  await expect(card('Rick 21')).toBeVisible();
  await expect(card('Rick 1')).toBeHidden();

  await pagination.getByRole('button', { name: '3', exact: true }).click();
  await expect(page).toHaveURL('?page=3');
  await expect(list.getByRole('listitem')).toHaveCount(5);
  await expect(next).toBeDisabled();

  await prev.click();
  await expect(page).toHaveURL('?page=2');
  await expect(card('Rick 21')).toBeVisible();
});

test('restores the page after a reload and with the back button', async ({ page }) => {
  const { card, pagination } = catalog(page);

  await page.goto('?page=2');
  await expect(card('Rick 21')).toBeVisible();
  await page.reload();
  await expect(card('Rick 21')).toBeVisible();
  await expect(pagination.getByRole('button', { name: '2', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );

  await pagination.getByRole('button', { name: 'Next' }).click();
  await expect(card('Rick 41')).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL('?page=2');
  await expect(card('Rick 21')).toBeVisible();
});
