## 2024-05-23 - Accessible Link Context
**Learning:** Generic "Read more" links fail WCAG 2.4.4 (Link Purpose) because they don't provide context about the destination. This is a common pattern in blog listings.
**Action:** Use `aria-label` to provide the full context (e.g., "Read more about [Title]") while keeping the visual design clean. Hide decorative elements (like arrows) with `aria-hidden="true"`.
