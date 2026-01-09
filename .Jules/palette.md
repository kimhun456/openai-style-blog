## 2024-05-20 - Missing Skip Link
**Learning:** High-contrast designs often mask the need for keyboard accessibility affordances like "Skip to Main Content" links, which are invisible until focused but essential for keyboard users to bypass repetitive navigation.
**Action:** Always verify `Layout` components include a skip link (`href="#main-content"`) that is visually hidden (`sr-only`) but becomes visible on focus, and ensure the target element has `tabIndex={-1}` for reliable focus management.
