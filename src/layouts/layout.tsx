import SearchBar from '../components/search-bar/search-bar.tsx';
import WeatherCard from '../components/weather-card/weather-card.tsx';
import { useRef, useState } from 'react';
import type { RequestState, SearchParameters } from '../types/types.ts';
import { fetchWeather } from '../api/api.ts';
import SavedLocations from '../components/saved-locations/saved-locations.tsx';
import { getErrorMessage, getSavedLocationId } from '../shared/functions.ts';
import useSavedLocations from '../hooks/useSavedLocations.ts';

// oxlint-disable-next-line max-lines-per-function
export default function Layout() {
  const [request, setRequest] = useState<RequestState>({ status: 'idle' });
  const activeRequest = useRef<AbortController | null>(null);

  const { locations, add, remove, refetch } = useSavedLocations();

  async function handleSearch(search: SearchParameters) {
    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;

    setRequest({ status: 'loading', city: search.city });
    try {
      const report = await fetchWeather(search, controller.signal);
      if (controller.signal.aborted) return;
      setRequest({ status: 'success', report });
    } catch (error) {
      if (controller.signal.aborted) return;
      setRequest({
        status: 'error',
        message: getErrorMessage(error),
      });
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <main className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-10">
        <h1 className="text-3xl font-bold">Weather dashboard</h1>

        <SearchBar onSearch={handleSearch} />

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
              onSave={add}
              isSaved={locations.some(({ id }) => id === getSavedLocationId(request.report))}
            />
          )}
        </div>

        <SavedLocations locations={locations} onRefetch={refetch} onRemove={remove} />
      </main>
    </div>
  );
}
