## 2025-05-19 - [Accessible Read More Links]
**Learning:** Generic "Read more" links are a common accessibility anti-pattern because they lack context when navigated via screen reader shortcuts.
**Action:** Always include a visually hidden span with the object of the action (e.g., "Read more <span className='sr-only'>about {title}</span>") and hide decorative elements like arrows with `aria-hidden="true"`.
