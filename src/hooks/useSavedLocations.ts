import { useRef } from 'react';
import type { ReportWeather, SavedLocation, SavedLocationsAction } from '../types/types.ts';
import { findWeather } from '../api/api.ts';
import { getErrorMessage, getSavedLocationId } from '../shared/functions.ts';
import useLocalStorage from './useLocalStorage.ts';

export function createSavedLocation(report: ReportWeather): SavedLocation {
  const { location } = report;

  return {
    id: getSavedLocationId(report),
    name: [location.name, location.admin1, location.country].filter(Boolean).join(', '),
    status: 'success',
    ...report,
  };
}

function updateLocation(
  locations: SavedLocation[],
  id: string,
  changes: Partial<SavedLocation>,
): SavedLocation[] {
  return locations.map((location) => (location.id === id ? { ...location, ...changes } : location));
}

function savedLocationsReducer(state: SavedLocation[], action: SavedLocationsAction) {
  switch (action.type) {
    case 'added':
      return state.some(({ id }) => id === action.location.id)
        ? state
        : [...state, action.location];
    case 'removed':
      return state.filter(({ id }) => id !== action.id);
    case 'fetchStarted':
      return updateLocation(state, action.id, { status: 'loading', error: undefined });
    case 'fetchSucceeded':
      return updateLocation(state, action.id, { status: 'success', weather: action.weather });
    case 'fetchFailed':
      return updateLocation(state, action.id, { status: 'error', error: action.error });
  }
}

export default function useSavedLocations() {
  const [locations, setLocations] = useLocalStorage<SavedLocation[]>(
    'weather-dashboard-locations',
    [],
  );

  function dispatch(action: SavedLocationsAction) {
    setLocations((previous) => savedLocationsReducer(previous, action));
  }

  const requests = useRef(new Map<string, AbortController>());

  function add(report: ReportWeather) {
    dispatch({ type: 'added', location: createSavedLocation(report) });
  }

  function remove(id: string) {
    requests.current.get(id)?.abort();
    requests.current.delete(id);
    dispatch({ type: 'removed', id });
  }

  async function refetch(savedLocation: SavedLocation) {
    const { id } = savedLocation;
    requests.current.get(id)?.abort();

    const controller = new AbortController();
    requests.current.set(id, controller);

    dispatch({ type: 'fetchStarted', id });
    try {
      const weather = await findWeather(
        savedLocation.location,
        savedLocation.units,
        controller.signal,
      );
      if (controller.signal.aborted) return;
      dispatch({
        type: 'fetchSucceeded',
        id,
        weather,
      });
    } catch (error) {
      if (controller.signal.aborted) return;
      dispatch({ type: 'fetchFailed', id, error: getErrorMessage(error) });
    }
  }

  return { locations, add, remove, refetch };
}
