import type { SubmitEvent } from 'react';

interface ISearchFormProps {
  onSearch: (value: string) => void;
  initialValue: string;
}

export default function SearchForm({ onSearch, initialValue }: ISearchFormProps) {
  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = new FormData(e.currentTarget).get('search');
    onSearch(typeof value === 'string' ? value.trim() : '');
  }

  return (
    <search>
      <form onSubmit={(e) => handleSubmit(e)} className="flex gap-2">
        <label htmlFor="search" className="sr-only">
          Search characters by name
        </label>
        <input
          id="search"
          name="search"
          type="search"
          defaultValue={initialValue}
          placeholder="Search by name, e.g. rick"
          className="min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-slate-100 placeholder:text-slate-500 focus:border-lime-400 focus:ring-2 focus:ring-lime-400/30 focus:outline-none"
        />
        <button
          type="submit"
          className="hover:cursor-pointer rounded-lg bg-lime-400 px-5 py-2 font-semibold text-slate-950 transition hover:bg-lime-300 focus-visible:ring-2 focus-visible:ring-lime-200 focus-visible:outline-none"
        >
          Search
        </button>
      </form>
    </search>
  );
}
