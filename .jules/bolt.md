## 2026-01-17 - Request Memoization in Next.js Server Components
**Learning:** Next.js App Router automatically memoizes `fetch` requests, but **not** native Node.js function calls (like `fs.readFileSync`) or other expensive sync/async operations in Server Components. This leads to double execution when a function is called in both `generateMetadata` and the Page component.
**Action:** Explicitly wrap expensive data fetching functions in `src/lib` with `React.cache` when they are used in Server Components to ensure request-scoped memoization.
