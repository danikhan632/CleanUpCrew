## 2024-05-22 - Legacy React Environment Quirks
**Learning:** `react-scripts` 3.4.3 requires `NODE_OPTIONS=--openssl-legacy-provider` to run on newer Node.js versions. Also, `npm install` may aggressively modify `package-lock.json` removing peer dependencies like `@emotion/*` needed by `@mui/material`.
**Action:** Always check `package-lock.json` diffs carefully and restore if unrelated changes occur. Use `NODE_OPTIONS` for all scripts.
