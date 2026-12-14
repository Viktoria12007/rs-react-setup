import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { Units, SearchParameters } from '../../types/types.ts';

interface ISearchBarProps {
  onSearch: (search: SearchParameters) => void;
}

// oxlint-disable-next-line max-lines-per-function
export default function SearchBar({ onSearch }: ISearchBarProps) {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');
  const trimmedCity = city.trim();
  function handleUnitsChange(event: ChangeEvent<HTMLSelectElement>) {
    setUnits(event.target.value === 'imperial' ? 'imperial' : 'metric');
  }
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (trimmedCity === '') return;
    onSearch({ city: trimmedCity, units });
    setCity('');
  }
  return (
    <form className="flex flex-col gap-3 sm:flex-row sm:items-end" onSubmit={handleSubmit}>
      <div className="flex flex-1 flex-col gap-1">
        <label className="text-sm text-slate-300" htmlFor="city">
          City
        </label>
        <input
          id="city"
          type="text"
          autoComplete="off"
          placeholder="e.g. Paris"
          className="h-11 rounded-lg border border-slate-600 bg-slate-800 px-3 placeholder:text-slate-400"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-sm text-slate-300" htmlFor="units">
          Units
        </label>
        <select
          id="units"
          className="hover:cursor-pointer h-11 rounded-lg border border-slate-600 bg-slate-800 px-3"
          value={units}
          onChange={handleUnitsChange}
        >
          <option value="metric">Metric (°C)</option>
          <option value="imperial">Imperial (°F)</option>
        </select>
      </div>
      <button
        type="submit"
        className="h-11 rounded-lg bg-sky-700 px-5 font-medium hover:bg-sky-600 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        disabled={trimmedCity === ''}
      >
        Search
      </button>
    </form>
  );
}
