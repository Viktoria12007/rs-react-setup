import { screen, waitFor, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { makeCharacter, mockApi, pendingReply, reply } from '../test/fixtures.ts';
import { currentURL, renderApp } from '../test/renderApp.tsx';

const list = () => within(screen.getByRole('region', { name: 'Character list' }));
const details = () => within(screen.getByRole('complementary', { name: 'Character details' }));
const queryDetails = () => screen.queryByRole('complementary', { name: 'Character details' });
const card = (name: string) => list().getByRole('link', { name: new RegExp(name, 'u') });

it('opens beside the list on click and keeps the page', async () => {
  const { requests } = mockApi();
  const user = await renderApp('/?page=2');
  await screen.findByText('Character 21');
  expect(queryDetails()).not.toBeInTheDocument();

  await user.click(card('Character 22'));

  expect(await screen.findByRole('heading', { name: 'Character 22', level: 3 })).toBeVisible();
  expect(await screen.findByRole('heading', { name: 'Details' })).toBeVisible();
  expect(details().getByRole('heading', { name: 'Character 22' })).toBeVisible();
  expect(currentURL()).toBe('/characters/22?page=2');
  expect(card('Character 21')).toBeVisible();
  expect(card('Character 22')).toHaveAttribute('aria-current', 'page');

  expect(requests()).toHaveLength(2);
});

it('opens the panel with a loader at once, before the data arrives', async () => {
  const replies = new Map([
    [11, pendingReply()],
    [12, pendingReply()],
  ]);
  mockApi((url) => replies.get(Number(url.pathname.split('/').at(-1)))?.promise);
  const user = await renderApp('/');
  await screen.findByText('Character 11');

  for (const [id, response] of replies) {
    await user.click(card(`Character ${id}`));

    await waitFor(() => expect(details().getByRole('status')).toBeInTheDocument());
    expect(details().queryByText(`Character ${id}`)).not.toBeInTheDocument();
    expect(list().queryByRole('status')).not.toBeInTheDocument();

    response.send(reply(makeCharacter(id)));
    expect(await details().findByRole('heading', { name: `Character ${id}` })).toBeVisible();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  }
});

it('opens from a direct link and shows every field', async () => {
  mockApi((url) =>
    url.pathname.endsWith('/7')
      ? reply(makeCharacter(7, { name: 'Abradolf Lincler', status: 'unknown', type: 'Clone' }))
      : undefined,
  );
  await renderApp('/characters/7?page=2');

  expect(await screen.findByRole('heading', { name: 'Abradolf Lincler' })).toBeVisible();
  expect(details().getByRole('img', { name: 'Abradolf Lincler' })).toBeVisible();
  expect(details().getByText('unknown — Human')).toBeVisible();
  for (const [term, value] of [
    ['Gender', 'Male'],
    ['Type', 'Clone'],
    ['Origin', 'Earth (C-137)'],
    ['Location', 'Citadel of Ricks'],
    ['Episodes', '2'],
  ]) {
    expect(details().getByText(term).nextElementSibling).toHaveTextContent(value);
  }
  expect(list().getByText('Character 21')).toBeVisible();
});

it('hides the type when the character has none', async () => {
  mockApi();
  await renderApp('/characters/7');

  await screen.findByRole('heading', { name: 'Character 7' });
  expect(details().queryByText('Type')).not.toBeInTheDocument();
});

it('closes and keeps the page and the search', async () => {
  mockApi();
  const user = await renderApp('/characters/1?page=1&search=rick');
  await screen.findByRole('heading', { name: 'Details' });

  await user.click(screen.getByRole('link', { name: 'Close details' }));

  await waitFor(() => expect(queryDetails()).not.toBeInTheDocument());
  expect(currentURL()).toBe('/?page=1&search=rick');
  expect(list().getByText('rick Sanchez')).toBeVisible();
});

it('says when the character does not exist', async () => {
  mockApi((url) => (url.pathname.endsWith('/9999') ? reply({}, 404) : undefined));
  await renderApp('/characters/9999');

  expect(await screen.findByRole('alert')).toHaveTextContent('Character not found.');
  expect(list().getByText('Character 11')).toBeVisible();
});

it('keeps the list when the details request fails', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  mockApi((url) => (url.pathname.endsWith('/11') ? reply({}, 500) : undefined));
  const user = await renderApp('/');
  await screen.findByText('Character 11');

  await user.click(card('Character 11'));

  expect(await screen.findByText(/The server responded with status 500/u)).toBeVisible();
  expect(details().getByText(/The server responded with status 500/u)).toBeVisible();
  expect(card('Character 12')).toBeVisible();
});
