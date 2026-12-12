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
