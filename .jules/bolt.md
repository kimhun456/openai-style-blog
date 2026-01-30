## 2026-01-30 - Native Node.js Calls in Next.js App Router
**Learning:** Native Node.js functions (like `fs.readFileSync`) are not automatically deduplicated in Next.js Server Components, unlike `fetch`. This leads to redundant execution when the same data is needed in `generateMetadata` and the Page component.
**Action:** Always wrap expensive non-fetch data fetching functions with `React.cache` in `lib` utilities.
