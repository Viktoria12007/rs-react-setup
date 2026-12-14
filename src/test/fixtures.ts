import { vi } from 'vitest';
import type {
  Location,
  ReportWeather,
  ResponseLocation,
  ResponseWeather,
  SavedLocation,
} from '../types/types.ts';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/';
const FORECAST_URL = 'https://api.open-meteo.com/';

export const FETCHED_AT = Date.UTC(2026, 11, 15, 9, 30);

export const PARIS: Location = {
  id: 2988507,
  name: 'Paris',
  latitude: 48.85341,
  longitude: 2.3488,
  elevation: 42,
  feature_code: 'PPLC',
  country_code: 'FR',
  admin1_id: 3012874,
  admin2_id: 3012874,
  admin3_id: 2988506,
  admin4_id: 6455259,
  timezone: 'Europe/Paris',
  population: 2138551,
  postcodes: ['75001'],
  country_id: 3017382,
  country: 'France',
  admin1: 'Île-de-France',
  admin2: 'Île-de-France',
  admin3: 'Paris',
  admin4: 'Paris',
};

export const GEOCODING_BODY: ResponseLocation = {
  generationtime_ms: 0.5,
  results: [PARIS],
};

export function forecastBody(
  current: Partial<ResponseWeather['current']> = {},
  imperial = false,
): Omit<ResponseWeather, 'fetchedAt'> {
  return {
    latitude: 48.86,
    longitude: 2.35,
    generationtime_ms: 0.1,
    utc_offset_seconds: 3600,
    timezone: 'Europe/Paris',
    timezone_abbreviation: 'GMT+1',
    elevation: 43,
    current_units: {
      time: 'iso8601',
      interval: 'seconds',
      temperature_2m: imperial ? '°F' : '°C',
      relative_humidity_2m: '%',
      weather_code: 'wmo code',
      wind_speed_10m: imperial ? 'mp/h' : 'km/h',
      apparent_temperature: imperial ? '°F' : '°C',
      precipitation: imperial ? 'inch' : 'mm',
    },
    current: {
      time: '2026-12-15T10:30',
      interval: 900,
      temperature_2m: 18.4,
      relative_humidity_2m: 65,
      weather_code: 2,
      wind_speed_10m: 12.3,
      precipitation: 0.2,
      apparent_temperature: 17.2,
      ...current,
    },
  };
}

export function makeWeather(current: Partial<ResponseWeather['current']> = {}): ResponseWeather {
  return { ...forecastBody(current), fetchedAt: FETCHED_AT };
}

export function makeReport(overrides: Partial<ReportWeather> = {}): ReportWeather {
  return { location: PARIS, weather: makeWeather(), units: 'metric', ...overrides };
}

export function makeSavedLocation(overrides: Partial<SavedLocation> = {}): SavedLocation {
  return {
    id: '2988507,metric',
    name: 'Paris, Île-de-France, France',
    status: 'success',
    ...makeReport(),
    ...overrides,
  };
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export type FetchReply = Response | Error | ((signal: AbortSignal) => Promise<Response>);

export function pendingReply(signal: AbortSignal): Promise<Response> {
  return new Promise((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(signal.reason));
  });
}

export function mockFetch(replies: { geocoding?: FetchReply; forecast?: FetchReply } = {}) {
  const fetchMock = vi.fn<typeof fetch>((input, init) => {
    const url = String(input);
    let reply: FetchReply;
    if (url.startsWith(GEOCODING_URL)) {
      reply = replies.geocoding ?? jsonResponse(GEOCODING_BODY);
    } else if (url.startsWith(FORECAST_URL)) {
      reply = replies.forecast ?? jsonResponse(forecastBody());
    } else {
      return Promise.reject(new Error(`Unexpected network call: ${url}`));
    }

    if (reply instanceof Error) {
      return Promise.reject(reply);
    }
    if (typeof reply === 'function') return reply(init?.signal ?? new AbortController().signal);
    return Promise.resolve(reply.clone());
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

export function requestParams(fetchMock: ReturnType<typeof mockFetch>, call = 0) {
  return new URL(String(fetchMock.mock.calls[call][0])).searchParams;
}

export function requestSignal(fetchMock: ReturnType<typeof mockFetch>, call = 0) {
  const signal = fetchMock.mock.calls[call][1]?.signal;
  if (!signal) throw new Error(`fetch call ${call} has no signal`);
  return signal;
}

let open = () => {};

export function gate() {
  const opened = new Promise<void>((resolve) => {
    open = resolve;
  });
  return { opened, open };
}
