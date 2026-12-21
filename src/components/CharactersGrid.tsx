import Loader from './Loader.tsx';
import CharactersList from './CharactersList.tsx';
import {
  matchPath,
  Outlet,
  useLoaderData,
  useLocation,
  useMatch,
  useNavigation,
} from 'react-router';
import { parsePage } from '../shared/functions.ts';
import type { Character, ResponseCharacter, ResponseCharacterLoader } from '../types/types.ts';

interface ICharactersGridProps {
  searchParams: URLSearchParams;
  handlePageChange: (selectedPage: number) => void;
}

export default function CharactersGrid({ searchParams, handlePageChange }: ICharactersGridProps) {
  const { data, error } = useLoaderData<ResponseCharacterLoader<ResponseCharacter<Character>>>();

  const navigation = useNavigation();
  const nextLocation = navigation.location;
  const location = useLocation();
  const detailMatch = useMatch('characters/:characterId');

  const nextDetailMatch = nextLocation
    ? matchPath(`${import.meta.env.BASE_URL}characters/:characterId`, nextLocation.pathname)
    : null;
  const isDetailLoading = nextDetailMatch !== null;
  const isDetailOpen = detailMatch !== null || isDetailLoading;
  const isOtherCharacter =
    isDetailLoading && nextDetailMatch.params.characterId !== detailMatch?.params.characterId;
  const isListLoading =
    nextLocation !== undefined && (nextLocation.search !== location.search || !isOtherCharacter);

  const search = searchParams.get('search') ?? '';
  const page = parsePage(searchParams.get('page'));
  const query = searchParams.toString();

  return (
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
        {data && <CharactersList query={query} data={data} page={page} onPage={handlePageChange} />}
      </section>
      {isDetailOpen && (
        <aside aria-label="Character details" className="relative min-h-64 lg:sticky lg:top-24">
          {isDetailLoading && <Loader />}
          <Outlet />
        </aside>
      )}
    </div>
  );
}
