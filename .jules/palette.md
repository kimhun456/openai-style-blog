## 2026-01-22 - "Read more" Links and Context
**Learning:** Generic "Read more" links fail WCAG 2.4.4 (Link Purpose). Using `aria-label` allows us to keep the visual "Read more" text while providing full context ("Read more about [Title]") to screen readers.
**Action:** Always wrap decorative elements (like arrows) in `aria-hidden="true"` and provide specific context in `aria-label` for generic links.
