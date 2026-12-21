import { useSearchParams } from 'react-router';
import SearchForm from '../components/SearchForm.tsx';
import CharactersGrid from '../components/CharactersGrid.tsx';

export default function CharacterCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();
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
      <SearchForm key={search} initialValue={search} onSearch={handleSearchChange} />
      <CharactersGrid searchParams={searchParams} handlePageChange={handlePageChange} />
    </div>
  );
}
