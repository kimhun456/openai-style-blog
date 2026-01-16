## 2026-01-16 - [React.cache for Native Calls in Server Components]
**Learning:** In Next.js App Router, while `fetch` requests are automatically deduped, native function calls (like `fs.readFileSync` in `getPostData`) are NOT. They run multiple times per request if called by multiple components (e.g., `generateMetadata` and `Page`).
**Action:** Always wrap data fetching functions that use native I/O with `React.cache` in `src/lib/` or utilities to ensure per-request deduplication.
