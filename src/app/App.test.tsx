import { screen, waitFor, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { mockApi, reply } from '../test/fixtures.ts';
import { currentURL, renderApp } from '../test/renderApp.tsx';

const navLink = (name: string) =>
  within(screen.getByRole('navigation', { name: 'Primary navigation' })).getByRole('link', {
    name,
  });

it.each(['/', '/characters'])('shows the catalog inside the layout at %s', async (url) => {
  mockApi();
  await renderApp(url);

  expect(await screen.findByRole('heading', { name: 'Character Catalog' })).toBeVisible();
  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  expect(navLink('Characters')).toHaveAttribute('aria-current', 'page');
  expect(navLink('About')).not.toHaveAttribute('aria-current');
});

it('shows the About page without requesting characters', async () => {
  const { fetchMock } = mockApi();
  await renderApp('/about');

  expect(await screen.findByRole('heading', { name: 'About' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'RS School React course' })).toHaveAttribute(
    'href',
    'https://rs.school/courses/reactjs',
  );
  expect(navLink('About')).toHaveAttribute('aria-current', 'page');
  expect(fetchMock).not.toHaveBeenCalled();
});

it('navigates with the header links and the browser back button', async () => {
  mockApi();
  const user = await renderApp('/characters?page=2');
  await screen.findByText('Character 21');

  await user.click(navLink('About'));
  expect(await screen.findByRole('heading', { name: 'About' })).toBeVisible();
  expect(currentURL()).toBe('/about');

  window.history.back();
  expect(await screen.findByText('Character 21')).toBeVisible();
  expect(currentURL()).toBe('/characters?page=2');

  await user.click(navLink('Characters'));
  expect(await screen.findByText('Character 11')).toBeVisible();
  expect(currentURL()).toBe('/characters');
});

it('shows the 404 page for an unknown URL with a link back to the app', async () => {
  mockApi();
  const user = await renderApp('/no/such/page');

  expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeVisible();
  expect(screen.getByText('/no/such/page')).toBeVisible();

  await user.click(screen.getByRole('link', { name: 'Back to characters' }));
  expect(await screen.findByRole('heading', { name: 'Character Catalog' })).toBeVisible();
  expect(currentURL()).toBe('/');
});

it('shows an error inside the layout when the list request fails', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  mockApi(() => reply({}, 500));
  await renderApp('/');

  expect(await screen.findByText(/The server responded with status 500/u)).toBeVisible();
  expect(screen.getByRole('banner')).toBeInTheDocument();
  await waitFor(() => expect(screen.queryByRole('status')).not.toBeInTheDocument());
});
