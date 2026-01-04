## 2024-05-23 - Accessibility Landmarks and Skip Links
**Learning:** Even well-structured layouts can fail basic accessibility checks if they lack specific landmarks (like `aria-label` for secondary navs) and bypass mechanisms ("Skip to main content"). These are low-effort, high-impact changes that significantly improve the experience for keyboard and screen reader users.
**Action:** Always verify that a "Skip to content" link exists and that all `<nav>` elements have unique labels when more than one is present.
