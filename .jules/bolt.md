## 2025-05-23 - [Missing Dependencies in Build]
**Learning:** The repository had missing dependencies (`unist-util-visit`, `vfile`) that were imported in the code but absent from `package.json`, causing build failures.
**Action:** When build fails with "module not found" for existing code, check `package.json` and install missing dependencies immediately to fix the environment.
