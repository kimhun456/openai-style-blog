## 2024-03-24 - [React Cache in Next.js App Router]
**Learning:** `fs` operations in Next.js App Router are NOT automatically deduped like `fetch` requests. Without `React.cache`, `generateMetadata` and `Page` components will trigger duplicate file reads and expensive processing (like markdown parsing) for the same request.
**Action:** Always wrap expensive non-fetch data fetching functions (like filesystem reads or database calls) with `React.cache` when used in multiple places within the same request lifecycle.
