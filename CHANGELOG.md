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
