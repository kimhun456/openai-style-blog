## 2024-05-23 - [Next.js App Router Data Deduplication]
**Learning:** Next.js App Router automatically deduplicates `fetch` requests, but does **not** deduplicate native Node.js function calls (like `fs.readFileSync`) or expensive computations when called multiple times in the same request (e.g., in `generateMetadata` and `Page`).
**Action:** Always wrap expensive data fetching or processing functions (like markdown parsing) in `React.cache` when they are used in Server Components to ensure they only run once per request.
