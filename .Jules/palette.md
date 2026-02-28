## 2024-05-23 - Missing Navigation Landmarks
**Learning:** The application lacks a "Skip to main content" link, forcing keyboard users to tab through all navigation items on every page. This is a critical WCAG 2.1 Level A requirement (2.4.1 Bypass Blocks).
**Action:** Implemented a standard skip link in the Layout component and added `id="main-content"` to the main region. Future layouts must include this pattern by default.
