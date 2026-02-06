## 2024-05-23 - React Cache for FS calls
**Learning:** In Next.js App Router, direct `fs` calls in utility functions are not memoized per request, unlike `fetch`. This leads to redundant disk reads when functions are called by multiple components (e.g. metadata + page).
**Action:** Wrap data fetching functions that use `fs` or other non-fetch data sources in `React.cache`.

## 2025-05-23 - Partial File Reading for Frontmatter
**Learning:** Extracting metadata from all Markdown files for listing pages involves reading the entire file content, which scales linearly with file size. Frontmatter is typically at the top and small.
**Action:** Use `fs.openSync` and `fs.readSync` to read only the first few KB (e.g., 2KB) to extract frontmatter, falling back to full read only if necessary.
