# Decision log — Character Catalog (Task 2)

## 2026-12-17 — Router choice

- **Did:** Chose the routing library; nothing installed yet.
- **Options considered:** React Router vs TanStack Router. Criteria: search-param API (`?page`, `?search`), TS type-safety of params, data-loading model, learning/setup/bundle cost, testability in RTL, pairing with later state/query choices ("library paths" in AI_ERA_PROGRAM.md) — mentioned without steering. Reading: `docs/router.md` §1–4, §6; tanstack.com/router (Overview, Search Params).
- **Decision & justification:** React Router — «он чаще встречается в вакансиях, более востребован на рынке труда» (student's own words; justification provided after the initial pick).
- **Concepts explained:** declarative vs data mode in React Router (overview); typed search params in TanStack Router.
- **TODO:** Next decision — React Router data vs declarative mode (`docs/router.md` → Getting Started, RouterProvider vs BrowserRouter).

## 2026-12-17 — React Router mode: data vs declarative

- **Did:** Chose the React Router mode; nothing installed yet.
- **Options considered:** Declarative mode (`<BrowserRouter>` + `<Routes>`, component-driven fetching) vs data mode (`createBrowserRouter` + `<RouterProvider>`, route `loader` / `errorElement`). Criteria: where loading/error UI lives, setup cost vs app size, RTL testability (`createMemoryRouter` vs component fetch), who re-fetches when `?page=` changes. Reading: `docs/router.md` §1–3 (Getting Started, Installation Declarative Mode, RouterProvider vs BrowserRouter).
- **Decision & justification:** Data mode — «data mode даст мне больше практического опыта» (student's own words).
- **Concepts explained:** what a route `loader` is (fetches before render), `errorElement`, `useNavigation` for pending state.
- **TODO:** Next decision — URL schema for pagination, search and selected detail (`docs/router.md` → URL values, `useSearchParams`, `useParams`).

## 2026-12-17 — URL schema (pagination, search, detail)

- **Did:** Chose the URL schema; nothing implemented yet. Checked understanding of loaders and pending UI.
- **Options considered:** Everything in query (`/?page=2&search=rick&details=5`) vs detail in path + list state in query (`/characters/5?page=2&search=rick`) vs everything in path (`/2/5`). Criteria: shareable links, back/forward behavior, fit with a nested detail route rendered via `<Outlet>`, preserving `page`/`search` when opening/closing a detail, `?page=1` always present and reset on new search. Reading: `docs/router.md` §2 (URL values), §6 (`useParams`, `useSearchParams`).
- **Decision & justification:** Detail in path, list state in query — `/characters/5?page=2&search=rick`; «это более понятная и масштабируемая схема» (student's own words).
- **Concepts explained:** student explained in own words that a `loader` runs before the route renders and data comes via `useLoaderData()`; the pending UI must live in a parent because the new route isn't rendered while its loader runs; `useNavigation()` states and `navigation.location`.
- **TODO:** Open question from the student's pending-UI idea — which parent hosts the detail spinner (RootLayout vs the list page with the `<Outlet>`), and how to avoid a false positive of `pathname.startsWith('/characters/')` when only `?page` changes while a detail is open. Next step — sketch the route tree before installing `react-router`.

## 2026-12-18 — Handling 404 in the character list

- **Did:** The student fixed `charactersLoader`: it is now `async` and awaits the response inside `try`; a 404 is returned as `{ data: null, error }`, all other errors go to `ErrorBoundary`. The `error` type was narrowed to `HttpError | null`, and the unreachable 404 branch in `ErrorBoundary` was removed.
- **Options considered:** Handling the 404 in `CharacterCatalog` or in `ErrorBoundary`. Criterion: what stays on screen around the message.
- **Decision & justification:** In `CharacterCatalog` — "because the third-party API returns a 404 error if it doesn't find any object matching the search parameters" (student's own words, translated from Russian).
- **Concepts explained:** The router does not await a Promise nested inside an object; the student explained in their own words the difference between `return promise` and `return await promise` inside `try`; `as` does not check the type at runtime; `isRouteErrorResponse` does not match `HttpError`.
- **TODO:** Decide whether the `switch` in `ErrorBoundary` is needed. The browser check (`/characters`, `?page=2`, `?search=qwerty123`) and `pnpm format:fix` were done by the student.

## 2026-12-18 — Error handling on the detail route

- **Did:** Nothing implemented.
- **Options considered:** Return the error from the loader as data and show it in `DetailView`, or throw it and handle it in the route's `ErrorBoundary`. Criteria: what the user expected to see, what stays on screen, how many `null` checks `DetailView` needs. Reading: `docs/router.md` (data router).
- **Decision & justification:** Deferred by student — revisit when work on `DetailView` starts.
- **TODO:** Check what `/characters/999999` currently shows.
