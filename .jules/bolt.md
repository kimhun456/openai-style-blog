## 2026-01-05 - Request Memoization for FS Operations
**Learning:** Next.js `fetch` automatically dedupes requests, but file system operations (like `fs.readFileSync`) in Server Components do NOT. When data fetching functions are called in both `generateMetadata` and `Page` components (or Layouts), the work is duplicated.
**Action:** Always wrap expensive non-fetch data loaders (fs, db, etc.) with `React.cache` in Next.js App Router projects to ensure request-level deduplication.
