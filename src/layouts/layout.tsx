import SearchBar from '../components/search-bar/search-bar.tsx';
import { useState } from 'react';
import type { SearchParameters } from '../types/types.ts';
import SavedLocations from '../components/saved-locations/saved-locations.tsx';
import useSavedLocations from '../hooks/useSavedLocations.ts';
import useWeatherSearch from '../hooks/useWeatherSearch.ts';
import CrashTestButton from '../components/crash-test-button/crash-test-button.tsx';
import ResultsArea from '../components/results-area/results-area.tsx';

export default function Layout() {
  const [query, setQuery] = useState<SearchParameters | null>(null);
  const [request, setRequest] = useWeatherSearch(query);
  const { locations, add, remove, refetch, fetchSucceeded, fetchFailed } = useSavedLocations();
  function handleSearch(search: SearchParameters) {
    setRequest({ status: 'loading', city: search.city });
    setQuery(search);
  }
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <main className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-10">
        <h1 className="text-3xl font-bold">Weather dashboard</h1>
        <SearchBar onSearch={handleSearch} />
        <ResultsArea request={request} locations={locations} onAdd={add} />
        <SavedLocations
          locations={locations}
          onRefetch={refetch}
          onRemove={remove}
          onFetchSucceeded={fetchSucceeded}
          onFetchFailed={fetchFailed}
        />
        <CrashTestButton />
      </main>
    </div>
  );
}
