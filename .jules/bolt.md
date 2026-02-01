## 2024-05-23 - [Legacy Dependencies & List Rendering]
**Learning:** The project uses `react-scripts` 3.4.3 with React 18, causing peer dependency issues (missing `@emotion/styled`). Building requires `NODE_OPTIONS=--openssl-legacy-provider`.
**Action:** When running tests or builds, always use `CI=true NODE_OPTIONS=--openssl-legacy-provider`. Be aware that `npm install` produces many peer dependency warnings.

**Learning:** `Dashboard.js` was rendering lists without unique `key` props, a critical performance and correctness issue.
**Action:** Always check `map` renders for `key` props.
