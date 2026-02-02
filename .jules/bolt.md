
## 2024-05-22 - Missing Keys and Tests
**Learning:** The codebase lacked tests and `key` props in list rendering, causing React reconciliation warnings and potential performance issues. Adding a basic test revealed the warning immediately.
**Action:** When working on legacy React codebases, always check console warnings during tests/runtime for low-hanging performance fruit like missing keys.
