interface IPaginationProps {
  page: number;
  total: number;
  onChange: (page: number) => void;
}

export default function Pagination({ page, total, onChange }: IPaginationProps) {
  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-4">
      <button
        className="hover:cursor-pointer rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-lime-400 hover:text-lime-300 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-700 disabled:hover:text-slate-200"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        ← Prev
      </button>
      <span className="text-sm text-slate-400">
        Page <span className="font-semibold text-slate-100">{page}</span> of {total}
      </span>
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
