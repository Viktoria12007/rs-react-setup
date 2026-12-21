import {
  matchPath,
  Outlet,
  useLoaderData,
  useMatch,
  useNavigation,
  useSearchParams,
} from 'react-router';
import { parsePage } from '../shared/functions.ts';
import SearchForm from '../components/SearchForm.tsx';
import CharactersList from '../components/CharactersList.tsx';
import type { Character, ResponseCharacter, ResponseCharacterLoader } from '../types/types.ts';
import Loader from '../components/Loader.tsx';

const DETAIL_PATH = '/characters/:characterId';

// oxlint-disable-next-line max-lines-per-function
export default function CharacterCatalog() {
  const { data, error } = useLoaderData<ResponseCharacterLoader<ResponseCharacter<Character>>>();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePage(searchParams.get('page'));
  const search = searchParams.get('search') ?? '';
  const navigation = useNavigation();
  const nextLocation = navigation.location;
  const nextDetailMatch = nextLocation ? matchPath(DETAIL_PATH, nextLocation.pathname) : null;
  const detailMatch = useMatch(DETAIL_PATH);
  const isDetailOpen = detailMatch !== null;
  const query = searchParams.toString();
  const isDetailLoading = nextDetailMatch !== null;
  const isOtherCharacter =
    isDetailLoading && nextDetailMatch.params.characterId !== detailMatch?.params.characterId;
  const isListLoading =
    nextLocation !== undefined && (nextLocation.search !== location.search || !isOtherCharacter);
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
      <div
        className={`grid items-start gap-6 ${isDetailOpen ? 'lg:grid-cols-[minmax(0,1fr)_22rem]' : ''}`}
      >
        <section aria-label="Character list" className="relative flex flex-col gap-6">
          {isListLoading && <Loader />}
          {error && (
            <p className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center text-slate-400">
              {search ? `No characters found for “${search}”.` : 'No characters on this page.'}
            </p>
          )}
          {data && (
            <CharactersList query={query} data={data} page={page} onPage={handlePageChange} />
          )}
        </section>
        {isDetailOpen && (
          <aside aria-label="Character details" className="lg:sticky lg:top-24">
            {isDetailLoading && <Loader />}
            <Outlet />
          </aside>
        )}
      </div>
    </div>
  );
}
