# React Best Practices

## Component Organization
- **Small Components**: Break down large components into smaller, reusable ones.
- **Props vs State**: Prefer props for data flow. Lift state up when necessary.
- **Naming**: Use PascalCase for components, camelCase for props and functions.

## Logic Separation
- **Custom Hooks**: Extract complex logic into custom hooks.
- **Pure Functions**: Move non-React logic into pure utility functions outside the component.

## Error Handling
- **Error Boundaries**: Use for catching rendering errors.
- **Graceful Fallbacks**: Ensure UI handles null/undefined data gracefully.
