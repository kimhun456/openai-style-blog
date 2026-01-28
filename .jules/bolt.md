## 2024-05-23 - [Native Node.js calls in Server Components require explicit caching]
**Learning:** Unlike `fetch` requests which Next.js automatically memoizes, native Node.js function calls (like `fs.readFileSync`) are NOT deduplicated in React Server Components. This leads to redundant file system reads when functions are called multiple times in a request (e.g. in `generateMetadata` and `Page`).
**Action:** Always wrap expensive native data fetching functions with `React.cache` in `src/lib/` utilities to ensure request-per-cycle deduplication.
