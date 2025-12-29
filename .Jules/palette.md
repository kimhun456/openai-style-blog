## 2024-05-24 - [TOC Accessibility]
**Learning:** Adding `aria-label` to secondary navigation landmarks (like TOC) is crucial when multiple `nav` elements exist on a page. Also, using `aria-current="true"` on the active TOC link helps screen reader users understand their current location within the document structure as they scroll.
**Action:** Always check for multiple `nav` elements and ensure they are distinguishable via `aria-label` or `aria-labelledby`. Consider `aria-current` for dynamic navigation states.
