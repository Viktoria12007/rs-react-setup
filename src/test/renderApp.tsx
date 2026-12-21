import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { onTestFinished, vi } from 'vitest';

export async function renderApp(url: string) {
  vi.resetModules();
  window.history.replaceState(null, '', url);

  const { default: router } = await import('../app/router.tsx');
  const { App } = await import('../app/App.tsx');
  onTestFinished(() => router.dispose());

  render(<App />);
  return userEvent.setup();
}

export function currentURL() {
  return window.location.pathname + window.location.search;
}
