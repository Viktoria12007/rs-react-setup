import { useLoaderData, useSearchParams } from 'react-router';
import type { Character, ResponseCharacter } from '../types/types.ts';
import CharacterCard from '../components/CharacterCard.tsx';
import Pagination from '../components/Pagination.tsx';
import { parsePage } from '../shared/functions.ts';
import SearchForm from '../components/SearchForm.tsx';

export default function CharacterCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { info, results } = useLoaderData<ResponseCharacter<Character>>();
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
      <div className="grid items-start gap-6">
        <p className="text-sm text-slate-400">{info.count} characters found</p>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {results.map((character) => (
            <li key={character.id}>
              <CharacterCard character={character} />
            </li>
          ))}
        </ul>
        <Pagination page={page} total={info.pages} onChange={handlePageChange} />
      </div>
    </div>
  );
}
