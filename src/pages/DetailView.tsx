import { Link, useLoaderData, useNavigation, useSearchParams } from 'react-router';
import StatusBadge from '../components/StatusBadge.tsx';
import type { Character, ResponseCharacterLoader } from '../types/types.ts';
import Loader from '../components/Loader.tsx';

// oxlint-disable-next-line max-lines-per-function
export default function DetailView() {
  const [searchParams] = useSearchParams();
  const { data, error } = useLoaderData<ResponseCharacterLoader<Character>>();
  const navigation = useNavigation();

  return (
    <div className="relative rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-xl shadow-black/30">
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
      {navigation.state === 'loading' && <Loader />}
      {error && (
        <p role="alert" className="rounded-lg bg-red-950/40 p-4 text-red-200">
          Character not found.
        </p>
      )}
      {data && (
        <article className="flex flex-col gap-4">
          <img
            src={data.image}
            alt={data.name}
            className="aspect-square w-full rounded-lg object-cover"
          />
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-bold text-slate-50">{data.name}</h3>
            <StatusBadge status={data.status} species={data.species} />
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-slate-500">Gender</dt>
            <dd className="text-slate-200">{data.gender}</dd>
            {data.type && (
              <>
                <dt className="text-slate-500">Type</dt>
                <dd className="text-slate-200">{data.type}</dd>
              </>
            )}
            <dt className="text-slate-500">Origin</dt>
            <dd className="text-slate-200">{data.origin.name}</dd>
            <dt className="text-slate-500">Location</dt>
            <dd className="text-slate-200">{data.location.name}</dd>
            <dt className="text-slate-500">Episodes</dt>
            <dd className="text-slate-200">{data.episode.length}</dd>
          </dl>
        </article>
      )}
    </div>
  );
}
