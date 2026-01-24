## 2024-05-22 - [Deduplicating File I/O in App Router]
**Learning:** In Next.js App Router, while `fetch` requests are automatically deduplicated, native Node.js calls (like `fs.readFileSync`) are NOT. When these functions are called in `generateMetadata`, `generateStaticParams`, and the Page component, they run multiple times per request, causing redundant file I/O and processing (e.g., markdown parsing).
**Action:** Always wrap data fetching functions that use native Node.js APIs with `React.cache` to ensure request-level memoization.
