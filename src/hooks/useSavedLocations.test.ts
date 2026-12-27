import { act, renderHook } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { makeReport, makeSavedLocation, makeWeather, PARIS } from '../test/fixtures.ts';
import useSavedLocations, { createSavedLocation } from './useSavedLocations.ts';

const STORAGE_KEY = 'weather-dashboard-locations';

function storedLocations() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
}

describe('createSavedLocation', () => {
  test('builds a saved location from a report', () => {
    expect(createSavedLocation(makeReport())).toEqual(makeSavedLocation());
  });

  test('the id includes the units', () => {
    expect(createSavedLocation(makeReport({ units: 'imperial' })).id).toBe('2988507,imperial');
  });

  test('leaves out the parts of the name that are missing', () => {
    const report = makeReport({ location: { ...PARIS, admin1: '', country: '' } });
    expect(createSavedLocation(report).name).toBe('Paris');
  });
});

test('starts empty', () => {
  const { result } = renderHook(() => useSavedLocations());
  expect(result.current.locations).toEqual([]);
});

test('restores the saved list', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([makeSavedLocation()]));
  const { result } = renderHook(() => useSavedLocations());
  expect(result.current.locations).toEqual([makeSavedLocation()]);
});

test('add saves a report once and stores the list', () => {
  const { result } = renderHook(() => useSavedLocations());
  act(() => result.current.add(makeReport()));
  act(() => result.current.add(makeReport()));

  expect(result.current.locations).toEqual([makeSavedLocation()]);
  expect(storedLocations()).toEqual([makeSavedLocation()]);
});

test('the same city in other units is a separate location', () => {
  const { result } = renderHook(() => useSavedLocations());
  act(() => result.current.add(makeReport()));
  act(() => result.current.add(makeReport({ units: 'imperial' })));
  expect(result.current.locations.map(({ id }) => id)).toEqual([
    '2988507,metric',
    '2988507,imperial',
  ]);
});

test('remove deletes the location', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([makeSavedLocation()]));
  const { result } = renderHook(() => useSavedLocations());
  act(() => result.current.remove(makeSavedLocation().id));
  expect(result.current.locations).toEqual([]);
  expect(storedLocations()).toEqual([]);
});

test('refetch and fetchSucceeded update the weather', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([makeSavedLocation()]));
  const { result } = renderHook(() => useSavedLocations());
  const { id } = makeSavedLocation();

  act(() => result.current.refetch(id));
  expect(result.current.locations[0].status).toBe('loading');

  const weather = makeWeather({ temperature_2m: 3 });
  act(() => result.current.fetchSucceeded(id, weather));
  expect(result.current.locations[0]).toMatchObject({ status: 'success', weather });
});

test('fetchFailed keeps the error message as it is', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([makeSavedLocation({ status: 'loading' })]));
  const { result } = renderHook(() => useSavedLocations());

  act(() => result.current.fetchFailed(makeSavedLocation().id, 'Network down'));
  expect(result.current.locations[0]).toMatchObject({
    status: 'error',
    error: 'Network down',
    weather: makeSavedLocation().weather,
  });
});
