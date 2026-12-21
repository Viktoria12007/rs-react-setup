import { render, screen } from '@testing-library/react';
import { createMemoryRouter, data, RouterProvider } from 'react-router';
import { expect, it, vi } from 'vitest';
import ErrorBoundary from './ErrorBoundary.tsx';

it.each([
  ['a 404 response', data(null, 404), 'Page not found'],
  ['a 500 response', data(null, 500), 'Server error'],
  ['another response', data(null, 403), 'Error: 403'],
  ['an Error', new Error('Boom'), 'Something went wrong. Please try again.'],
  ['anything else', 'Boom', 'An unexpected error occurred'],
])('shows a message for %s', async (_name, error, message) => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  const router = createMemoryRouter([
    {
      path: '/',
      loader: () => {
        throw error;
      },
      ErrorBoundary,
    },
  ]);
  render(<RouterProvider router={router} />);

  expect(await screen.findByRole('heading', { name: message })).toBeVisible();
});
