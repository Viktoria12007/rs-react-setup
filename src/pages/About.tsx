export default function About() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900 p-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-50">About</h1>
      <p className="leading-relaxed text-slate-300">
        A catalog of characters from the Rick and Morty API: search, pages and the details of each
        character. Everything you see is kept in the URL, so any view can be bookmarked or shared.
      </p>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-slate-100">Author</h2>
        <p className="text-slate-300">
          Viktoriia Golubova —{' '}
          <a
            href="https://github.com/Viktoria12007"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-lime-400 underline decoration-lime-400/40 underline-offset-4 transition hover:text-lime-300 hover:decoration-lime-300"
          >
            GitHub
          </a>
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-slate-100">Course</h2>
        <p className="text-slate-300">
          Made during the{' '}
          <a
            href="https://rs.school/courses/reactjs"
            target="_blank"
            rel="noreferrer"
            className="font-medium text-lime-400 underline decoration-lime-400/40 underline-offset-4 transition hover:text-lime-300 hover:decoration-lime-300"
          >
            RS School React course
          </a>
          .
        </p>
      </div>
    </section>
  );
}
