interface IPaginationProps {
  page: number;
  total: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, total, onChange }: IPaginationProps) {
  const count = Math.min(5, total);
  const start = Math.max(1, Math.min(page - 1, total - count + 1));

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-4">
      <button
        className="hover:cursor-pointer rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-lime-400 hover:text-lime-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-700 disabled:hover:text-slate-200"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ← Prev
      </button>
      {Array.from({ length: count }).map((_, index) => {
        const currentPage = start + index;
        return (
          <button
            key={index}
            className={`hover:cursor-pointer rounded-lg px-3 py-2 text-sm font-medium transition 
              ${currentPage === page ? 'bg-lime-400/10 text-lime-300' : 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'}`}
            aria-current={currentPage === page ? 'page' : 'false'}
            onClick={() => onChange(currentPage)}
          >
            {currentPage}
          </button>
        );
      })}
      <button
        className="hover:cursor-pointer rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-lime-400 hover:text-lime-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-700 disabled:hover:text-slate-200"
        disabled={page >= total}
        onClick={() => onChange(page + 1)}
      >
        Next →
      </button>
    </nav>
  );
}
