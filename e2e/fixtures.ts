import { test as base, expect, type Page } from '@playwright/test';
import type { Character } from '../src/types/types.ts';

const PAGE_SIZE = 20;

const characters: Character[] = Array.from({ length: 45 }, (_, index) => {
  const id = index + 1;
  return {
    id,
    name: `${id % 2 ? 'Rick' : 'Morty'} ${id}`,
    species: 'Human',
    gender: 'Male',
    status: 'Alive',
    image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
    type: '',
    url: `https://rickandmortyapi.com/api/character/${id}`,
    episode: ['episode/1', 'episode/2'],
    location: { name: 'Citadel of Ricks', url: '' },
    origin: { name: `Earth ${id}`, url: '' },
    createdAt: '2017-11-04T18:48:46.250Z',
  };
});

function getReply(url: URL): unknown {
  const id = /\/character\/(\d+)$/u.exec(url.pathname)?.[1];
  if (id) {
    return characters.find((character) => character.id === Number(id));
  }

  const name = (url.searchParams.get('name') ?? '').toLowerCase();
  const page = Number(url.searchParams.get('page'));
  const found = characters.filter((character) => character.name.toLowerCase().includes(name));
  const results = found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return results.length > 0
    ? { info: { count: found.length, pages: Math.ceil(found.length / PAGE_SIZE) }, results }
    : undefined;
}

async function mockApi(page: Page) {
  await page.route('https://rickandmortyapi.com/**', async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.includes('/avatar/')) {
      await route.fulfill({
        contentType: 'image/svg+xml',
        body: '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
      });
      return;
    }

    const body = getReply(url);
    await route.fulfill({
      status: body ? 200 : 404,
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: body ?? { error: 'There is nothing here' },
    });
  });
}

export const test = base.extend<{ api: void }>({
  api: [
    async ({ page }, use) => {
      await mockApi(page);
      await use();
    },
    { auto: true },
  ],
});

export { expect };

export function catalog(page: Page) {
  const list = page.getByRole('region', { name: 'Character list' });
  return {
    list,
    card: (name: string) =>
      list.getByRole('link').filter({ has: page.getByRole('heading', { name, exact: true }) }),
    pagination: page.getByRole('navigation', { name: 'Pagination' }),
    details: page.getByRole('complementary', { name: 'Character details' }),
    search: page.getByRole('searchbox', { name: 'Search characters by name' }),
  };
}
