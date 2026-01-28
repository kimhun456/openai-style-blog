## 2026-01-28 - Accessible Read More Links
**Learning:** Generic "Read more" links fail WCAG 2.4.4. In this Next.js app, we can fix this by injecting `sr-only` context inside the `Link` component without altering the visual design.
**Action:** When adding "Read more" or "View details" links, always include the object's title in a `.sr-only` span: `Read more<span className="sr-only"> about {title}</span>`.
