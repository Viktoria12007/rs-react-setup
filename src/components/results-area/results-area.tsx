import WeatherCard from '../weather-card/weather-card.tsx';
import { getSavedLocationId } from '../../shared/functions.ts';
import type { ReportWeather, RequestState, SavedLocation } from '../../types/types.ts';

interface IResultsAreaProps {
  request: RequestState;
  locations: SavedLocation[];
  onAdd: (report: ReportWeather) => void;
}

export default function ResultsArea({ request, locations, onAdd }: IResultsAreaProps) {
  return (
    <div className="flex min-h-48 flex-col gap-3 rounded-xl border border-slate-700 bg-slate-800 p-6">
      <h2 className="text-xl font-semibold">Results</h2>
      {request.status === 'idle' && (
        <p className="text-slate-300">Search for a city to see its current weather.</p>
      )}
      {request.status === 'loading' && (
        <div className="flex items-center gap-3 text-slate-300">
          <span
            aria-hidden="true"
            className="size-5 animate-spin rounded-full border-2 border-slate-500 border-t-white"
          />
          Loading weather for {request.city}…
        </div>
      )}
      {request.status === 'error' && (
        <p role="alert" className="text-red-300">
          {request.message}
        </p>
      )}
      {request.status === 'success' && (
        <WeatherCard
          report={request.report}
          onSave={onAdd}
          isSaved={locations.some(({ id }) => id === getSavedLocationId(request.report))}
        />
      )}
    </div>
  );
}
