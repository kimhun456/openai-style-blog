## 2026-01-31 - Duplicate Server-Side File Reads
**Learning:** In Next.js App Router, `fs` calls (like `readFileSync`) in server components are NOT automatically deduplicated (unlike `fetch`). When `generateMetadata` and `Page` both call a function that reads a file, the file is read and processed twice per request unless wrapped in `React.cache`.
**Action:** Always wrap expensive synchronous data fetching functions (file I/O, heavy computation) in `React.cache` when used in Server Components.
