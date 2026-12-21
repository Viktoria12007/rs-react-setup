import { Link, useLocation } from 'react-router';

export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-4 py-16 text-center">
      <p className="text-8xl font-black text-lime-400">404</p>
      <h1 className="text-2xl font-bold text-slate-50">Page not found</h1>
      <p className="text-slate-400">
        There is no page at <code className="rounded bg-slate-800 px-1.5 py-0.5">{pathname}</code>.
      </p>
      <Link
        to="/"
        className="mt-2 rounded-lg bg-lime-400 px-5 py-2 font-semibold text-slate-950 transition hover:bg-lime-300"
      >
        Back to characters
      </Link>
    </section>
  );
}
