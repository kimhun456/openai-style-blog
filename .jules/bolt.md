## 2024-05-23 - [Server Component Request Memoization]
**Learning:** Native Node.js function calls (like `fs.readFileSync`) in Server Components are NOT automatically deduplicated within a request, leading to redundant work in metadata/page generation.
**Action:** Always wrap expensive data fetching functions in `React.cache` when used in Server Components.
