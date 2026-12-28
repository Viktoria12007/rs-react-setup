import ThemeToggle from './ThemeToggle.tsx';
const VIEWS = [
  { view: 'catalog', label: 'Catalog' },
  { view: 'cart', label: 'Cart' },
];

interface IHeaderProps {
  view: string;
  onViewChange: (view: string) => void;
}

export default function Header({ view, onViewChange }: IHeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <h1 className="text-xl font-bold">Mini-shop</h1>
        <nav className="flex gap-1" aria-label="Main">
          {VIEWS.map((item) => (
            <button
              key={item.view}
              type="button"
              aria-current={item.view === view ? 'page' : undefined}
              onClick={() => onViewChange(item.view)}
              className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 aria-[current=page]:bg-indigo-100 aria-[current=page]:text-indigo-800 dark:hover:bg-slate-800 dark:aria-[current=page]:bg-indigo-900 dark:aria-[current=page]:text-indigo-100"
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
