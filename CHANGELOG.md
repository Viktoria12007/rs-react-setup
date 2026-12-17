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
