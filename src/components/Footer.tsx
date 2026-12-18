export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-4 text-center text-sm text-slate-500">
      Data from{' '}
      <a
        href="https://rickandmortyapi.com"
        target="_blank"
        rel="noreferrer"
        className="text-slate-400 hover:text-lime-300"
      >
        The Rick and Morty API
      </a>
    </footer>
  );
}
