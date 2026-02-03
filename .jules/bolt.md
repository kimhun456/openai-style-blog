## 2024-05-22 - [Duplicate Data Fetching in Next.js App Router]
**Learning:** Next.js automatically dedupes `fetch` requests, but **does not** deduplicate native functions (like `fs.readFile` or markdown processing) called in Server Components (e.g., once in `generateMetadata` and once in `Page`).
**Action:** Always wrap expensive data fetching functions in `React.cache()` when using them in App Router Server Components to ensure they run only once per request.
