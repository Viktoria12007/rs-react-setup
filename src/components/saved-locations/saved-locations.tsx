import type { ResponseWeather, SavedLocation } from '../../types/types.ts';
import SavedLocationItem from '../saved-location-item/saved-location-item.tsx';

export interface ISavedLocationsProps {
  locations: SavedLocation[];
  onRefetch: (id: string) => void;
  onRemove: (id: string) => void;
  onFetchSucceeded: (id: string, weather: ResponseWeather) => void;
  onFetchFailed: (id: string, error: string) => void;
}

export default function SavedLocations({ locations, ...handlers }: ISavedLocationsProps) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold">Saved locations</h2>

      {locations.length === 0 ? (
        <p className="text-slate-300">No saved locations yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {locations.map((location) => (
            <SavedLocationItem key={location.id} location={location} {...handlers} />
          ))}
        </ul>
      )}
    </div>
  );
}
