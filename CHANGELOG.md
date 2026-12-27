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

- **Did:** Chose how the cart is saved to `localStorage`; the student writes the code next.
- **Options considered:** Zustand `persist` middleware vs a manual store subscription vs a custom hook. Criteria: where the sync logic lives, rehydration on load, saving only the cart, testing and reset. Reading: `docs/state-management.md` (Zustand Resources, `persist` docs).
- **Decision & justification:** The `persist` middleware — "because it is built into Zustand." Only `cart` will be saved. (translated from Russian)
- **TODO:** Decide what the cart shows when it is restored but products are not loaded.
