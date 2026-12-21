import StatusBadge from './StatusBadge.tsx';
import type { Character } from '../types/types.ts';

interface ICharacterDescriptionProps {
  data: Character;
}

export default function CharacterDescription({ data }: ICharacterDescriptionProps) {
  return (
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
  );
}
