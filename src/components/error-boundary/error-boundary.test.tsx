import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import CrashTestButton from '../crash-test-button/crash-test-button.tsx';
import ErrorBoundary from './error-boundary.tsx';

describe('ErrorBoundary', () => {
  test('renders its children while nothing fails', () => {
    render(
      <ErrorBoundary>
        <p>All good</p>
      </ErrorBoundary>,
    );
    expect(screen.getByText('All good')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('the test button shows the fallback, logs the error and Try again recovers', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();
    render(
      <ErrorBoundary>
        <CrashTestButton />
      </ErrorBoundary>,
    );

    await user.click(screen.getByRole('button', { name: 'Trigger test error' }));

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Something went wrong');
    expect(alert).toHaveTextContent('Test error from CrashTestButton');
    expect(consoleError).toHaveBeenCalledWith(
      'ErrorBoundary caught an error:',
      expect.objectContaining({ message: 'Test error from CrashTestButton' }),
      expect.stringContaining('CrashTestButton'),
    );

    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Trigger test error' })).toBeInTheDocument();
  });
});
