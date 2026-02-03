# Palette's Journal

This journal records critical UX/accessibility learnings.

## 2026-02-03 - Accessible "Read More" Links
**Learning:** "Read more" links are a common accessibility anti-pattern because they lack context for screen reader users navigating by links.
**Action:** Always include the object of the action in a `.sr-only` span (e.g., "Read more <span className='sr-only'>about [Post Title]</span>") and hide decorative arrows with `aria-hidden="true"`.
