## 2026-02-01 - Request Memoization for Native Functions in Next.js
**Learning:** Next.js extends `fetch` to memoize requests, but native Node.js functions (like `fs.readFile`) are not automatically memoized in Server Components. This can lead to redundant expensive operations (like file I/O and parsing) within a single request cycle (e.g., generateMetadata + Page component).
**Action:** Always wrap expensive native data fetching functions in `React.cache` when used in Server Components to ensure request-level deduplication.
