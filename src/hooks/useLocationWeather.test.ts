import { renderHook, waitFor } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import {
  forecastBody,
  jsonResponse,
  makeSavedLocation,
  mockFetch,
  pendingReply,
  requestParams,
  requestSignal,
} from '../test/fixtures.ts';
import type { ResponseWeather, SavedLocation } from '../types/types.ts';
import useLocationWeather from './useLocationWeather.ts';

function renderLocationWeather(locationValue: SavedLocation) {
  const handlers = {
    onSuccess: vi.fn<(id: string, weather: ResponseWeather) => void>(),
    onError: vi.fn<(id: string, error: string) => void>(),
  };
  const view = renderHook(({ location }) => useLocationWeather(location, handlers), {
    initialProps: { location: locationValue },
  });
  return { ...view, ...handlers };
}

test('does nothing while the location is not loading', () => {
  const fetchMock = mockFetch();
  renderLocationWeather(makeSavedLocation({ status: 'success' }));
  expect(fetchMock).not.toHaveBeenCalled();
});

test('fetches the weather in the units of the location and reports it', async () => {
  const fetchMock = mockFetch({
    forecast: jsonResponse(forecastBody({ temperature_2m: 64 }, true)),
  });
  const { onSuccess, onError } = renderLocationWeather(
    makeSavedLocation({ id: '2988507,imperial', status: 'loading', units: 'imperial' }),
  );

  await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
  expect(onSuccess).toHaveBeenCalledWith('2988507,imperial', {
    ...forecastBody({ temperature_2m: 64 }, true),
    fetchedAt: expect.any(Number),
  });
  expect(onError).not.toHaveBeenCalled();
  expect(requestParams(fetchMock).get('latitude')).toBe('48.85341');
  expect(requestParams(fetchMock).get('temperature_unit')).toBe('fahrenheit');
});

test('reports a failed request with its message', async () => {
  mockFetch({ forecast: jsonResponse({}, 503) });
  const { onSuccess, onError } = renderLocationWeather(makeSavedLocation({ status: 'loading' }));

  await waitFor(() => expect(onError).toHaveBeenCalledTimes(1));
  expect(onError).toHaveBeenCalledWith(
    makeSavedLocation().id,
    'The weather service is not responding properly. Please check your connection or try again later.',
  );
  expect(onSuccess).not.toHaveBeenCalled();
});

test('cancels the request on unmount and reports nothing', async () => {
  const fetchMock = mockFetch({ forecast: pendingReply });
  const { unmount, onSuccess, onError } = renderLocationWeather(
    makeSavedLocation({ status: 'loading' }),
  );
  await waitFor(() => expect(fetchMock).toHaveBeenCalled());

  unmount();
  expect(requestSignal(fetchMock).aborted).toBe(true);
  await new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
  expect(onSuccess).not.toHaveBeenCalled();
  expect(onError).not.toHaveBeenCalled();
});

test('cancels the request when the location stops loading', async () => {
  const fetchMock = mockFetch({ forecast: pendingReply });
  const { rerender } = renderLocationWeather(makeSavedLocation({ status: 'loading' }));
  await waitFor(() => expect(fetchMock).toHaveBeenCalled());

  rerender({ location: makeSavedLocation({ status: 'success' }) });
  expect(requestSignal(fetchMock).aborted).toBe(true);
});

test('new handlers on every render do not restart the request', async () => {
  const fetchMock = mockFetch({ forecast: pendingReply });
  const location = makeSavedLocation({ status: 'loading' });
  const { rerender } = renderHook(() =>
    useLocationWeather(location, { onSuccess: () => {}, onError: () => {} }),
  );
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

  rerender();
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(requestSignal(fetchMock).aborted).toBe(false);
});
