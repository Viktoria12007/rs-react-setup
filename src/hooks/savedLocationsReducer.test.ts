import { expect, test } from 'vitest';
import { makeSavedLocation, makeWeather } from '../test/fixtures.ts';
import { savedLocationsReducer } from './useSavedLocations.ts';

const paris = makeSavedLocation();
const london = makeSavedLocation({ id: '2643743,metric', name: 'London, England, United Kingdom' });

test('added appends a new location', () => {
  expect(savedLocationsReducer([paris], { type: 'added', location: london })).toEqual([
    paris,
    london,
  ]);
});

test('added ignores a location that is already saved', () => {
  const state = [paris];
  const next = savedLocationsReducer(state, {
    type: 'added',
    location: makeSavedLocation({ name: 'Paris again' }),
  });
  expect(next).toBe(state);
});

test('removed deletes only the location with that id', () => {
  expect(savedLocationsReducer([paris, london], { type: 'removed', id: paris.id })).toEqual([
    london,
  ]);
});

test('removed keeps the list as is for an unknown id', () => {
  expect(savedLocationsReducer([paris], { type: 'removed', id: 'unknown' })).toEqual([paris]);
});

test('fetchStarted marks the location as loading and clears its error', () => {
  const failed = makeSavedLocation({ status: 'error', error: 'Network down' });
  const [next] = savedLocationsReducer([failed], { type: 'fetchStarted', id: failed.id });
  expect(next.status).toBe('loading');
  expect(next.error).toBeUndefined();
  expect(next.weather).toEqual(failed.weather);
});

test('fetchSucceeded stores the new weather', () => {
  const weather = makeWeather({ temperature_2m: 4 });
  const loading = makeSavedLocation({ status: 'loading' });
  const [next] = savedLocationsReducer([loading], {
    type: 'fetchSucceeded',
    id: loading.id,
    weather,
  });
  expect(next).toEqual({ ...loading, status: 'success', weather });
});

test('fetchFailed stores the error and keeps the last known weather', () => {
  const loading = makeSavedLocation({ status: 'loading' });
  const [next] = savedLocationsReducer([loading], {
    type: 'fetchFailed',
    id: loading.id,
    error: 'Network down',
  });
  expect(next.status).toBe('error');
  expect(next.error).toBe('Network down');
  expect(next.weather).toEqual(loading.weather);
});

test('updates leave the other locations untouched', () => {
  const next = savedLocationsReducer([paris, london], { type: 'fetchStarted', id: london.id });
  expect(next[0]).toBe(paris);
  expect(next[1].status).toBe('loading');
});
