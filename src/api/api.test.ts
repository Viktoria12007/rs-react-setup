import { describe, expect, test } from 'vitest';
import {
  forecastBody,
  jsonResponse,
  mockFetch,
  PARIS,
  pendingReply,
  requestParams,
} from '../test/fixtures.ts';
import type { Units } from '../types/types.ts';
import { fetchWeather, findWeather } from './api.ts';

const SERVICE_ERROR =
  'The weather service is not responding properly. Please check your connection or try again later.';

function search(city = 'Paris', units: Units = 'metric') {
  return fetchWeather({ city, units }, new AbortController().signal);
}

test('finds the city and returns its weather', async () => {
  const fetchMock = mockFetch();
  const report = await search();

  expect(report.location).toEqual(PARIS);
  expect(report.units).toBe('metric');
  expect(report.weather).toEqual({ ...forecastBody(), fetchedAt: expect.any(Number) });

  const geocoding = requestParams(fetchMock, 0);
  expect(geocoding.get('name')).toBe('Paris');
  expect(geocoding.get('count')).toBe('1');

  const forecast = requestParams(fetchMock, 1);
  expect(forecast.get('latitude')).toBe('48.85341');
  expect(forecast.get('longitude')).toBe('2.3488');
  expect(forecast.get('current')).toContain('precipitation');
  expect(forecast.get('temperature_unit')).toBe('celsius');
  expect(forecast.get('wind_speed_unit')).toBe('kmh');
  expect(forecast.get('precipitation_unit')).toBe('mm');
  expect(forecast.get('timezone')).toBe(Intl.DateTimeFormat().resolvedOptions().timeZone);
});

test('asks for °F, mph and inches in imperial units', async () => {
  const fetchMock = mockFetch();
  await search('Paris', 'imperial');

  const forecast = requestParams(fetchMock, 1);
  expect(forecast.get('temperature_unit')).toBe('fahrenheit');
  expect(forecast.get('wind_speed_unit')).toBe('mph');
  expect(forecast.get('precipitation_unit')).toBe('inch');
});

test('passes the abort signal to fetch', async () => {
  const fetchMock = mockFetch();
  const controller = new AbortController();
  await fetchWeather({ city: 'Paris', units: 'metric' }, controller.signal);
  expect(fetchMock.mock.calls[0][1]?.signal).toBe(controller.signal);
});

test('reports a city that is not found', async () => {
  mockFetch({ geocoding: jsonResponse({ generationtime_ms: 0.1 }) });
  await expect(search('Atlantis')).rejects.toThrow(
    'No city found for "Atlantis". Check the spelling and try again.',
  );
});

test('reports an empty list of results as not found', async () => {
  mockFetch({ geocoding: jsonResponse({ results: [] }) });
  await expect(search('Atlantis')).rejects.toThrow('No city found for "Atlantis"');
});

test('reports a network failure', async () => {
  mockFetch({ geocoding: new TypeError('Failed to fetch') });
  await expect(search()).rejects.toThrow(SERVICE_ERROR);
});

test('reports a response that is not ok', async () => {
  mockFetch({ forecast: jsonResponse({ error: true }, 500) });
  await expect(search()).rejects.toThrow(SERVICE_ERROR);
});

test('reports a body that is not JSON', async () => {
  mockFetch({ geocoding: new Response('<html>', { status: 200 }) });
  await expect(search()).rejects.toThrow(SERVICE_ERROR);
});

test('reports JSON that is not an object', async () => {
  mockFetch({ geocoding: jsonResponse(null) });
  await expect(search()).rejects.toThrow(SERVICE_ERROR);
});

test('keeps the original error as the cause', async () => {
  const networkError = new TypeError('Failed to fetch');
  mockFetch({ geocoding: networkError });
  await expect(search()).rejects.toMatchObject({ cause: networkError });
});

test('passes an abort through unchanged', async () => {
  mockFetch({ geocoding: pendingReply });
  const controller = new AbortController();
  const request = fetchWeather({ city: 'Paris', units: 'metric' }, controller.signal);
  controller.abort();
  await expect(request).rejects.toMatchObject({ name: 'AbortError' });
});

describe('findWeather', () => {
  test('requests the weather for the coordinates of the location', async () => {
    const fetchMock = mockFetch();
    const weather = await findWeather(
      { ...PARIS, latitude: 1, longitude: 2 },
      'metric',
      new AbortController().signal,
    );
    expect(weather).toEqual(forecastBody());
    expect(requestParams(fetchMock).get('latitude')).toBe('1');
    expect(requestParams(fetchMock).get('longitude')).toBe('2');
  });
});
