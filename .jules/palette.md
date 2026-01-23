## 2026-01-23 - Contextualizing 'Read More' Links
**Learning:** Screen reader users navigating by links often encounter repetitive "Read more" links without context, making it difficult to know which article the link refers to.
**Action:** Always include an `aria-label` on generic links that describes the destination (e.g., `aria-label="Read more about [Article Title]"`), and hide decorative icons using `aria-hidden="true"`.
