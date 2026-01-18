## 2024-05-23 - [Accessible "Read more" Links]
**Learning:** Generic "Read more" links are a significant accessibility barrier (WCAG 2.4.4) as they lack context for screen reader users when navigated out of context. Adding `sr-only` text with the article title makes them compliant and much more helpful.
**Action:** When implementing "Read more" or similar generic action links, always include the object of the action (e.g., article title) in a hidden span or aria-label to ensure screen reader users know exactly what they are clicking.
