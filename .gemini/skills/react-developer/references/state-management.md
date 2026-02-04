# State Management Strategies

## Choosing the Right Tool
- **Local State (`useState`, `useReducer`)**: For state confined to a single component or a small branch of the tree.
- **Context API**: For low-frequency updates (e.g., theming, user auth). Avoid for high-frequency updates due to re-render performance.
- **TanStack Query**: For all server-side state. Handles caching, synchronization, and optimistic updates.
- **Zustand / Redux**: For complex, cross-cutting client-side state. Prefer Zustand for simplicity and smaller footprint.

## Best Practices
- **Derived State**: Calculate values during render instead of storing them in state.
- **Immutability**: Always treat state as immutable.
