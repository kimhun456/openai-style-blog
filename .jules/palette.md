## 2026-01-31 - Skip to Main Content Link
**Learning:** Adding a "Skip to main content" link is a critical accessibility pattern for keyboard users, allowing them to bypass repetitive navigation. It requires a target with `id` and `tabIndex={-1}` to ensure focus is correctly managed in SPAs like Next.js.
**Action:** Always check for skip links in the main layout and ensure the target element is programmatically focusable.
