## 2024-05-22 - Accessible Read More Links
**Learning:** Generic "Read more" links fail WCAG 2.4.4 (Link Purpose). Screen reader users often browse by links, so "Read more" repeated multiple times is confusing.
**Action:** Use `.sr-only` to append the article title to the link text (e.g., "Read more about [Title]") and hide decorative arrows with `aria-hidden="true"`.
