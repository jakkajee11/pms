# React Architecture & Organization

## Feature-Based Structure
Organize code by feature rather than type. This improves discoverability and cohesion.
```text
src/
  features/
    auth/
      components/
      hooks/
      services/
      index.ts
  components/ (shared)
  hooks/ (shared)
  services/ (shared)
```

## Clean Architecture Principles
- **Separation of Concerns**: Keep UI components focused on rendering. Move side effects and business logic to hooks or services.
- **Dependency Inversion**: Use interfaces or types for services to allow for easier testing and swapping of implementations.
- **Single Source of Truth**: Ensure state is managed at the correct level and not duplicated.
