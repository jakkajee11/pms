# .NET Architectural Patterns

## Vertical Slice Architecture
Prefer Vertical Slice Architecture for modern .NET APIs. It organizes code by feature (the "slice") rather than technical layer.
- **Benefits**: High cohesion, low coupling between features, easier to maintain and test.
- **Structure**: Each slice contains its own Request, Handler, and Response (if using MediatR) or just a Minimal API endpoint definition with its logic.

## Clean Architecture
Use for complex domains requiring strict isolation from external concerns.
- **Layers**: Domain -> Application -> Infrastructure -> Web/API.
- **Rule**: Dependencies point inward.

## Dependency Injection (DI)
- **Scoped**: Use for stateful services within a single request (e.g., Database Context).
- **Singleton**: Use for stateless, shared services or caches.
- **Transient**: Use for lightweight, stateless services.
