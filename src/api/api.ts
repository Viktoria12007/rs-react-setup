import { isObject } from '../shared/functions.ts';
import type {
  Location,
  ReportWeather,
  ResponseLocation,
  ResponseWeather,
  SearchParameters,
  Units,
} from '../types/types.ts';
import { ConstantUnits } from '../shared/constants.ts';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

async function fetchJson<T>(
  url: string,
  params: Record<string, string>,
  signal: AbortSignal,
): Promise<T> {
  try {
    const response = await fetch(`${url}?${new URLSearchParams(params)}`, { signal });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data: unknown = await response.json();

    if (!isObject(data)) {
      throw new Error('The server returned an unexpected response');
    }

    return data as T;
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error;
    }

    throw new Error(
      'The weather service is not responding properly. Please check your connection or try again later.',
      { cause: error },
    );
  }
}

async function findLocation(city: string, signal: AbortSignal) {
  const data = await fetchJson<ResponseLocation>(
    GEOCODING_URL,
    { name: city, count: '1', language: 'en', format: 'json' },
    signal,
  );

  const location = Array.isArray(data.results) ? data.results[0] : undefined;

  if (!isObject(location)) {
    throw new Error(`No city found for "${city}". Check the spelling and try again.`);
  }

  return location as Location;
}

export async function findWeather(location: Location, units: Units, signal: AbortSignal) {
  const data = await fetchJson<ResponseWeather>(
    FORECAST_URL,
    {
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      current:
        'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,precipitation',
      temperature_unit: ConstantUnits[units].temperature_unit,
      wind_speed_unit: ConstantUnits[units].wind_speed_unit,
      precipitation_unit: ConstantUnits[units].precipitation_unit,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    signal,
  );

  return data;
}

export async function fetchWeather(
  { city, units }: SearchParameters,
  signal: AbortSignal,
): Promise<ReportWeather> {
  const location = await findLocation(city, signal);
  const weather = await findWeather(location, units, signal);
  return { location, weather: { ...weather, fetchedAt: Date.now() }, units };
}
