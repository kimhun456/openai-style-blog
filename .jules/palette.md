## 2024-05-23 - Skip Link Focus Management in Next.js
**Learning:** In Next.js/React SPAs, simply having an anchor to an ID isn't enough for a "Skip to Content" link. The target container (usually `<main>`) must have `tabIndex={-1}` to ensure programmatic focus shift actually works and isn't reset to the body on route changes.
**Action:** Always add `tabIndex={-1}` and `id="main-content"` to the `<main>` wrapper when implementing skip links in React applications.
