## 2024-05-23 - [Missing React.cache for Data Fetching]
**Learning:** Functions fetching data in Server Components (like `getPostData`) are not automatically deduplicated between `generateMetadata` and the page component, even in Next.js.
**Action:** Wrap data fetching functions with `import { cache } from 'react'` to ensure they run only once per request, especially when they involve expensive operations like file I/O or markdown processing.
