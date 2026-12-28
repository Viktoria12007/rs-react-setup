import { expect, test } from '@playwright/test';
import { getAddButton, getFlyout, getQuantity, openShop, openView } from './fixtures.ts';

test.beforeEach(async ({ page }) => {
  await openShop(page);
});

test('adds a product to the cart', async ({ page }) => {
  await expect(getFlyout(page).getByText('🛒 0 items', { exact: true })).toBeVisible();

  await getAddButton(page, 'Backpack').click();

  await expect(getQuantity(page, 'Backpack').getByText('1', { exact: true })).toBeVisible();
  await expect(getAddButton(page, 'Backpack')).toBeHidden();
  await expect(getAddButton(page, 'Ring')).toBeVisible();
  await expect(getFlyout(page).getByText('🛒 1 item', { exact: true })).toBeVisible();
  await expect(getFlyout(page)).toContainText('$100.00');
});

test('changes the quantity and removes the product at zero', async ({ page }) => {
  await getAddButton(page, 'Backpack').click();
  await openView(page, 'Cart');

  const quantity = getQuantity(page, 'Backpack');
  const decrease = quantity.getByRole('button', { name: 'Decrease quantity' });

  await quantity.getByRole('button', { name: 'Increase quantity' }).click();
  await expect(quantity.getByText('2', { exact: true })).toBeVisible();
  await expect(page.getByText('Total: $200.00')).toBeVisible();
  await expect(getFlyout(page).getByText('🛒 2 items', { exact: true })).toBeVisible();

  await decrease.click();
  await expect(quantity.getByText('1', { exact: true })).toBeVisible();
  await expect(page.getByText('Total: $100.00')).toBeVisible();

  await decrease.click();
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
  await expect(getFlyout(page).getByText('🛒 0 items', { exact: true })).toBeVisible();
});

test('keeps the cart when moving between the catalog and the cart', async ({ page }) => {
  await getAddButton(page, 'Backpack').click();
  await getAddButton(page, 'Ring').click();

  await openView(page, 'Cart');
  await expect(page.getByRole('main').getByRole('listitem')).toHaveCount(2);
  await expect(page.getByText('Total: $109.50')).toBeVisible();

  await openView(page, 'Catalog');
  await expect(page.getByRole('heading', { name: 'Catalog' })).toBeVisible();
  await expect(getQuantity(page, 'Backpack').getByText('1', { exact: true })).toBeVisible();
  await expect(getQuantity(page, 'Ring').getByText('1', { exact: true })).toBeVisible();
});

test('keeps the cart after a page reload', async ({ page }) => {
  await getAddButton(page, 'Backpack').click();
  await getQuantity(page, 'Backpack').getByRole('button', { name: 'Increase quantity' }).click();
  await expect(getFlyout(page).getByText('🛒 2 items', { exact: true })).toBeVisible();

  await page.reload();

  await expect(getQuantity(page, 'Backpack').getByText('2', { exact: true })).toBeVisible();
  await expect(getFlyout(page).getByText('🛒 2 items', { exact: true })).toBeVisible();
  await expect(getFlyout(page)).toContainText('$200.00');
});
