## 2026-01-14 - Contextual Read More Links
**Learning:** "Read more" links are a common accessibility anti-pattern because they lack context for screen reader users. Adding `aria-label="Read more about [Post Title]"` is a simple, high-impact fix that preserves the visual design while significantly improving the experience for non-visual users.
**Action:** Always ensure generic link text is supplemented with programmatic context, either via `aria-label` or visually hidden text.
