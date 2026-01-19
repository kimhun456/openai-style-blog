## 2026-01-19 - Missing Skip Link in Minimal Layouts
**Learning:** "Clean" minimal designs often sacrifice accessibility by omitting skip links, assuming simple layouts don't need them. However, keyboard users still need to bypass header navigation to reach content efficiently.
**Action:** Implement "Skip to main content" as a standard component in the base Layout, using `sr-only` patterns to maintain visual minimalism while ensuring accessibility.
