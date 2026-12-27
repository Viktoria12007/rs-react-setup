import { act, renderHook, waitFor } from '@testing-library/react';
import { expect, test } from 'vitest';
import { jsonResponse, mockFetch, pendingReply, requestSignal } from '../test/fixtures.ts';
import type { SearchParameters } from '../types/types.ts';
import useWeatherSearch from './useWeatherSearch.ts';

const paris: SearchParameters = { city: 'Paris', units: 'metric' };

function renderSearch(searchValue: SearchParameters | null) {
  return renderHook(({ search }) => useWeatherSearch(search), {
    initialProps: { search: searchValue },
  });
}

test('is idle without a search and makes no request', () => {
  const fetchMock = mockFetch();
  const { result } = renderSearch(null);
  expect(result.current[0]).toEqual({ status: 'idle' });
  expect(fetchMock).not.toHaveBeenCalled();
});

test('returns the report', async () => {
  mockFetch();
  const { result } = renderSearch(paris);

  await waitFor(() => expect(result.current[0].status).toBe('success'));
  expect(result.current[0]).toMatchObject({
    status: 'success',
    report: {
      location: { name: 'Paris' },
      units: 'metric',
      weather: { fetchedAt: expect.any(Number) },
    },
  });
});

test('the state can be set from outside, for example to loading', () => {
  const { result } = renderSearch(null);
  act(() => result.current[1]({ status: 'loading', city: 'Paris' }));
  expect(result.current[0]).toEqual({ status: 'loading', city: 'Paris' });
});

test('returns the error message when the search fails', async () => {
  mockFetch({ geocoding: jsonResponse({ generationtime_ms: 0.1 }) });
  const { result } = renderSearch({ ...paris, city: 'Atlantis' });

  await waitFor(() => expect(result.current[0].status).toBe('error'));
  expect(result.current[0]).toEqual({
    status: 'error',
    message: 'No city found for "Atlantis". Check the spelling and try again.',
  });
});

test('a new search cancels the previous request', async () => {
  let call = 0;
  const fetchMock = mockFetch({
    geocoding: (signal) =>
      call++ === 0 ? pendingReply(signal) : Promise.resolve(jsonResponse({ results: [] })),
  });
  const { result, rerender } = renderSearch(paris);
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

  rerender({ search: { city: 'London', units: 'metric' } });

  expect(requestSignal(fetchMock, 0).aborted).toBe(true);
  await waitFor(() => expect(result.current[0].status).toBe('error'));
  expect(result.current[0]).toMatchObject({ message: expect.stringContaining('London') });
});

test('a new search object for the same city is requested again', async () => {
  const fetchMock = mockFetch();
  const { result, rerender } = renderSearch(paris);
  await waitFor(() => expect(result.current[0].status).toBe('success'));

  rerender({ search: { ...paris } });
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(4));
});

test('cancels the request on unmount', async () => {
  const fetchMock = mockFetch({ geocoding: pendingReply });
  const { unmount } = renderSearch(paris);
  await waitFor(() => expect(fetchMock).toHaveBeenCalled());

  unmount();
  expect(requestSignal(fetchMock).aborted).toBe(true);
});
