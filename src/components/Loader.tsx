export default function Loader() {
  return (
    <output className="fixed inset-0 w-full h-full z-50 flex items-center justify-center bg-black/50">
      <span className="sr-only">Loading…</span>
      <span
        aria-hidden="true"
        className="animate-spin h-10 w-10 rounded-full border-4 border-indigo-100 border-t-transparent dark:border-indigo-900 dark:border-t-transparent"
      />
    </output>
  );
}
