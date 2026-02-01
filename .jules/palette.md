## 2024-05-22 - Enhancing Read More Links
**Learning:** Generic "Read more" links fail WCAG 2.4.4. Adding `sr-only` context (e.g., "Read more about [Title]") satisfies the requirement while preserving the design.
**Action:** Always check "Read more" links for context and add `sr-only` text if missing. Also hide decorative arrows from screen readers using `aria-hidden="true"`.
