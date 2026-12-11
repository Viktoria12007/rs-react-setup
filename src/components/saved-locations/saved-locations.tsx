import type { SavedLocation } from '../../types/types.ts';
import SavedLocationItem from '../saved-location-item/saved-location-item.tsx';

export interface ISavedLocationsProps {
  locations: SavedLocation[];
  onRefetch: (location: SavedLocation) => void;
  onRemove: (id: string) => void;
}

export default function SavedLocations({ locations, onRefetch, onRemove }: ISavedLocationsProps) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-semibold">Saved locations</h2>

      {locations.length === 0 ? (
        <p className="text-slate-300">No saved locations yet.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {locations.map((location) => (
            <SavedLocationItem
              key={location.id}
              location={location}
              onRefetch={onRefetch}
              onRemove={onRemove}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
