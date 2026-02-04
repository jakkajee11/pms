# React Performance Optimization

## When to Memoize
- **React.memo**: Use for components that render often with the same props and are expensive to render.
- **useCallback**: Use when passing functions to memoized child components to prevent unnecessary re-renders.
- **useMemo**: Use for expensive calculations.

## Rendering Patterns
- **Key Prop**: Always use unique, stable IDs for keys in lists. Avoid using indices.
- **Context**: Be careful with large context objects. Split context if parts change independently.
