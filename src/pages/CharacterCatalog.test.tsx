import { screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { makeCharacter, makeList, mockApi, pendingReply, reply } from '../test/fixtures.ts';
import { currentURL, renderApp } from '../test/renderApp.tsx';

const pagination = () => within(screen.getByRole('navigation', { name: 'Pagination' }));
const list = () => within(screen.getByRole('region', { name: 'Character list' }));

it('appears only after the data has loaded', async () => {
  const response = pendingReply();
  const { fetchMock } = mockApi(() => response.promise);
  await renderApp('/');

  await waitFor(() => expect(fetchMock).toHaveBeenCalledOnce());
  expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();

  response.send(reply(makeList([makeCharacter(11)])));
  expect(await screen.findByRole('navigation', { name: 'Pagination' })).toBeVisible();
  expect(list().getByText('Character 11')).toBeVisible();
});

it('keeps the URL, the request and the list in step for Next, Prev and a page number', async () => {
  const { requests } = mockApi();
  const user = await renderApp('/?page=1');
  await screen.findByText('Character 11');

  for (const [button, page] of [
    ['Next →', 2],
    ['3', 3],
    ['← Prev', 2],
  ] as const) {
    await user.click(pagination().getByRole('button', { name: button }));

    expect(await screen.findByText(`Character ${page}1`)).toBeVisible();
    expect(list().getAllByRole('listitem')).toHaveLength(2);
    expect(currentURL()).toBe(`/?page=${page}`);
    expect(requests().at(-1)).toContain(`page=${page}`);
    expect(pagination().getByRole('button', { name: String(page) })).toHaveAttribute(
      'aria-current',
      'page',
    );
  }
});

it('shows the loader over the list while the next page loads', async () => {
  const response = pendingReply();
  mockApi((url) => (url.searchParams.get('page') === '2' ? response.promise : undefined));
  const user = await renderApp('/');
  await screen.findByText('Character 11');

  await user.click(pagination().getByRole('button', { name: '2' }));
  expect(await list().findByRole('status')).toBeInTheDocument();

  response.send(reply(makeList([makeCharacter(21)])));
  expect(await screen.findByText('Character 21')).toBeVisible();
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});

it.each([
  ['/?page=0&search=rick', '/?page=1&search=rick'],
  ['/?page=abc', '/?page=1'],
])('replaces an invalid page: %s becomes %s', async (from, to) => {
  const { requests } = mockApi();
  await renderApp(from);

  await screen.findByRole('navigation', { name: 'Pagination' });
  expect(currentURL()).toBe(to);
  expect(requests()).toHaveLength(1);
  expect(requests()[0]).toContain('page=1');
});

describe('search', () => {
  it('goes to the URL and the request and resets the page to 1', async () => {
    const { requests } = mockApi();
    const user = await renderApp('/?page=3');
    await screen.findByText('Character 31');

    await user.type(screen.getByRole('searchbox'), '  rick {Enter}');

    expect(await screen.findByText('rick Sanchez')).toBeVisible();
    expect(currentURL()).toBe('/?page=1&search=rick');
    expect(requests().at(-1)).toMatch(/page=1&name=rick$/u);
  });

  it('is restored from the URL and removed when cleared', async () => {
    mockApi();
    const user = await renderApp('/?search=rick');
    await screen.findByText('rick Sanchez');
    expect(screen.getByRole('searchbox')).toHaveValue('rick');

    await user.clear(screen.getByRole('searchbox'));
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByText('Character 11')).toBeVisible();
    expect(currentURL()).toBe('/?page=1');
  });

  it.each([
    ['/?search=nobody', 'No characters found for “nobody”.'],
    ['/?page=99', 'No characters on this page.'],
  ])('shows a message and no pagination when %s has no results', async (url, message) => {
    mockApi(() => reply({ error: 'There is nothing here' }, 404));
    await renderApp(url);

    expect(await screen.findByText(message)).toBeVisible();
    expect(screen.queryByRole('navigation', { name: 'Pagination' })).not.toBeInTheDocument();
  });
});
