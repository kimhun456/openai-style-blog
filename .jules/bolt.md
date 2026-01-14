## 2025-05-21 - React.cache for Server-Side File Reads
**Learning:** Native Node.js function calls (like `fs` reads) in Next.js Server Components are not automatically deduplicated, unlike `fetch` requests.
**Action:** Always wrap expensive synchronous or asynchronous data fetching functions (that don't use `fetch`) with `React.cache` to prevent duplicate execution within a single request cycle.
