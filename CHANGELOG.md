# Decision log — Weather Dashboard (Task 1)

## 2026-12-09 — Styling approach

- **Did:** Selected the styling approach; Tailwind setup is next.
- **Options considered:** Tailwind CSS, regular CSS/CSS Modules, or deferring the choice; considered where styles are easiest to read, how repeated styles are maintained, and whether the build setup can be explained. Reading: `docs/TASK.md` setup section.
- **Decision & justification:** Declined by student — chose Tailwind CSS but gave no reason. Justification still owed.
- **Concepts explained:** Tailwind is utility-first styling tooling; it is distinct from a UI component library.
- **TODO:** Install Tailwind and add the initial stylesheet import.
- **Skills used:** /options

## 2026-12-09 — Pre-commit diagnosis

- **Did:** Ran the same verification commands invoked by the pre-commit hook to identify why committing is blocked.
- **Options considered:** Investigated Git repository access, the harness verification, linting, and formatting checks.
- **Decision & justification:** Unresolved (not student's call) — diagnosis only; no implementation decision was made.
- **Concepts explained:** A pre-commit hook can stop a commit when any required check exits with an error.
- **TODO:** Resolve the reported Oxlint errors, then rerun `pnpm lint` before committing.
- **Skills used:** /debug-coach

## 2026-12-09 — Editor lint diagnostics

- **Did:** Checked why Oxlint findings are visible in the terminal but not inside the editor.
- **Options considered:** Checked project dependencies, Oxlint configuration, and editor workspace configuration.
- **Decision & justification:** Unresolved (not student's call) — diagnosis only; editor integration has not been selected or configured.
- **Concepts explained:** A command-line linter and its editor language-server integration are separate tools.
- **TODO:** Identify the editor and verify its Oxc integration.
- **Skills used:** /debug-coach

## 2026-12-09 — Styling decision justification

- **Did:** Completed the recorded Tailwind CSS styling decision.
- **Options considered:** Tailwind CSS, regular CSS/CSS Modules, or deferring the choice; considered where styles are easiest to read, how repeated styles are maintained, and whether the build setup can be explained. Reading: `docs/TASK.md` setup section.
- **Decision & justification:** Chose Tailwind CSS in order to accelerate development.
- **Concepts explained:** Utility classes can be composed directly in JSX after the build plugin generates their CSS.
- **TODO:** Apply utility classes as the layout is built.
- **Skills used:** /options

## 2026-12-09 — Tailwind setup

- **Did:** Added Tailwind CSS 4 with the official Vite plugin and imported its global stylesheet from the React entry point.
- **Options considered:** Tailwind CSS, regular CSS/CSS Modules, or deferring the choice; considered where styles are easiest to read, how repeated styles are maintained, and whether the build setup can be explained. Reading: `docs/TASK.md` setup section.
- **Decision & justification:** Chose Tailwind CSS; justification still owed by student.
- **Concepts explained:** The Vite plugin processes Tailwind utility classes during the build; the CSS entry imports Tailwind once for the application.
- **TODO:** Add a one-line justification for the styling choice and start applying utility classes when building the layout.
- **Skills used:** /options

## 2026-12-09 — SearchBar lint diagnosis

- **Did:** Inspected the `SearchBar` lint finding and identified that its component body contains the form view, event handlers, and two asynchronous request flows, exceeding the configured 50-line limit.
- **Options considered:** Keep request logic inline while extracting presentational UI, extract the request lifecycle into a custom hook, or split the form into focused child components; considered ownership of state, reuse, testability, and whether each boundary has one clear responsibility. Reading: `docs/hooks.md` → _Custom Hooks_ and _Basic Hooks_ (`useEffect`).
- **Decision & justification:** Unresolved (not student's call) — student has not yet selected a refactoring boundary.
- **Concepts explained:** `max-lines-per-function` measures the complete function body, including JSX and control flow; refactoring should separate responsibilities rather than merely move lines around.
- **TODO:** Student to choose a refactoring boundary, explain why, and then make the change.
- **Skills used:** /debug-coach

## 2026-12-11 — Function length lint rule

- **Did:** Kept `oxlint-disable-next-line max-lines-per-function` in `SearchBar`, `WeatherCard` and `Layout`. This closes the open TODO from "SearchBar lint diagnosis"; since that entry, the request logic has moved from `SearchBar` to `Layout`.
- **Options considered:** Split the component, extract logic into a custom hook, or suppress the rule; considered how many responsibilities each component has and what a split would give. Reading: `docs/hooks.md` → _Custom Hooks_.
- **Decision & justification:** Permanently suppress the rule in all three components — "I don't think there is a need to split this component further" (student's words about `SearchBar`, translated from Russian; the student applied the decision to all three).
- **Concepts explained:** None this step.
- **TODO:** Weather requests in `Layout` currently start in the submit handler, while Feature 6 asks for `useEffect` with cleanup. Whether that logic stays inline or becomes a custom hook is a separate decision, not yet made.

## 2026-12-11 — Restore the smoke test

- **Did:** Found that `git push` was blocked by the pre-push hook: `pnpm test` fails when there are no test files. The student reverted commit `44232bf`, which had deleted `src/App.test.tsx`; the test passes and the branch is pushed.
- **Options considered:** Write a first small test, restore the deleted one, let Vitest pass without tests (`passWithNoTests`), or skip the hook once (`--no-verify`); considered urgency, whether the hook keeps checking anything, and usefulness for Feature 8. Reading: `docs/README.md` → Vitest / RTL links.
- **Decision & justification:** Restored the deleted test — "I simply forgot that it is a necessary placeholder" (student's words, translated from Russian).
- **Concepts explained:** `git revert` vs `git reset`; the student explained back that revert undoes a commit with a new commit, while reset moves the branch pointer and changes history, which matters once the branch is published and others may use it.
- **TODO:** Add behavior tests for Feature 8; the smoke test only checks the heading.

## 2026-12-11 — State tool for saved locations

- **Did:** The student had already written `savedLocationsReducer` and the `useSavedLocations` hook; this entry records the choice and its reason.
- **Options considered:** `useState` or `useReducer`; considered how add / remove / refetch stay consistent, how each item's fetch lifecycle is expressed, and how the update logic can be tested in isolation. Reading: `docs/hooks.md` → _Advanced Hooks_ (`useReducer`).
- **Decision & justification:** Chose `useReducer` — "`useState` by itself does not set a single place for handling events, so the logic ends up scattered; `useReducer` makes state transitions easier to follow and lets updates be tested in isolation. It is justified because I have five event types, async requests, several possible states per item (success, loading, error) and independent updates of single list items" (student's words, translated from Russian).
- **Concepts explained:** With `useState` the handler computes the next state; with `useReducer` it dispatches an event and a separate pure function computes the next state. A reducer does not run async work itself.
- **TODO:** Align `SavedLocation` and `Status` with the shape fixed in Feature 4; move requests to `useEffect` with cleanup (Feature 6); make the reducer reachable from tests; record why the logic was extracted into `useSavedLocations`.

## 2026-12-11 — `SavedLocation` shape

- **Did:** Compared the stored `SavedLocation` type with Feature 4 and found that it differs: it keeps the full API `location` and `weather` objects, and `Status` has an extra `'empty'` value. No code was changed.
- **Options considered:** The student considered the shape open to change; pointed to `docs/TASK.md` (decision points and Feature 4), where it is fixed. What stays open is where the API response is mapped to this shape.
- **Decision & justification:** Deferred by student — no date given; suggested revisiting before persistence (Feature 5), since the stored data depends on this shape.
- **Concepts explained:** API response types and the stored item type can be separate, with a mapping step between them.
- **TODO:** List missing, extra and differently typed fields, then align the type with Feature 4.

## 2026-12-11 — Custom hook boundaries

- **Did:** Reviewed which logic lives in a custom hook and which stays inline. No code was changed.
- **Options considered:** Extract into a custom hook or keep inline; considered reuse, testability, one clear task, hiding details, and the cost of an extra file. Reading: `docs/hooks.md` → _Custom Hooks_.
- **Decision & justification:** `useSavedLocations` stays a custom hook — "It is named after what it does. It encapsulates key logic, so I want to test it separately from the markup later. The hook turned out fairly large, so the component is much easier to read with it extracted" (student's words, translated from Russian). Search request in `Layout`: Deferred by student — revisit once it runs through `useEffect`.
- **Concepts explained:** A custom hook shares stateful logic, not state: each call gets its own state. A function that calls no hooks is a plain function.
- **TODO:** Move the search request to `useEffect` with cleanup (Feature 6), then decide whether to extract it.

## 2026-12-12 — `useLocalStorage` boundary

- **Did:** Reworked persistence: `useSavedLocations` now calls `useLocalStorage(key, initialState)` once, takes the reducer's initial state from it and writes `state` back in an effect; `Layout` reads `locations` from `useSavedLocations` only.
- **Options considered:** A generic hook (key and value passed in) or a hook built only for saved locations; considered reuse, testability, and what the hook knows about the rest of the app. Reading: `docs/hooks.md` → _Custom Hooks_.
- **Decision & justification:** Generic hook — "it can be used in other places where it may be needed, and it is easier to test" (student's words, translated from Russian).
- **Concepts explained:** localStorage is external storage, not React state, and does not trigger re-renders; two calls of the same hook create two independent states; `useRef` does not trigger a re-render; a function that calls no hooks is not a hook; generic type parameters link input and output types, but do not validate `JSON.parse` output at runtime.
- **TODO:** Make the hook generic instead of `unknown` + `as` (student's next step); read storage once and keep the setter stable (lazy init / `useCallback`); decide what happens to a saved `'loading'` / `'error'` status after reload; handle invalid JSON in storage; fix the `setSateLocalStorage` typo.

## 2026-12-12 — `useLocalStorage` owns the saved-locations state

- **Did:** Made `useLocalStorage<T>` generic, with a lazy `useState` initializer (`readValue`) and an effect that writes the value to storage. `useSavedLocations` no longer uses `useReducer`: it takes `[locations, setLocations]` from `useLocalStorage` and its `dispatch` calls `savedLocationsReducer` through a functional update. In between, a version that dropped the state → storage sync stopped saving new data; this version fixes that.
- **Options considered:** (a) the hook owns the state, or (b) the hook only syncs: it reads the initial value and writes a value owned elsewhere (the reducer). Considered the single source of truth, fit with the earlier `useReducer` choice, reuse, and testability. Reading: `docs/hooks.md` → _Custom Hooks_, _Advanced Hooks_ (`useReducer`).
- **Decision & justification:** Chose (a) — "a hook is a hook because it works with state, otherwise it is a plain function". Dropped `useReducer` (revises the 2026-12-11 "State tool for saved locations" decision) — "`useReducer` kept its own state, and I need a single source of truth coming from `useLocalStorage`; I kept the advantage of the previous decision, `savedLocationsReducer` as a pure function, and the transition logic did not change" (student's words, translated from Russian).
- **Concepts explained:** Lazy state initialization; `useState` setters are stable between renders; a functional update computes the next state from the previous one, not from a closure; `JSON.parse` returns `any`, which spreads through type inference (`any | T` becomes `any`).
- **TODO:** Fix the `any` from `readValue` (`tsc` fails at `src/layouts/layout.tsx:70`); decide whether write errors in `catch {}` are logged or ignored on purpose; decide what happens to a saved `'loading'` / `'error'` status after reload; run `pnpm format`.

## 2026-12-12 — `readValue` return type

- **Did:** The student added the `: T` return type to `readValue`; `locations` is now `SavedLocation[]`, the manual `previous` annotation in `dispatch` was removed, and `tsc`, `pnpm lint` and `pnpm test` pass.
- **Options considered:** Annotate the return type of `readValue`, or pass the type parameter to `useState`.
- **Decision & justification:** Annotated the `readValue` return type; no justification given, which is acceptable for a type fix with no design trade-off.
- **Concepts explained:** None new this step.
- **TODO:** Run `pnpm format` (`useLocalStorage.ts`, `useSavedLocations.ts`); decide whether write errors in `catch {}` are logged or ignored on purpose; decide what happens to a saved `'loading'` / `'error'` status after reload.

## 2026-12-13 — Feature 6 review

- **Did:** Reviewed Feature 6 against `docs/TASK.md`. The student moved the search request into a new `useWeatherSearch(query)` hook: `Layout` stores the query in state, and the hook fetches in `useEffect` with an `AbortController` cleanup and ignores aborted responses. `tsc`, `pnpm lint`, `pnpm format` and `pnpm test` pass. Found three gaps: search never enters `'loading'`; per-item refetch still runs in an event handler, not through `useEffect`; pending refetch requests are not aborted on unmount. No code was changed by the AI.
- **Options considered:** For refetch through `useEffect`: what change in state should trigger the effect, and where the effect lives (in `useSavedLocations`, or per item in a component); considered cleanup per item, duplicate requests, and no state updates after unmount. Reading: `docs/hooks.md` → _Basic Hooks_ (`useEffect`).
- **Decision & justification:** Unresolved (not student's call) — the student has not yet been asked why the search logic was extracted into `useWeatherSearch` or how refetch should move into `useEffect`.
- **Concepts explained:** An effect's cleanup runs before the next run and on unmount, so aborting there covers both stale responses and unmount.
- **TODO:** Add the `'loading'` transition to search; move refetch into `useEffect` with cleanup; abort refetch requests on unmount; record why search was extracted into a hook; rename `useWeatherSearch.ts` to `.ts` (no JSX); still open: `catch {}` in `useLocalStorage`, saved `'loading'` / `'error'` status after reload.

**2026-12-13 — Note:** `CHANGELOG.md` was edited outside the AI-maintained record: in the TODO of "Feature 6 review", `useWeatherSearch.tsx` became `useWeatherSearch.ts` (most likely when the file was renamed to `.ts`).

## 2026-12-13 — Search extracted into `useWeatherSearch`

- **Did:** Search fetching lives in `useWeatherSearch(query)`; `Layout` keeps only the query state and the markup. The file was renamed from `.tsx` to `.ts`.
- **Options considered:** Extract the search request into a custom hook or keep it inline in `Layout`; considered reuse, testability, one clear task, and the cost of an extra file. Reading: `docs/hooks.md` → _Custom Hooks_.
- **Decision & justification:** Extracted into a hook — "to unload the `Layout` component and to make this part of the logic easier to test in the future" (student's words, translated from Russian). Closes the search part deferred in "Custom hook boundaries" (2026-12-11).
- **Concepts explained:** None new this step.
- **TODO:** Add the `'loading'` transition to search; move refetch into `useEffect` with cleanup and abort on unmount; still open: `catch {}` in `useLocalStorage`, saved `'loading'` / `'error'` status after reload.

## 2026-12-13 — Feature 6 second review

- **Did:** Reviewed the student's rework. Search: `useWeatherSearch` sets `'loading'` inside the effect through `Promise.resolve().then(...)`, then fetches. Refetch: `refetch(id)` only dispatches `fetchStarted`; a new per-item hook `useLocationWeather` (called in `SavedLocationItem`) runs the request in `useEffect` while the item's `status` is `'loading'`, aborts in cleanup, and reports back through `useEffectEvent` callbacks (`fetchSucceeded` / `fetchFailed`). `findWeather` now accepts `Location | SavedLocation` with a new `isLocation` guard. `tsc`, `pnpm lint` and `pnpm test` pass; `pnpm format` fails on 7 files. Found: refetch errors always show the generic message, because `fetchFailed` passes an already-converted string to `getErrorMessage` again; the deferred `'loading'` update in search is not cancelled by cleanup, so it can still run after unmount. No code was changed by the AI.
- **Options considered:** For the search `'loading'` transition: in the effect or in the `handleSearch` event handler. For refetch: one effect for the list in `useSavedLocations`, or one effect per item; what state triggers the effect. Criteria: cleanup per item, duplicate requests, no updates after unmount. Reading: `docs/hooks.md` → _Basic Hooks_ (`useEffect`).
- **Decision & justification:** Unresolved (not student's call) — the student made these choices in code; the reasons (per-item hook triggered by `status`, `useEffectEvent`, `Promise.resolve` for `'loading'`, widening `findWeather`) have been asked for and not yet given.
- **Concepts explained:** Cleanup aborts only what checks the signal; a scheduled `.then` still runs after abort unless it checks too.
- **TODO:** Fix the double `getErrorMessage` in `fetchFailed`; guard or move the search `'loading'` update; run `pnpm format`; record the reasons for the Feature 6 design; still open: `catch {}` in `useLocalStorage`.

## 2026-12-13 — Search `'loading'` moved to the event handler

- **Did:** The student removed `Promise.resolve()` from `useWeatherSearch`; `handleSearch` in `Layout` now sets `{ status: 'loading', city }` and then the query. The hook returns `[result, setResult]`, so `Layout` can set its state directly. The effect now only fetches, and no update can run after unmount. `tsc`, `pnpm lint` and `pnpm test` pass; `pnpm format` fails on 6 files.
- **Options considered:** Set `'loading'` in the effect or in the `handleSearch` event handler; criteria: where the state change is most natural, what is easiest to explain, fewer workarounds. Reading: `docs/hooks.md` → _Basic Hooks_ (`useEffect`).
- **Decision & justification:** Moved to the event handler — "I can't change the request status synchronously inside `useEffect`, and `setQuery` is called in one place, in `handleSearch`" (student's words, translated from Russian). Keeping the raw `setResult` in the hook's return value instead of a hook-owned search function: Declined by student — chose to keep `setResult` ("I consider it a good decision") but gave no reason tied to the criteria. Justification still owed.
- **Concepts explained:** Returning a raw setter lets the caller put the hook into any state, so the hook no longer controls its own transitions on its own. A synchronous `setState` in an effect is allowed by React but causes an extra render and is discouraged; when the trigger is a user event, the event handler is the natural place for the update.
- **TODO:** Justification for exposing `setResult`; fix the double `getErrorMessage` in `fetchFailed` (still open); run `pnpm format`; reasons for the per-item refetch design.

## 2026-12-13 — Error Boundary design

- **Did:** Explained Error Boundaries before Feature 7; the existing `src/components/error-boundary/error-boundary.tsx` is a function-component placeholder. No code was changed.
- **Options considered:** Where the boundary sits (around the whole `App`, around separate sections, or both); what the fallback shows; how the user recovers (retry button resetting the boundary, page reload); what is logged vs shown; where the test button sits. Reading: `docs/README.md` → React — Error Boundary; `docs/TASK.md` → Error Boundaries (course material).
- **Decision & justification:** The boundary wraps `App`; on error it renders a fallback for the user and a button that resets the error — "the whole `App`, because otherwise the user could keep interacting with the part that is not wrapped, and render errors in that part would not be caught" (student's words, translated from Russian). Test button: "the button should change state, and the button's component should throw an error when that state has changed" (student's words, translated from Russian).
- **Concepts explained:** Error Boundaries catch errors thrown during rendering of their children, not in event handlers or async code; only class components can be boundaries. The student explained back: `try/catch` catches only synchronous errors thrown while the code inside `try` runs, but React renders components itself; `getDerivedStateFromError` runs during render when a child fails, `componentDidCatch` runs after the error is caught, so logging goes there. Added: `getDerivedStateFromError` runs in the render phase and must stay pure, which is why side effects such as logging belong in `componentDidCatch`.
- **TODO:** Write the `ErrorBoundary` class and the test button; explain what the reset clears and why the test error does not recur after reset; fix the double `getErrorMessage` in `fetchFailed` (still open); run `pnpm format`.

## 2026-12-14 — Error Boundary review

- **Did:** Reviewed the student's implementation: `ErrorBoundary` class (`Component<ErrorBoundaryProps, ErrorBoundaryState>`, state `{ error: Error | null }`, `getDerivedStateFromError` stores the error, `componentDidCatch` logs it with `info.componentStack`, fallback with `role="alert"`, the error message and a "Try again" button that clears the state) wraps `<App />` in `src/main.tsx`; `CrashTestButton` sets `shouldCrash` on click and throws during render, placed in `Layout`; `button { cursor: pointer }` added to `src/index.css`. `tsc`, `pnpm lint`, `pnpm format` and `pnpm test` pass; the `AI-COACH-RULES` block in `main.tsx` is intact. No code was changed by the AI.
- **Options considered:** Typing of the caught value (`Error | null` vs `unknown`, normalized with the existing `getErrorMessage`); showing `error.message` to the user vs a generic text with details only in the log. Reading: `docs/README.md` → React — Error Boundary.
- **Decision & justification:** Unresolved (not student's call) — these review points were just raised.
- **Concepts explained:** Any value can be thrown, not only `Error`; React never passes `null` to `getDerivedStateFromError`.
- **TODO:** Decide how to type and normalize the caught value; decide what the fallback shows vs what is logged; explain why the test error does not recur after reset; fix the double `getErrorMessage` in `fetchFailed` (still open since 2026-12-13); Feature 8 tests for the boundary fallback.

## 2026-12-14 — Persisted `status` / `error`

- **Did:** Decided what happens to `status` and `error` of saved locations across reloads. No code was changed.
- **Options considered:** Persist as is; persist as is but normalize on read; normalize on write. Criteria: what the user sees after reload for `'loading'`, `'error'` and `'success'`; whether a location-specific rule belongs in the generic `useLocalStorage`; testing the rule as a pure function; match with the stored shape fixed in Feature 4. Reading: `docs/TASK.md` → Features 4 and 5; `docs/hooks.md` → _Basic Hooks_.
- **Decision & justification:** Persist as is — "in any case the user can always remove a saved location or refetch it again" (student's words, translated from Russian).
- **Concepts explained:** `status` and `error` are part of the stored shape fixed in Feature 4, so the question is their values after reload, not whether to store them. The refetch button is disabled while `status` is `'loading'`, so a location restored as `'loading'` leaves that state only because the effect in `useLocationWeather` starts a request on mount.
- **TODO:** Align `SavedLocation` / `Status` with Feature 4 (deferred since 2026-12-11; persistence is now done); still open: double `getErrorMessage` in `fetchFailed`, the caught-value type and fallback text in `ErrorBoundary`.

## 2026-12-14 — Component split review

- **Did:** Reviewed the student's split: `ResultsArea` (from `Layout`), `SearchCity` and `SelectUnits` (from `SearchBar`), `WeatherCardDescription` (from `WeatherCard`), `SavedLocationActions` (from `SavedLocationItem`). The `max-lines-per-function` disables were removed from all four components. Markup, props and handlers moved unchanged; the only behavior-visible change is the details grid, `sm:grid-cols-3` → `sm:grid-cols-4`. `tsc`, `pnpm lint`, `pnpm format` and `pnpm test` pass; the only test is the smoke test, so the UI behavior was checked by reading the diff, not by tests. No code was changed by the AI.
- **Options considered:** Not presented this step; the split was done before the review. Points raised: `SearchCity` takes a raw `Dispatch<SetStateAction<string>>` while `SelectUnits` takes an event handler (inconsistent prop contracts); `ResultsArea` receives the whole `locations` array only to compute `isSaved`.
- **Decision & justification:** Split components instead of suppressing `max-lines-per-function` (revises the 2026-12-11 "Function length lint rule" decision) — "so that my components do not cause linter errors" (student's words, translated from Russian).
- **Concepts explained:** The length rule is a signal, not the goal: a split is worth it when each new component has one clear responsibility and its own props contract.
- **TODO:** Confirm the grid change is intended; decide on the props contracts above; still open: double `getErrorMessage` in `fetchFailed`, `SavedLocation` shape vs Feature 4, caught-value type and fallback text in `ErrorBoundary`.

## 2026-12-14 — Template sync

- **Did:** At the student's request, added the course template (`rolling-scopes-school/rs-react-setup`) as the `template` remote and brought in the changes made to its `functional-components` branch since this repo was created: quoted YAML frontmatter in 12 coaching-skill files, and `coverage.include: ['src/**/*.{js,jsx,ts,tsx}']` in `vite.config.ts`. The repo was created with "Use this template" and shares no history with the template, so the changes were applied as a three-way patch on the `sync-template` branch, not as a merge. No conflicts: the only locally changed file among them, `vite.config.ts` (Tailwind plugin), was edited in a different place. No source code under `src/` was affected. `verify:harness`, `tsc`, `pnpm lint` and `pnpm format` pass. `pnpm coverage` now reports 25% statements, because untested files are counted too; it fails the 80% bar until Feature 8 tests are written.
- **Options considered:** Not a design decision; tooling sync.
- **Decision & justification:** Unresolved (not student's call) — tooling only, no design choice involved.
- **Concepts explained:** A repo created from a GitHub template has no shared history with it, so updates are brought in by diffing the template against the snapshot the repo started from.
- **TODO:** Merge `sync-template` into `functional-components_Viktoria12007` after the student checks it; Feature 8 tests to reach the coverage bar.
