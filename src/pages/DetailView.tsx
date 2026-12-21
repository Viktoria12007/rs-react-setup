import { Link, useLoaderData, useSearchParams } from 'react-router';
import type { Character, ResponseCharacterLoader } from '../types/types.ts';
import CharacterDescription from '../components/CharacterDescription.tsx';

export default function DetailView() {
  const [searchParams] = useSearchParams();
  const { data, error } = useLoaderData<ResponseCharacterLoader<Character>>();
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-xl shadow-black/30">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-100">Details</h2>
        <Link
          to={{ pathname: '/', search: searchParams.toString() }}
          aria-label="Close details"
          className="flex size-8 items-center justify-center rounded-lg text-xl leading-none text-slate-400 transition hover:bg-slate-800 hover:text-slate-100 focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:outline-none"
        >
          ×
        </Link>
      </div>
      {error && (
        <p role="alert" className="rounded-lg bg-red-950/40 p-4 text-red-200">
          Character not found.
        </p>
      )}
      {data && <CharacterDescription data={data} />}
    </div>
  );
}
