import type { Character } from '../types/types.ts';
import { NavLink } from 'react-router';
import StatusBadge from './StatusBadge.tsx';

interface ICharacterCardProps {
  character: Character;
  query: string;
}

export default function CharacterCard({ character, query }: ICharacterCardProps) {
  return (
    <NavLink
      to={{ pathname: `/characters/${character.id}`, search: query }}
      className={({ isActive }) =>
        `group flex h-full flex-col overflow-hidden rounded-xl border bg-slate-900 transition hover:-translate-y-0.5 hover:border-lime-400/70 focus-visible:ring-2 focus-visible:ring-lime-400 focus-visible:outline-none ${
          isActive ? 'border-lime-400 ring-2 ring-lime-400/40' : 'border-slate-800'
        }`
      }
    >
      <img
        src={character.image}
        alt=""
        loading="lazy"
        className="aspect-square w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-1 p-3">
        <h3 className="font-semibold text-slate-100 group-hover:text-lime-300">{character.name}</h3>
        <StatusBadge status={character.status} species={character.species} />
      </div>
    </NavLink>
  );
}
