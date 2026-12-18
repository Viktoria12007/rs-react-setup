import { Link, useMatch } from 'react-router';
import useIsCharacterCatalogActive from '../hooks/useIsCharacterCatalogActive.ts';

const NAV_LINK = 'rounded-lg px-3 py-2 text-sm font-medium transition';
const NAV_ACTIVE = 'bg-lime-400/10 text-lime-300';
const NAV_IDLE = 'text-slate-300 hover:bg-slate-800 hover:text-slate-50';

export default function Header() {
  const isList = useIsCharacterCatalogActive();
  const isDetails = useMatch('/characters/:id') !== null;
  const isAbout = useMatch('/about') !== null;

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-slate-50">
          <span
            aria-hidden="true"
            className="size-7 rounded-full bg-radial from-lime-200 via-lime-400 to-emerald-700 shadow-[0_0_16px] shadow-lime-400/60"
          />
          Rick &amp; Morty Catalog
        </Link>
        <nav aria-label="Primary navigation">
          <ul className="flex gap-1">
            <li>
              <Link
                to="/characters"
                className={`${NAV_LINK} ${isList || isDetails ? NAV_ACTIVE : NAV_IDLE}`}
                aria-current={isList || isDetails ? 'page' : undefined}
              >
                Characters
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className={`${NAV_LINK} ${isAbout ? NAV_ACTIVE : NAV_IDLE}`}
                aria-current={isAbout ? 'page' : undefined}
              >
                About
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
