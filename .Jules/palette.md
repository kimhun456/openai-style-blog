## 2025-02-14 - Skip Links are Fundamental
**Learning:** Even well-structured semantic HTML (using `<nav>`, `<main>`) is insufficient for keyboard accessibility without a "Skip to main content" link. This is a high-impact, low-effort "micro-UX" win that is often overlooked in modern frameworks.
**Action:** Always check for and add a skip link as a first step in accessibility auditing. Ensure the target element (`<main>`) has `tabIndex={-1}` so it can receive programmatic focus.
