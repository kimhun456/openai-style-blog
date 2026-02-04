## 2024-05-23 - React Cache for FS calls
**Learning:** In Next.js App Router, direct `fs` calls in utility functions are not memoized per request, unlike `fetch`. This leads to redundant disk reads when functions are called by multiple components (e.g. metadata + page).
**Action:** Wrap data fetching functions that use `fs` or other non-fetch data sources in `React.cache`.
