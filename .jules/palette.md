## 2026-01-27 - Landmark Uniqueness and Link Context
**Learning:** Multiple navigation landmarks (`<nav>`) on a single page must have unique labels (e.g., `aria-label="Main Navigation"`, `aria-label="Table of Contents"`) to allow screen reader users to distinguish them. Also, generic links like "Read more" need specific context via `aria-label` to be useful.
**Action:** Always verify unique labels for landmarks and provide context for generic action links during development.
