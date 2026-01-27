# Bolt's Journal

## 2024-05-22 - Legacy Dependency Challenges
**Learning:** This project uses `react-scripts` 3.4.3 with React 18 and `@mui/material` v5. This combination leads to unresolved peer dependencies (specifically `@emotion/*`) that break the build. `npm install` generates massive lockfile churn.
**Action:** When testing, explicitly mock MUI components and `react-lazy-load-image-component` to avoid dependency errors. Restore `package-lock.json` after `npm install` to avoid committing unwanted changes.
