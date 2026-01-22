## 2024-05-22 - Managing Lockfile Noise
**Learning:** Running `npm install` to fix environment issues can rewrite `package-lock.json` completely if the npm version differs or if the lockfile was out of sync. This causes massive diffs that block review.
**Action:** Always verify `package-lock.json` changes before requesting review. If the changes are not related to dependency updates I explicitly made, revert `package-lock.json` while keeping `node_modules` (or use `npm ci` if possible/safe).
