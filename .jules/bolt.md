## 2024-05-23 - Request Memoization for fs calls
**Learning:** Next.js App Router automatically memoizes `fetch` requests but NOT native Node.js function calls like `fs.readFileSync`. When fetching data from the file system (e.g., for markdown posts) in both `generateMetadata` and the Page component, the file is read and processed twice per request.
**Action:** Wrap data fetching functions that use `fs` (or DB clients) with `React.cache` to deduplicate execution within a single request cycle.
