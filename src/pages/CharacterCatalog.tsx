import { useLoaderData, useSearchParams } from 'react-router';
import { parsePage } from '../shared/functions.ts';
import SearchForm from '../components/SearchForm.tsx';
import CharactersList from '../components/CharactersList.tsx';
import type { Character, ResponseCharacter, ResponseCharacterLoader } from '../types/types.ts';

export default function CharacterCatalog() {
  const { data, error } = useLoaderData<ResponseCharacterLoader<ResponseCharacter<Character>>>();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePage(searchParams.get('page'));
  const search = searchParams.get('search') ?? '';

  function handlePageChange(selectedPage: number) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('page', String(selectedPage));
      return next;
    });
  }

  function handleSearchChange(selectedName: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (selectedName) {
        next.set('search', selectedName);
      } else {
        next.delete('search');
      }
      next.set('page', '1');
      return next;
    });
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-50">Character Catalog</h1>
        <p className="text-slate-400">Pick a character to see the details.</p>
      </div>
      <SearchForm initialValue={search} onSearch={handleSearchChange} />
      {error && (
        <p className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
          {search ? `No characters found for “${search}”.` : 'No characters on this page.'}
        </p>
      )}
      {data && <CharactersList data={data} page={page} onPage={handlePageChange} />}
    </div>
  );
}
