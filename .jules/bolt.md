## 2024-05-22 - [App Router Data Deduplication]
**Learning:** Next.js App Router automatically deduplicates `fetch` requests but NOT native functions like `fs.readFileSync` in Server Components. In this codebase, `getPostData` was called twice (metadata + page) causing double markdown processing.
**Action:** Always wrap expensive data fetching functions (especially those using `fs`) with `React.cache` in `lib/` utilities.
