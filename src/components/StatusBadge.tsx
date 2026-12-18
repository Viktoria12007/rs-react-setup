import type { CharacterStatus } from '../types/types.ts';

const DOT_COLORS: Record<CharacterStatus, string> = {
  Alive: 'bg-lime-400',
  Dead: 'bg-red-500',
  unknown: 'bg-slate-400',
};

interface IStatusBadgeProps {
  status: CharacterStatus;
  species: string;
}

export default function StatusBadge({ status, species }: IStatusBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-slate-300">
      <span aria-hidden="true" className={`size-2 rounded-full ${DOT_COLORS[status]}`} />
      {status} — {species}
    </span>
  );
}
