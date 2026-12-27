import type { Dispatch, SetStateAction } from 'react';

interface ISearchCityProps {
  city: string;
  onSetCity: Dispatch<SetStateAction<string>>;
}

export default function SearchCity({ city, onSetCity }: ISearchCityProps) {
  return (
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
        onChange={(event) => onSetCity(event.target.value)}
      />
    </div>
  );
}
