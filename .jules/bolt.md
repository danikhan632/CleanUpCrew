## 2024-05-22 - Dashboard Rendering Optimization
**Learning:** The Dashboard component suffered from severe performance anti-patterns: missing `key` props in list rendering and a `useEffect` hook without a dependency array. This caused React to issue warnings and potentially re-render the component and re-fetch data on every update.
**Action:** When auditing React components, prioritize checking mapped lists for keys and `useEffect` hooks for proper dependency arrays. These are high-impact, low-effort fixes.
