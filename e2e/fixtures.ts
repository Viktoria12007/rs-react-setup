import type { Page } from '@playwright/test';
import type { Product } from '../src/types/types.ts';

const products: Product[] = [
  {
    id: 1,
    title: 'Backpack',
    price: 100,
    description: 'A backpack for every day',
    category: 'bags',
    image: '',
    rating: { rate: 4, count: 10 },
  },
  {
    id: 2,
    title: 'Ring',
    price: 9.5,
    description: 'A silver ring',
    category: 'jewelery',
    image: '',
    rating: { rate: 5, count: 3 },
  },
];

export async function openShop(page: Page) {
  await page.route('https://fakestoreapi.com/products', (route) =>
    route.fulfill({ json: products }),
  );
  await page.goto('./');
}

export const getFlyout = (page: Page) => page.getByRole('complementary');

export const getQuantity = (page: Page, title: string) =>
  page.getByRole('main').getByRole('group', { name: `Quantity of ${title}` });

export async function openView(page: Page, name: 'Catalog' | 'Cart') {
  await page.getByRole('navigation').getByRole('button', { name }).click();
}

export const getAddButton = (page: Page, title: string) =>
  page.getByRole('button', { name: `Add to cart: ${title}` });
