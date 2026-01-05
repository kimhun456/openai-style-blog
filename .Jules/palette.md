## 2025-05-18 - Ambiguous Link Text
**Learning:** "Read more" links are a common pattern but fail WCAG 2.4.4 (Link Purpose) when used repeatedly without context. Screen reader users can't distinguish them.
**Action:** Always include the object of the action in the link text, either visibly or using `aria-label`/`sr-only` text (e.g., "Read more about [Article Title]").
