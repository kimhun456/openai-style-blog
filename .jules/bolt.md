## 2024-03-24 - [Next.js Request Deduplication]
**Learning:** Next.js automatically deduplicates `fetch` requests but *not* native Node.js function calls or filesystem reads in Server Components.
**Action:** Always wrap expensive data fetching functions (like markdown processing or fs reads) with `React.cache` when they are called multiple times in a single request lifecycle (e.g., in both `generateMetadata` and `Page` component).
