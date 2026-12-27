import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

declare const jsdom: { window: Window };
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: jsdom.window.localStorage,
});

const unexpectedFetch = vi.fn<typeof fetch>((input) => {
  throw new Error(`Unexpected network call: ${String(input)}`);
});

beforeEach(() => {
  unexpectedFetch.mockClear();
  vi.stubGlobal('fetch', unexpectedFetch);
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  if (unexpectedFetch.mock.calls.length > 0) {
    throw new Error(
      `A test called fetch without mocking it: ${String(unexpectedFetch.mock.calls[0][0])}`,
    );
  }
});
