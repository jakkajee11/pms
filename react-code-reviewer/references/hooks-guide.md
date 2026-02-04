# React Hooks Guide

## Rules of Hooks
- Only call hooks at the top level.
- Only call hooks from React functions.

## Common Pitfalls
- **Stale Closures**: Be aware of state/props captured in closures.
- **Dependency Arrays**: 
  - `useEffect`, `useCallback`, `useMemo` MUST include all used variables in the dependency array.
  - Avoid object/array literals in dependencies unless memoized.

## useLayoutEffect vs useEffect
- Use `useEffect` for most side effects.
- Use `useLayoutEffect` only when you need to read layout from the DOM and synchronously re-render.
