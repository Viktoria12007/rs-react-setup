import CharacterCard from './CharacterCard.tsx';
import Pagination from './Pagination.tsx';
import type { Character, ResponseCharacter } from '../types/types.ts';

interface ICharactersListProps {
  data: ResponseCharacter<Character>;
  page: number;
  onPage: (selectedPage: number) => void;
}

export default function CharactersList({ data, page, onPage }: ICharactersListProps) {
  return (
    <div className="grid items-start gap-6">
      <p className="text-sm text-slate-400">{data.info.count} characters found</p>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {data.results.map((character) => (
          <li key={character.id}>
            <CharacterCard character={character} />
          </li>
        ))}
      </ul>
      <Pagination page={page} total={data.info.pages} onChange={onPage} />
    </div>
  );
}
