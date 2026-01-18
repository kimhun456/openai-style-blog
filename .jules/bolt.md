## 2024-05-22 - [Node.js Function Calls in Server Components Not Deduplicated]
**Learning:** Unlike `fetch` requests, native Node.js function calls (like `fs` reads) in Server Components are not automatically deduplicated. This leads to duplicate file reads and expensive processing (e.g., markdown parsing) if called multiple times within a single request (e.g., in `generateMetadata` and the Page component).
**Action:** Always wrap expensive data fetching functions in `React.cache` when using file system or database calls directly in Server Components to ensure request-scoped memoization.
