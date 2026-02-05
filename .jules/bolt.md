## 2024-05-23 - React Cache for FS calls
**Learning:** In Next.js App Router, direct `fs` calls in utility functions are not memoized per request, unlike `fetch`. This leads to redundant disk reads when functions are called by multiple components (e.g. metadata + page).
**Action:** Wrap data fetching functions that use `fs` or other non-fetch data sources in `React.cache`.

## 2025-02-05 - Partial File Reads for Frontmatter
**Learning:** Reading entire files just to extract YAML frontmatter is a significant I/O bottleneck in SSG/SSR, especially as content grows. Reading a small chunk (e.g. 2KB) and parsing just the header reduced file read time by ~2.4x for small files, and potentially much more for large files.
**Action:** Use `fs.openSync` and partial reads for metadata extraction when full content is not needed.
