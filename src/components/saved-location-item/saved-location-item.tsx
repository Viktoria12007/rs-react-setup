import type { SavedLocation } from '../../types/types.ts';
import type { ISavedLocationsProps } from '../saved-locations/saved-locations.tsx';
import { describeWeather } from '../../shared/functions.ts';
import useLocationWeather from '../../hooks/useLocationWeather.ts';
import SavedLocationActions from '../saved-location-actions/saved-location-actions.tsx';

type SavedLocationItemProps = Omit<ISavedLocationsProps, 'locations'> & {
  location: SavedLocation;
};

export default function SavedLocationItem({
  location,
  onRefetch,
  onRemove,
  onFetchSucceeded,
  onFetchFailed,
}: SavedLocationItemProps) {
  useLocationWeather(location, { onSuccess: onFetchSucceeded, onError: onFetchFailed });
  const { name, weather, status, error } = location;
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
              Updated at {new Date(weather.fetchedAt).toLocaleString()}
            </p>
          </>
        )}
        {status === 'error' && (
          <p role="alert" className="text-sm text-red-300">
            {error}
          </p>
        )}
      </div>
      <SavedLocationActions location={location} onRefetch={onRefetch} onRemove={onRemove} />
    </li>
  );
}
