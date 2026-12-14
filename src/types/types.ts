export interface SearchParameters {
  city: string;
  units: Units;
}

export type RequestState =
  | { status: 'idle' }
  | { status: 'loading'; city: string }
  | { status: 'success'; report: ReportWeather }
  | { status: 'error'; message: string };

export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error' | 'empty';

export interface ResponseLocation {
  generationtime_ms: number;
  results?: Location[];
}

export interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation: number;
  feature_code: string;
  country_code: string;
  admin1_id: number;
  admin2_id: number;
  admin3_id: number;
  admin4_id: number;
  timezone: string;
  population: number;
  postcodes: Array<string>;
  country_id: number;
  country: string;
  admin1: string;
  admin2: string;
  admin3: string;
  admin4: string;
}

export interface ResponseWeather {
  latitude: number;
  longitude: number;
  generationtime_ms: number;
  utc_offset_seconds: number;
  timezone: string;
  timezone_abbreviation: string;
  elevation: number;
  current_units: {
    time: string;
    interval: string;
    temperature_2m: string;
    relative_humidity_2m: string;
    weather_code: string;
    wind_speed_10m: string;
    apparent_temperature: string;
    precipitation: string;
  };
  current: {
    time: string;
    interval: number;
    temperature_2m: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    precipitation: number;
    apparent_temperature: number;
  };
  fetchedAt: number;
}

export interface ReportWeather {
  location: Location;
  weather: ResponseWeather;
  units: Units;
}

export interface SavedLocation extends ReportWeather {
  id: string;
  name: string;
  status: Status;
  error?: string;
}

export type SavedLocationsAction =
  | { type: 'added'; location: SavedLocation }
  | { type: 'removed'; id: string }
  | { type: 'fetchStarted'; id: string }
  | { type: 'fetchSucceeded'; id: string; weather: NonNullable<SavedLocation['weather']> }
  | { type: 'fetchFailed'; id: string; error: string };
