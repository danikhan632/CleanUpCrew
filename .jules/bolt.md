## 2024-05-22 - Validation with Broken Build
**Learning:** The project build was broken due to missing peer dependencies (`@emotion` for `@mui`). However, by mocking the components that used the broken dependencies (`PostCard`) in my unit test (`Dashboard.test.js`), I was able to verify the React optimizations in the parent component (`Dashboard.js`) without modifying `package.json` or fixing the entire build, thus respecting the 'no new dependencies' boundary.
**Action:** When facing broken environments, use targeted mocking in tests to isolate and verify your specific changes.
