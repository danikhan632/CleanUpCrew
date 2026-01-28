## 2024-05-22 - React Performance Anti-Patterns
**Learning:** Found `useEffect` hooks without dependency arrays in `Dashboard.js`, causing potentially infinite re-renders or excessive fetching. Also found missing `key` props in list rendering. This codebase likely has other components with similar issues due to lack of strict linting for these patterns.
**Action:** Always check `useEffect` dependencies and list `key` props first when auditing React components in this project.
