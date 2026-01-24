## 2024-05-22 - Dashboard Re-render Loop
**Learning:** `useEffect` without a dependency array caused a fetch loop on every render. This acts like a DDoS on the backend and kills frontend performance.
**Action:** Always check `useEffect` dependencies. Even if "it works", verify call counts.
