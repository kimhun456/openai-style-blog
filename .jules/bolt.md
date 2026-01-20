## 2024-05-22 - [Next.js File System Deduplication]
**Learning:** In Next.js App Router, native Node.js function calls (like `fs` reads) in Server Components are not automatically deduplicated, unlike `fetch` requests.
**Action:** Always wrap file-system based data fetching functions with `React.cache` when they might be called multiple times per request (e.g., in `generateMetadata` and the page component).
