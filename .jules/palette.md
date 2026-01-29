## 2026-01-29 - Missing Skip Links in Layouts
**Learning:** Even well-structured layouts with semantic HTML often miss the "Skip to main content" link, forcing keyboard users to tab through all navigation items on every page load.
**Action:** Always check `Layout` components for a skip link as the first focusable element, especially in Next.js applications where client-side navigation preserves focus state context but might reset position.
