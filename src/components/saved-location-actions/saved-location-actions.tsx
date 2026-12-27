import type { SavedLocation } from '../../types/types.ts';

interface ISavedLocationActions {
  location: SavedLocation;
  onRefetch: (id: string) => void;
  onRemove: (id: string) => void;
}

export default function SavedLocationActions({
  location,
  onRefetch,
  onRemove,
}: ISavedLocationActions) {
  const { id, name, status, units } = location;
  const isLoading = status === 'loading';
  const refetchText = isLoading ? 'Loading…' : 'Refetch';
  const label = `${name} (${units})`;
  return (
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
  );
}
