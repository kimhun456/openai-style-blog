## 2024-05-22 - [Accessible Read More Links]
**Learning:** Generic links like "Read more" fail WCAG 2.4.4. Adding `sr-only` text (e.g., "Read more <span class="sr-only">about {title}</span>") provides necessary context for screen readers without altering the visual design.
**Action:** Always wrap generic call-to-action links with specific context using `sr-only` utilities.
