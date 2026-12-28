# Decision log — Mini-shop (Task 3)

## 2026-12-24 — State library

- **Did:** Chose the state library; no store code yet.
- **Options considered:** Redux Toolkit vs Zustand. Criteria: structure vs boilerplate, selective subscriptions, immutability, tooling/persistence, testing and reset, pairing with the Task 4 query library. Reading: `docs/state-management.md` (Theory, Questions to weigh).
- **Decision & justification:** Zustand — "I have never used Zustand before and I'm interested in learning it. It also appears more and more often in job requirements." (translated from Russian)
- **Concepts explained:** How each library is organised: slices/actions/reducers with `useSelector` vs a store hook with `set` and selectors.
- **TODO:** Install `zustand`; decide the store shape.

## 2026-12-25 — Store shape / slices

- **Did:** Agreed the shape of the products and cart slices. A first version of the slices already existed; the student will rework it.
- **Options considered:** Products in the store vs local `Catalog` state; cart item as a product copy vs id + quantity; stored vs derived totals. Criteria: who needs the products, behaviour across navigation and reload, price changes, risk of values getting out of sync, re-renders. Reading: `docs/state-management.md` (Zustand Resources, Questions to weigh), `docs/TASK.md` (Features 3 and 7).
- **Decision & justification:** (translated from Russian)
  - Products: move the `Catalog` state into `ProductsSlice` — "because Feature 3 requires it."
  - Cart item: id + quantity — "so that if the price changes, we get up-to-date data."
  - Totals: move `totalPrice` into `cartSlice` — "so it can be reused."
  - `addItem`: add a check so that every cart item is unique.
- **Concepts explained:** An unused slice vs local state as the source of data; why the store should not rely on the UI to prevent duplicates.
- **TODO:** Clarify whether `totalPrice` is a stored field or a selector; decide what the cart shows while products are not loaded; rework the slices and components.

## 2026-12-25 — Where the products request lives

- **Did:** Chose the place for the products request; the student writes the code next.
- **Options considered:** An async action in `ProductsSlice` vs a request in `Catalog` that only puts the result into the store. Criteria: who else may start loading, ease of testing, what happens to the status when the request is aborted. Reading: `docs/state-management.md` (Zustand Resources: async actions, slices pattern).
- **Decision & justification:** A slice action — "so that it can be reused." (translated from Russian)
- **Concepts explained:** Store state outlives the component, so aborting a request on unmount can leave a stale `loading` status.
- **TODO:** Decide how to handle request cancellation and whether to refetch when products are already loaded.

## 2026-12-25 — Store organisation: slices pattern

- **Did:** Recorded why the store is split into slices (`productsSlice.ts`, `cartSlice.ts`, combined in `store/index.ts`).
- **Options considered:** The student chose the slices pattern on their own when writing the first version of the store; alternatives (one flat store, several separate stores) were not discussed beforehand. Reading: `docs/state-management.md` (Zustand Resources: slices pattern).
- **Decision & justification:** Slices — "because I want to study a scalable Zustand architecture and get practice that is useful for commercial React projects." (translated from Russian)
- **TODO:** Still open: request cancellation and repeated loading of products.

## 2026-12-27 — Request cancellation when leaving the catalog

- **Did:** Found the cause of the crash (an effect loop: `loadProducts` puts a new `AbortController` into the store, `Catalog` subscribes to it and lists it in the effect dependencies). The student chose the new behaviour and will fix the code.
- **Options considered:** Let the request finish vs abort it and reset the status. Criteria: who else waits for the products, whether the status can get stuck on `loading`, where the `AbortController` would live.
- **Decision & justification:** Do not abort the request when leaving the catalog; keep only `loadProducts` in the effect dependencies — "because the cart needs the products too." (translated from Russian)
- **Concepts explained:** Effect dependencies and update loops; reading state with `get()` before `set()` returns the old value; Vite does not check types.
- **TODO:** Fix the loop; decide what `loadProducts` does when a request is already running or products are already loaded; move `CartList` and `CartRow` to `productId`.

## 2026-12-27 — Repeated loading of products

- **Did:** Chose what `loadProducts` does when products are already loaded; the student writes the guard next.
- **Options considered:** Skip the request vs load again on every return to the catalog. Criteria: how fresh prices must be, number of requests, whether the loader covers the screen each time.
- **Decision & justification:** Do not send a request when the status is `success` — "the price at the moment the page loads is enough." (translated from Russian)
- **Follow-up:** The student also chose: `loading` — do not send, `error` — send (no reason given). `idle` was not discussed; the student's code sends the request.
- **TODO:** None. Guard written and `controller` removed by the student. The student decided to keep the paired `set` calls separate (no reason given).

## 2026-12-27 — Cart persistence

- **Did:** Chose how the cart is saved to `localStorage`; the student added `persist` with `partialize` (only `cart`) in `store/index.ts`. The student also added the `devtools` middleware — "I need it for debugging." (translated from Russian)
- **Options considered:** Zustand `persist` middleware vs a manual store subscription vs a custom hook. Criteria: where the sync logic lives, rehydration on load, saving only the cart, testing and reset. Reading: `docs/state-management.md` (Zustand Resources, `persist` docs).
- **Decision & justification:** The `persist` middleware — "because it is built into Zustand." Only `cart` will be saved. (translated from Russian)
- **TODO:** None.

## 2026-12-27 — Cart while products are not loaded

- **Did:** Chose what the cart shows when it is restored from `localStorage` but the products are missing; the student writes the code next.
- **Options considered:** Loading state and an error with "Try again" vs placeholder rows with quantity only vs leaving an empty list. Criteria: whether the user understands the cart is not lost, whether they can recover without leaving the cart, how it fits both the page and the flyout, code reuse with `Catalog`.
- **Decision & justification:** A loading state and an error with "Try again" — "better than an empty list because it gives the user more information." (translated from Russian)
- **Follow-up:** The student hides the totals until the products are loaded; the flyout button shows "Loading..." or a retry text instead of the count and total.
- **TODO:** Rework the flyout button (see the next entries).

## 2026-12-27 — Shared error block

- **Did:** Chose how `Catalog` and the cart show a loading error; the student writes the component next.
- **Options considered:** Copy the markup from `Catalog` vs extract a shared component. Criteria: how many places to edit when the text changes, which props the component needs.
- **Decision & justification:** Extract a shared component — "so as not to duplicate code." (translated from Russian)
- **Follow-up:** The student wrote `ErrorMessage` with `message` and `action` props and used it in `Catalog` and `CartList` (no reason given for the props).
- **TODO:** None.

## 2026-12-27 — Flyout button behaviour

- **Did:** Chose what the flyout button does while products are loading or failed to load; the student reworks `CartFlyout` next.
- **Options considered:** The button always opens the panel and `CartList` shows loading and errors vs keeping the retry on the button with separate attributes per state. Criteria: number of conditions in `CartFlyout`, what a screen reader announces, where logic is repeated.
- **Decision & justification:** The button always opens the panel — "so as not to duplicate the logic from `CartList`." (translated from Russian)
- **Concepts explained:** `aria-expanded` must match what the button does; the item count does not depend on the products.
- **Follow-up:** Loading inside the panel: compact text in `CartList` instead of the full-screen `Loader`. Reason: "compact text looks better." (translated from Russian)
- **Follow-up:** The student decided to leave `CartFlyout` as it is (no reason given): the item count stays hidden while products are loading or failed to load, and `CartList` is rendered without the `flyout` prop, so the panel shows the full-screen `Loader`, not the compact text.
- **TODO:** None. Done by the student: `addItem` returns the same state when the item already exists.

## 2026-12-27 — Context vs store (rationale, Feature 6)

- **Did:** The student wrote a first draft of the rationale for Feature 6; one statement about Context re-renders was corrected and the conclusion was added.
- **Options considered:** Context vs store for the theme and the cart. Criteria: how often the value changes, how many components read it, selective subscription. Reading: `docs/context-api.md` (Understanding Context API).
- **Decision & justification:** Draft, in the student's words: the theme changes less often than the cart; with a store selector only the components that use the changed field re-render; if the cart were in Context, pressing "+" would re-render all catalog cards. (translated from Russian)
- **Follow-up:** The student corrected the statement: when the theme changes, "only the components that call `useTheme` re-render." (translated from Russian)
- **Conclusion (student):** "The theme is in Context because Feature 5 requires it, the theme changes less often, and there is no selective subscription. The cart is in the store because Feature 3 requires it, the cart changes more often, and there is selective subscription." (translated from Russian)
- **TODO:** None.

## 2026-12-28 — Unit testing strategy

- **Did:** The student wrote unit tests for the store, components and theme context (40 tests, all passing; statements 100%, branches 98.59%). The tests were reviewed; the student makes the fixes.
- **Options considered:** The student chose the approach on their own when writing the tests; it was discussed afterwards. Testing logic through the store vs through components; replacing `fetch` vs `getProducts`. Criteria: what breaks a test on refactoring, which code really runs, how clear the cause of a failure is. Reading: `docs/README.md` (Vitest and RTL links).
- **Decision & justification:** (translated from Russian)
  - Store vs components: "I check rules and calculations through the store, and what the user sees and presses through components." Cases such as `quantity = -1` or a product missing from the catalog "are hard or impossible to reproduce through the interface", while a store test will not show that the "+" button calls the right action and the screen updates.
  - Network: replace `fetch` — "because it is the boundary of the application: everything before it runs for real." If the `response.ok` check is removed, the status 500 test fails; with `getProducts` replaced it would not notice. "If the API grows, I would write separate tests for it."
- **Concepts explained:** A test can pass without protecting the behaviour (same value before and after the action); breaking the code on purpose to check that a test fails.
- **Follow-up:** The student fixed the `require-await` lint warning in `helpers.ts`; lint is clean and all 40 tests pass.
- **Follow-up:** The student strengthened the "does not add the same product twice" test: the quantity is set to 5 before the second `addItem`, so a reset to 1 would be noticed.
- **Follow-up:** The student decided not to add a check of the flyout after navigation to `App.test.tsx` (no reason given), so the unit tests do not cover this part of Feature 4.
- **Follow-up:** The student decided to leave "clears the cart" outside `describe('CartPage')` and to keep `aria-label="CartPage summary"` in `CartFlyout` (no reason given).
- **TODO:** None.

## 2026-12-28 — E2E: network

- **Did:** Chose how the E2E tests handle the products API; no specs written yet.
- **Options considered:** Replace the API with `page.route` vs call the real FakeStore API. Criteria: reliability in CI, whether exact totals can be checked, what the test proves. Reading: Playwright docs, Mock APIs.
- **Decision & justification:** Replace the API with `page.route` — "so that the tests do not depend on someone else's server." (translated from Russian)
- **TODO:** None.

## 2026-12-28 — E2E: journeys

- **Did:** Chose the journeys to cover: add to cart, change quantity, the cart persists across navigation, theme toggle. No specs written yet.
- **Options considered:** Only the four journeys from the task vs also reload, loading error with "Try again", removing a product and clearing the cart. Criteria: what unit tests already cover, what a real browser adds, what the user loses if it breaks, the cost of a slow test. Reading: `docs/TASK.md` (Feature 9).
- **Decision & justification:** Only the four journeys from the task — "I consider the four journeys from the task sufficient." (translated from Russian)
- **TODO:** None.

## 2026-12-28 — E2E: organisation of the specs

- **Did:** Chose where the locators and the API replacement live; the student writes the first spec next.
- **Options considered:** Locators directly in the tests vs a page object; `page.route` in `beforeEach` vs a shared function vs each test. Criteria: how many locators repeat, how many places to edit when a label changes, how easy a test is to read on its own. Reading: Playwright docs, Page object models and Locators.
- **Decision & justification:** (translated from Russian)
  - Locators directly in the tests — "so that a test reads without going to another file: `getByRole('button', { name: 'Dark theme' })` already says what the user presses." A page object "is convenient when there are many screens and tests. Here it is an extra layer."
  - `page.route` in `beforeEach`; "what repeats or is long to write" goes to `fixtures.ts`.
- **TODO:** Write the "add to cart" spec.

## 2026-12-28 — E2E specs written

- **Did:** The student wrote the specs: add to cart, change quantity, cart across navigation, cart after reload (`cart.spec.ts`) and theme toggle (`theme.spec.ts`). Repeated locators and the API replacement are in `fixtures.ts`. All 6 E2E tests, including the starter smoke test, pass against the built app.
- **Options considered:** See the three E2E entries above.
- **Decision & justification:** Follows the logged choices, with one change: the reload journey was added after the student had chosen only the four from the task. Reason: "to check that the cart is saved in `localStorage`." (translated from Russian)
- **Concepts explained:** `toContainText` looks for a part of the text, so `'1'` also matches `'10'`.
- **Follow-up:** The student removed `example.spec.ts` and made the quantity checks exact (`getByText` with `exact: true`). All 5 E2E tests pass.
- **Concepts explained:** The student explained CORS in their own words: the page and the API have different origins, so the browser gives the response to the page only with a suitable `access-control-allow-origin` header; the real server sends it, the replaced response is built by the test.
- **TODO:** Deploy the app and open the Pull Request.

## 2026-12-28 — Deployment

- **Did:** Chose where to deploy the app. The app is already on GitHub Pages: a workflow in `main` saves the builds of all tasks in the `pages-builds` branch. The published build is from commit `5c0ce2f`, before the E2E specs.
- **Options considered:** GitHub Pages vs Netlify or Vercel. Criteria: whether `base` fits the address, how other tasks from the same repository will be placed, existing accounts and experience. Reading: Vite docs, Deploying a Static Site.
- **Decision & justification:** GitHub Pages — "`base` is already set up for it." (translated from Russian)
- **TODO:** Commit and push the E2E specs; check the published app; open the Pull Request into `state-management` with the link.
