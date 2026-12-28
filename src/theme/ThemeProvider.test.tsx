import { render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ThemeToggle from '../components/ThemeToggle.tsx';
import { useTheme } from './ThemeContext.ts';
import ThemeProvider from './ThemeProvider.tsx';

afterEach(() => {
  document.documentElement.classList.remove('dark');
  vi.restoreAllMocks();
});

describe('theme context', () => {
  it('is light by default', () => {
    const { result } = renderHook(useTheme, { wrapper: ThemeProvider });

    expect(result.current.theme).toBe('light');
    expect(document.documentElement).not.toHaveClass('dark');
  });

  it('switches to dark and back to light', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    await user.click(screen.getByRole('button', { name: /dark theme/iu }));
    expect(document.documentElement).toHaveClass('dark');

    await user.click(screen.getByRole('button', { name: /light theme/iu }));
    expect(document.documentElement).not.toHaveClass('dark');
    expect(screen.getByRole('button', { name: /dark theme/iu })).toBeInTheDocument();
  });

  it('useTheme throws outside ThemeProvider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(useTheme)).toThrow('useTheme must be used inside ThemeProvider');
  });
});
