import { useLoaderData } from 'react-router';
import type { Character, Response } from '../types/types.ts';
import CharacterCard from '../components/CharacterCard.tsx';

export default function CharacterCatalog() {
  const data = useLoaderData<Response<Character>>();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-50">Character Catalog</h1>
        <p className="text-slate-400">Pick a character to see the details.</p>
      </div>
      <div className="grid items-start gap-6">
        <p className="text-sm text-slate-400">{data.info.count} characters found</p>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {data.results.map((character) => (
            <li key={character.id}>
              <CharacterCard character={character} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
