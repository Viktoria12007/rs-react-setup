# Decision log — Mini-shop (Task 3)

## 2026-12-24 — State library

- **Did:** Chose the state library; no store code yet.
- **Options considered:** Redux Toolkit vs Zustand. Criteria: structure vs boilerplate, selective subscriptions, immutability, tooling/persistence, testing and reset, pairing with the Task 4 query library. Reading: `docs/state-management.md` (Theory, Questions to weigh).
- **Decision & justification:** Zustand — "I have never used Zustand before and I'm interested in learning it. It also appears more and more often in job requirements." (translated from Russian)
- **Concepts explained:** How each library is organised: slices/actions/reducers with `useSelector` vs a store hook with `set` and selectors.
- **TODO:** Install `zustand`; decide the store shape.
