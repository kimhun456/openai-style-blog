## 2026-01-22 - Missing React.cache in App Router Utils
**Learning:** Next.js App Router does not deduplicate native Node.js function calls (like `fs` reads) in Server Components, unlike `fetch`. This leads to redundant file reads and expensive processing (markdown parsing) when data fetching functions are called multiple times in a request (e.g. in `generateMetadata` and Page).
**Action:** Wrap all data fetching/processing functions in `React.cache` when used in App Router, especially those doing IO or heavy computation.
