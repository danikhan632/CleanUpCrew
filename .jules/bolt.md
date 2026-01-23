## 2024-05-24 - Performance Findings
**Learning:** This project uses mixed UI libraries (`react-bootstrap` and `@mui/material`) and `react-scripts` 3.4.3 with React 18, which is an unusual and potentially heavy combination.
**Action:** Be cautious with dependencies and testing.

## 2024-05-24 - Dashboard Re-renders
**Learning:** `Dashboard.js` lacked list virtualization keys and had an unoptimized `useEffect` that ran on every render. `PostCard` was not memoized, leading to unnecessary re-renders of the entire list.
**Action:** Implementing `key` prop, `React.memo`, and fixing `useEffect` dependency array.
