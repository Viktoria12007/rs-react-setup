import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App.tsx';
import { mockFetch, resetStore } from './test/helpers.ts';
import ThemeProvider from './theme/ThemeProvider.tsx';

beforeEach(resetStore);
afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App', () => {
  it('adds a product in the catalog and shows it in the flyout and the cart', async () => {
    const user = userEvent.setup();
    mockFetch();
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { name: 'Mini-shop' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Catalog' })).toHaveAttribute('aria-current', 'page');

    await user.click(await screen.findByRole('button', { name: 'Add to cart: Backpack' }));

    const flyout = within(screen.getByRole('complementary'));
    expect(flyout.getByRole('button', { name: /1 item/u })).toHaveTextContent('$100.00');

    await user.click(screen.getByRole('button', { name: 'Cart' }));

    expect(screen.getByRole('button', { name: 'Cart' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: 'Catalog' })).not.toHaveAttribute('aria-current');

    const main = within(screen.getByRole('main'));
    expect(main.getByRole('heading', { name: 'Cart' })).toBeInTheDocument();
    expect(main.getByText('Backpack')).toBeInTheDocument();
    expect(main.getByText('Total: $100.00')).toBeInTheDocument();
  });
});
