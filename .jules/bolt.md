## 2024-05-22 - Legacy Environment Challenges
**Learning:** Project uses `react-scripts` 3.4.3 with React 18, causing build failures due to missing `@emotion/styled` (peer dep of `@mui`). Build is currently broken.
**Action:** Do not attempt to fix the entire build unless necessary. Rely on unit tests (mocking deps) to verify changes. Use `NODE_OPTIONS=--openssl-legacy-provider` for Node 17+.
