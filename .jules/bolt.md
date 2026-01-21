## 2024-05-22 - [React.cache for File System Calls]
**Learning:** In Next.js App Router, native Node.js function calls (like `fs` reads) in Server Components are not automatically deduplicated, unlike `fetch` requests. This leads to redundant disk I/O and expensive parsing (markdown/gray-matter) when data is requested in both `generateMetadata` and the Page component.
**Action:** Always wrap expensive data fetching functions that don't use `fetch` with `React.cache` to ensure request-scoped memoization.
