## 2026-01-25 - Skip Links in SPAs
**Learning:** In Single Page Applications (SPAs) like Next.js, simply linking to an ID `#main-content` isn't enough for keyboard users. The target element must have `tabIndex={-1}` to ensure programmatic focus shifts correctly, otherwise the browser might only scroll the viewport without moving the focus, leaving the user to tab through the previous content again.
**Action:** Always add `tabIndex={-1}` to the target of a skip link in React/Next.js applications.
