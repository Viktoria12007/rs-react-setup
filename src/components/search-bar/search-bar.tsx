import { useState, type ChangeEvent, type SubmitEvent } from 'react';
import type { Units, SearchParameters } from '../../types/types.ts';
import SelectUnits from '../select-units/select-units.tsx';
import SearchCity from '../search-city/search-city.tsx';

interface ISearchBarProps {
  onSearch: (search: SearchParameters) => void;
}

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
      <SearchCity city={city} onSetCity={setCity} />
      <SelectUnits units={units} onUnitsChange={handleUnitsChange} />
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
