## 2025-05-22 - Missing Dependencies and Caching
**Learning:** `unist-util-visit` and `vfile` were used in `src/lib/posts.ts` but missing from `package.json`. Also, file system calls in `src/lib/posts.ts` were not cached, leading to duplicate reads in App Router.
**Action:** Always verify `package.json` matches imports. Wrap data fetching functions in `React.cache` when using App Router to deduplicate execution.
