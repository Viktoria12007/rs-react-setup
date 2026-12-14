import type { SavedLocation } from '../../types/types.ts';
import type { ISavedLocationsProps } from '../saved-locations/saved-locations.tsx';
import { describeWeather } from '../../shared/functions.ts';
import useLocationWeather from '../../hooks/useLocationWeather.ts';

type SavedLocationItemProps = Omit<ISavedLocationsProps, 'locations'> & {
  location: SavedLocation;
};

// oxlint-disable-next-line max-lines-per-function
export default function SavedLocationItem({
  location,
  onRefetch,
  onRemove,
  onFetchSucceeded,
  onFetchFailed,
}: SavedLocationItemProps) {
  useLocationWeather(location, { onSuccess: onFetchSucceeded, onError: onFetchFailed });
  const { id, name, units, weather, status, error } = location;
  const isLoading = status === 'loading';
  const refetchText = isLoading ? 'Loading…' : 'Refetch';
  const label = `${name} (${units})`;
  return (
    <li className="flex flex-col gap-3 rounded-xl border border-slate-700 bg-slate-800 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h3 className="font-semibold break-words">{name}</h3>
        {weather && (
          <>
            <p>
              {`${weather.current.temperature_2m} ${weather.current_units.temperature_2m}`} ·{' '}
              {describeWeather(weather.current.weather_code)}
            </p>
            <p className="text-sm text-slate-300">
              Updated at{' '}
              {new Date(weather.current.time).toLocaleTimeString('en-GB', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>
          </>
        )}
        {status === 'error' && (
          <p role="alert" className="text-sm text-red-300">
            {error}
          </p>
        )}
      </div>
      <div className="flex shrink-0 gap-2">
        <button
          className="hover:cursor-pointer h-10 rounded-lg border border-slate-500 px-4 font-medium hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label={`${refetchText} ${label}`}
          disabled={isLoading}
          onClick={() => onRefetch(id)}
        >
          <span className="inline-flex items-center gap-3 text-slate-300">
            {isLoading && (
              <span
                aria-hidden="true"
                className="size-5 animate-spin rounded-full border-2 border-slate-500 border-t-white"
              />
            )}
            {refetchText}
          </span>
        </button>
        <button
          className="hover:cursor-pointer h-10 rounded-lg border border-slate-500 px-4 font-medium hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          aria-label={`Remove ${label}`}
          onClick={() => onRemove(id)}
        >
          Remove
        </button>
      </div>
    </li>
  );
}
