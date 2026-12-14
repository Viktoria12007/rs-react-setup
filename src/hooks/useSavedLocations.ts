import type {
  ReportWeather,
  ResponseWeather,
  SavedLocation,
  SavedLocationsAction,
} from '../types/types.ts';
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

export function savedLocationsReducer(state: SavedLocation[], action: SavedLocationsAction) {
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

  function add(report: ReportWeather) {
    dispatch({ type: 'added', location: createSavedLocation(report) });
  }

  function remove(id: string) {
    dispatch({ type: 'removed', id });
  }

  function refetch(id: string) {
    dispatch({ type: 'fetchStarted', id });
  }

  function fetchSucceeded(id: string, weather: ResponseWeather) {
    dispatch({ type: 'fetchSucceeded', id, weather });
  }

  function fetchFailed(id: string, error: string) {
    dispatch({ type: 'fetchFailed', id, error: getErrorMessage(error) });
  }

  return { locations, add, remove, refetch, fetchSucceeded, fetchFailed };
}
