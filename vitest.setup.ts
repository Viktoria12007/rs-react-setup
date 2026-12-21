// Adds custom jest-dom matchers (toBeInTheDocument, toHaveTextContent, ...) to Vitest's expect.
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

let unexpectedRequests: string[] = [];

beforeEach(() => {
  unexpectedRequests = [];
  vi.stubGlobal('fetch', (input: RequestInfo | URL) => {
    const url = input instanceof Request ? input.url : String(input);
    unexpectedRequests.push(url);
    return Promise.reject(new Error(`Unexpected request: ${url}`));
  });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  window.history.replaceState(null, '', '/');
  if (unexpectedRequests.length > 0) {
    throw new Error(`Requests that were not mocked: ${unexpectedRequests.join(', ')}`);
  }
});
