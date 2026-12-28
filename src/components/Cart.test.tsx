import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useAppStore } from '../store';
import { mockFetch, products, resetStore } from '../test/helpers.ts';
import type { Status } from '../types/types.ts';
import CartFlyout from './CartFlyout.tsx';
import CartPage from './CartPage.tsx';

const cart = [
  { productId: 1, quantity: 2 },
  { productId: 2, quantity: 1 },
];

beforeEach(resetStore);
afterEach(() => {
  vi.unstubAllGlobals();
});

describe('CartPage', () => {
  it('says that the cart is empty', () => {
    render(<CartPage />);
    expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Clear cart' })).not.toBeInTheDocument();
  });
  it('shows the loader while the products are loading', () => {
    useAppStore.setState({ cart, status: 'loading' });
    render(<CartPage />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.queryByText(/total/iu)).not.toBeInTheDocument();
  });
  it('shows an error and the cart after "Try again"', async () => {
    const user = userEvent.setup();
    mockFetch();
    useAppStore.setState({ cart, status: 'error' });
    render(<CartPage />);
    expect(screen.getByRole('alert')).toHaveTextContent('Could not load the cart.');
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Backpack')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
  it('shows the price of each row and the total', () => {
    useAppStore.setState({ cart, products, status: 'success' });
    render(<CartPage />);
    const rows = screen.getAllByRole('listitem');
    expect(rows).toHaveLength(2);
    expect(within(rows[0]).getByText('$200.00')).toBeInTheDocument();
    expect(within(rows[1]).getByText('$9.50')).toBeInTheDocument();
    expect(screen.getByText('Total: $209.50')).toBeInTheDocument();
  });
  it('updates the total when the quantity changes', async () => {
    const user = userEvent.setup();
    useAppStore.setState({ cart, products, status: 'success' });
    render(<CartPage />);
    const control = screen.getByRole('group', { name: 'Quantity of Ring' });
    await user.click(within(control).getByRole('button', { name: 'Increase quantity' }));
    expect(screen.getByText('Total: $219.00')).toBeInTheDocument();
  });
  it('removes a product', async () => {
    const user = userEvent.setup();
    useAppStore.setState({ cart, products, status: 'success' });
    render(<CartPage />);
    await user.click(screen.getByRole('button', { name: 'Remove Backpack' }));
    expect(screen.queryByText('Backpack')).not.toBeInTheDocument();
    expect(screen.getByText('Total: $9.50')).toBeInTheDocument();
  });
});

it('clears the cart', async () => {
  const user = userEvent.setup();
  useAppStore.setState({ cart, products, status: 'success' });
  render(<CartPage />);
  await user.click(screen.getByRole('button', { name: 'Clear cart' }));
  expect(screen.getByText('Your cart is empty.')).toBeInTheDocument();
  expect(screen.queryByText(/total/iu)).not.toBeInTheDocument();
});

describe('CartFlyout', () => {
  it('shows zero items for an empty cart', () => {
    render(<CartFlyout />);
    const toggle = within(screen.getByRole('button'));
    expect(toggle.getByText(/\b0 items$/u)).toBeInTheDocument();
    expect(toggle.getByText('$0.00')).toBeInTheDocument();
  });

  it.each([
    { quantity: 1, count: /\b1 item$/u, total: '$100.00' },
    { quantity: 2, count: /\b2 items$/u, total: '$200.00' },
  ])('shows the count and the total for quantity $quantity', ({ quantity, count, total }) => {
    useAppStore.setState({ cart: [{ productId: 1, quantity }], products, status: 'success' });
    render(<CartFlyout />);
    const toggle = within(screen.getByRole('button'));
    expect(toggle.getByText(count)).toBeInTheDocument();
    expect(toggle.getByText(total)).toBeInTheDocument();
  });

  it.each<{ status: Status; text: string }>([
    { status: 'idle', text: 'Cart is loading...' },
    { status: 'loading', text: 'Cart is loading...' },
    { status: 'error', text: 'Could not load the cart' },
  ])('shows "$text" instead of the total when the status is $status', ({ status, text }) => {
    useAppStore.setState({ cart, status });
    render(<CartFlyout />);
    expect(screen.getByRole('button')).toHaveTextContent(text);
    expect(screen.queryByText('$0.00')).not.toBeInTheDocument();
  });

  it('opens and closes the list of items', async () => {
    const user = userEvent.setup();
    useAppStore.setState({ cart, products, status: 'success' });
    render(<CartFlyout />);
    const toggle = screen.getByRole('button', { name: /3 items/u });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
