## 2026-02-02 - [Native Node.js calls in Server Components]
**Learning:** In Next.js App Router, native Node.js function calls (like `fs` reads) in Server Components are not automatically deduplicated, unlike `fetch` requests, requiring manual `React.cache` wrapping.
**Action:** Wrap all `fs`-based data fetching functions in `src/lib/posts.ts` with `React.cache` to prevent redundant file reads and parsing during a single request cycle.
