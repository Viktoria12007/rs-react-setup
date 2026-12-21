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

## 2026-12-20 — Route structure for the catalog and nested detail

- **Did:** Found the cause of the type errors in `router.tsx`: the index route had `children`. The student restructured the routes: one catalog route without `path` or `index`, with `/`, `/characters` and `/characters/:characterId` as children. The student also fixed the loss of `page`/`search` when opening a detail: the query string is now a required `query` prop passed from `CharacterCatalog` through `CharactersList` to `CharacterCard`. Type check, lint and format check pass.
- **Options considered:** Remove `children` from the index route and keep the detail only under `/characters`, or make the catalog a shared parent layout route without `path`. Criteria: whether the catalog stays the same route (and whether `charactersLoader` runs again) when a detail opens from `/`, how much route config is repeated, whether both `/` and `/characters` are needed. Reading: React Router docs (Index Routes, Layout Routes) via `docs/router.md`.
- **Decision & justification:** Shared parent without `path` — "to avoid duplicating code" (student's own words, translated from Russian).
- **Concepts explained:** An index route is always a leaf and cannot have children; the implicit `any` errors on the loader parameters were a consequence of the object not matching `RouteObject`.
- **TODO:** Add the detail loading indicator.

## 2026-12-20 — Keeping the search field in sync with the URL

- **Did:** The student confirmed the bug in the browser: after Back, the URL and the list update but the search field keeps the old text. The student added `key={search}` to `SearchForm` in `CharacterCatalog`. Type check, lint and format check pass.
- **Options considered:** `key` on `SearchForm` that depends on the search in the URL, a controlled input with state synced to the URL, or a `ref` with an effect. Criteria: how many places store the search text, what happens to focus after Enter, what happens to unsubmitted text when the page changes or a detail opens, whether an effect is needed. Reading: react.dev (You Might Not Need an Effect, Preserving and Resetting State, `<input>`).
- **Decision & justification:** `key` on `SearchForm` — "to do without an effect" (student's own words, translated from Russian).
- **Concepts explained:** `defaultValue` only sets the initial value of an uncontrolled input; changing `key` makes React create a new component instance.
- **TODO:** Student to report the browser checks: Back/Forward, focus after Enter, and unsubmitted text when the page changes.

## 2026-12-20 — 404 on the detail route (deferred on 2026-12-18)

- **Did:** Closed the deferred decision for 404; the code was already in place (`detailLoader` returns the 404 as data, `DetailView` shows "Character not found."). The student checked other failures: the whole catalog disappears and only the error message remains.
- **Options considered:** Return the error from the loader as data or throw it to an `ErrorBoundary` (see the entry of 2026-12-18 for criteria and reading).
- **Decision & justification:** Return the 404 as data — "to show the user that this character was not found" (student's own words, translated from Russian).
- **Concepts explained:** A thrown loader error is handled by the nearest `ErrorBoundary` up the route tree, which renders in place of that route's component.
- **TODO:** Non-404 detail errors (500, network failure) — see the next entry.

## 2026-12-20 — Non-404 errors on the detail route

- **Did:** The student added the existing `ErrorBoundary` to the `/characters/:characterId` route and changed most of its headings from `h1` to `h2`. Type check, lint and format check pass.
- **Options considered:** Leave the error to the catalog's `ErrorBoundary`, add an `ErrorBoundary` to the detail route (the existing one or a separate one), or return every error from `detailLoader` as data. Criteria: what should stay on screen when only the detail panel fails, whether the user can close a failed panel, whether "not found" and "server error" look different, what happens to render errors in `DetailView`. Reading: React Router docs (Error Boundaries).
- **Decision & justification:** `ErrorBoundary` on the detail route — "so that the catalog stays on screen" (student's own words, translated from Russian).
- **TODO:** Decide how the user closes a failed panel (no close control there yet). Make the heading level consistent in `ErrorBoundary` (the last branch is still `h1`). Student to report the offline check.

## 2026-12-21 — Favicon

- **Did:** The assistant created `public/favicon.svg` (a green portal with a light spiral on a dark circle). The student added the `<link rel="icon">` tag to `index.html`. Build and format check pass.
- **Options considered:** Motif: portal, character card, or the letters "CC".
- **Decision & justification:** Portal — "it looks more organic" (student's own words, translated from Russian).
- **Concepts explained:** The student explained in their own words that Vite copies the contents of `public` to the root of the build without the folder name, so `href` is `/favicon.svg`.
- **TODO:** Student to check the icon in the browser tab.

## 2026-12-21 — Splitting the catalog and access to loader data

- **Did:** The student extracted `CharactersGrid` from `CharacterCatalog` and `CharacterDescription` from `DetailView`. The last branch of `ErrorBoundary` is now `h2`, which closes the heading TODO of 2026-12-20. The student moved `useLoaderData` into `CharactersGrid`, removed the `data` and `error` props, and replaced the global `location` with `useLocation()`. Type check passes; the format check fails on 4 files.
- **Options considered:** Keep passing `data` and `error` as props, or call `useLoaderData` in `CharactersGrid`. Criteria: whether `CharacterCatalog` uses the data itself, what a unit test has to set up, how tied the component already is to the router, how visible its data dependency is. Reading: React Router docs (`useLoaderData`) via `docs/router.md`.
- **Decision & justification:** `useLoaderData` in `CharactersGrid` — "so as not to pass unnecessary props" (student's own words, translated from Russian).
- **Concepts explained:** `useLoaderData` returns the data of the nearest route the component is rendered in; its generic is not checked, like `as`.
- **TODO:** Student to run `pnpm format:fix`, give a reason for keeping `searchParams` a prop, explain the difference between the global `location` and `useLocation()`, and check the loading indicator when a detail is opened for the first time. Still open: how the user closes a failed detail panel, and the offline check.

## 2026-12-21 — Loading indicator when a detail is first opened

- **Did:** The student checked on Slow 3G: no indicator on the first click on a character, but there is one on the second. Cause: `<Loader />` is inside the block that renders only when the current URL is already a detail URL. The student wrote the fix: `isDetailOpen` is now also true while a detail is loading, and `<aside>` got `relative min-h-64`. Type check and lint pass; the format check still fails on 4 files.
- **Options considered:** Open the panel on click with the indicator inside, keep the panel closed and show the indicator elsewhere, or stream the detail with `<Suspense>`/`<Await>`. Criteria: when the grid shifts, whether it is clear what is loading, whether the first and second click look the same, how much code changes, what `<Outlet />` renders while the URL is still `/`. Reading: React Router docs (Pending UI, `useNavigation`, Streaming with Suspense) via `docs/router.md`.
- **Decision & justification:** Open the panel on click with the indicator inside — the reason has been asked for and not given yet.
- **Concepts explained:** `useMatch` reads the current URL, which changes only after the loader finishes; `navigation.location` is the destination of the pending navigation.
- **TODO:** Student to give a one-line reason, run `pnpm format:fix`, and recheck on Slow 3G (wide and narrow window).

## 2026-12-21 — Unit tests review

- **Did:** The student wrote unit tests (6 files, 42 tests) for the loaders, routing, pagination, search, the detail view and `ErrorBoundary`, with `fetch` mocked. The assistant reviewed them: all pass, statement coverage is 91.35%, type check, lint and format check pass. Found: `src/setupTests.ts` is not used, because `vite.config.ts` loads `vitest.setup.ts`; with it connected through a temporary config all 42 tests also pass.
- **Options considered:** For the setup file: point `setupFiles` to `src/setupTests.ts`, or move its content to `vitest.setup.ts`. Criteria: one source of setup, whether the file counts towards coverage, what is conventional in this repo. Reading: Vitest docs (`setupFiles`) via `docs/README.md`.
- **Decision & justification:** Testing strategy: pages are tested through the real router and only `fetch` is mocked — "the main thing in the app is the link between the URL, the loaders and `Outlet`: with a mocked router the tests would check the mock, and the network is the only external and unstable part" (student's answer, translated from Russian). Setup file: the student first connected both files, then moved everything into `vitest.setup.ts`, deleted `src/setupTests.ts` and reverted `vite.config.ts` (all 42 tests pass, statement coverage 100%). Reason: "to avoid duplicate imports" (student's own words, translated from Russian).
- **Concepts explained:** The student explained why `renderApp` imports the router dynamically after `vi.resetModules()`: `createBrowserRouter` runs once when the module loads, reads the current URL and starts the loaders, so the URL and the `fetch` mock must be set first, and the module cache must be cleared between tests.
- **TODO:** Student to run `pnpm format:fix`, and add a test for the search field after Back.

## 2026-12-21 — Flaky detail view test

- **Did:** The pre-push hook failed on "opens beside the list on click and keeps the page". The assistant reproduced it (1 failure in 3 runs) and found the cause; the student removed the assertion on line 19. The file then passed 10 of 10 runs, and all 42 tests, type check, lint and format check pass.
- **Options considered:** The student was asked what line 19 checks that the next two lines do not, which line waits for the detail to load, and how a search through `screen` differs from one through `details()`.
- **Decision & justification:** Remove line 19 — "because a more correct search for the heading inside `details()` comes later in the code" (student's own words, translated from Russian).
- **Concepts explained:** `findByRole` needs exactly one match. "Character 22" is an `h3` both in the list card and in the detail panel, so the result depended on whether the detail had already loaded.
- **TODO:** Student to commit the fix and push. Still open: the test for the search field after Back.

## 2026-12-21 — E2E smoke test failure after adding `base`

- **Did:** The student asked why `e2e/example.spec.ts` fails. The assistant found three causes: the Playwright browser is not installed locally, `import.meta.env` is undefined in the test process so `page.goto` gets `undefined`, and with `base` in `vite.config.ts` the built app shows its 404 page because the router does not know the base path. The student installed the browser, passed `basename` to `createBrowserRouter`, and moved the base path to `baseUrl` in `src/shared/consts.ts`, which the router and the E2E test both use. The built app opens the catalog and a direct detail link at the base path; the E2E test and all 42 unit tests pass. The format check fails on 3 files.
- **Options considered:** For the E2E start URL: the full path in `baseURL` in `playwright.config.ts`, a shared constant, or a build without `base`. Criteria: how many places change with the path, whether the tested build is the deployed one, how `page.goto` combines with `baseURL`. Reading: React Router docs (`createBrowserRouter` options), Playwright docs (`baseURL`).
- **Decision & justification:** A shared constant — the reason has been asked for and not given yet.
- **Concepts explained:** `import.meta.env` is provided by Vite; Playwright runs the tests in Node without Vite. `base` changes the asset URLs, not the routes.
- **TODO:** Student to run `pnpm format:fix`, give a one-line reason, and decide whether the path stays written in both `consts.ts` and `vite.config.ts`.

## 2026-12-21 — One source for the base path

- **Did:** The student deleted `src/shared/consts.ts` and imported `vite.config.ts` in `router.tsx`, `playwright.config.ts` and the E2E test. After that the build fails and 22 of 42 unit tests fail. The assistant found the cause: the import in `router.tsx`. The student replaced it with `import.meta.env.BASE_URL`; the build, the E2E test and all 42 unit tests pass, statement coverage 100%. The student then added a trailing slash to `baseURL` and removed the config import from the E2E test, which now opens `goto("")`, so the address comes from `baseURL`.
- **Options considered:** The student was asked what `src` code can use instead of importing the build config, and which files may import it.
- **Decision & justification:** Keep the path only in `vite.config.ts` — "so as not to duplicate logic and so that the truth comes from one source" (student's own words, translated from Russian).
- **Concepts explained:** `vite.config.ts` runs in Node; importing it from `src` pulls Vite and its plugins into the browser bundle. In unit tests it also sets the real base path as `basename`, while the tests open `/`.
- **TODO:** Student to decide on the E2E structure and on real or mocked API data.

## 2026-12-21 — Deployed site address

- **Did:** The student reported that `/rs-react-setup/routing_Viktoria12007` returns 404 after a successful deploy. The assistant found that the Pages workflow publishes the module under `/rs-react-setup/routing/` (the branch name up to the first `_`) and passes this path to the build with `--base`, which overrides `base` in `vite.config.ts`. The assistant opened `/rs-react-setup/routing/` and `/routing/characters/2` in a browser. The student set `base` to `/rs-react-setup/routing/` and removed the extra slash from `baseURL`; the E2E test and all 42 unit tests pass.
- **Options considered:** For `base` in `vite.config.ts`: keep the current value, change it to the deployed path, or remove it and rely on the workflow. Criteria: whether the local build matches the deployed one, how many places must agree on the path, what E2E tests run against.
- **Decision & justification:** Change `base` to the deployed path — "so that the local address matches the deployed one" (student's own words, translated from Russian).
- **Concepts explained:** Command-line `--base` has priority over the config; `import.meta.env.BASE_URL` follows the value that was really used, so the router works at the deployed path.
- **TODO:** Student to decide on the E2E structure and on real or mocked API data, and use the correct link in the PR description.

## 2026-12-21 — Detail loading indicator broken with a base path

- **Did:** The student noticed that the loader behaves wrongly on the deployed site when a card is clicked. The assistant reproduced it with a slowed API response: in a build without a base path the panel opens at once with the loader inside; in a build with `base` the loader covers the list and the panel stays closed. The student added `BASE_URL` to `DETAIL_PATH`; in a build with `base` the panel then did not open at all, while all 42 unit tests still passed. The student split the patterns: `useMatch` gets the path without the base, `matchPath` gets it with `BASE_URL`. The assistant checked both builds with slowed mocked responses: first click, another card, page change and closing all behave correctly. The format check fails on `CharactersGrid.tsx`.
- **Options considered:** Take the base path into account in the pattern, remove it from the pathname before matching, or detect the pending detail without comparing pathnames. Criteria: whether it works with `/` and with a longer base, how many places know about the base path, how it can be tested. Reading: React Router docs (`useNavigation`, `matchPath`, `NavLink`) via `docs/router.md`.
- **Decision & justification:** Add the base path to the pattern — the reason has been asked for and not given yet.
- **Concepts explained:** `useLocation` and `useMatch` return paths without `basename`, while `useNavigation().location` contains the full path. Unit tests did not catch this because `BASE_URL` is `/` in Vitest.
- **TODO:** Student to give a one-line reason, run `pnpm format:fix`, and add a test that runs with a base path.

## 2026-12-21 — E2E tests

- **Did:** The student wrote Playwright specs for pagination, the detail view, search and 404, plus a direct detail link, reload and the back button (8 tests with the smoke test). The assistant reviewed them: 24 of 24 runs pass (each test 3 times), and unit tests, type check, lint and format check pass. The assistant also ran them against two deliberately broken builds: without `key={search}` one test fails, as it should, which closes the TODO about the search field after Back; with the old `matchPath` pattern (loader bug on the deployed site) all 8 still pass.
- **Options considered:** Scope: which journeys to add to the four required ones. Organization: inline locators, a page object, or helper functions. Data: the real API, `page.route`, or both. Criteria: what unit tests cannot catch, how many specs share the same elements, readability, stability in CI, control over response time, checking the real API format. Reading: Playwright docs (Best Practices, Locators, Page object models, Mock APIs).
- **Decision & justification:** One file per journey, a `catalog(page)` helper with shared locators, and the API replaced through `page.route` for every test — reasons sent by the student as pasted text (summary, translated from Russian): `page.route` — a test should fail because of a bug in the app, not because of the network, rate limits or new characters, and known data allows exact checks; the downside is that a change in the real API format goes unnoticed. `catalog(page)` — the same locators are needed in almost every file, so markup changes are fixed in one place; a function is enough because there is one page and few actions. Direct link, reload and Back — clicks alone do not prove that the state is read from the URL. The text refers to "your `base`", so the student was asked to confirm the main point in their own words.
- **Concepts explained:** A passing test proves little until it has been seen to fail on the bug it is meant to catch.
- **TODO:** Student to explain in their own words what reload proves that a click does not, and add a test for the loader in the detail panel on the first click.
