# .NET Best Practices

## Minimal APIs
- Use `TypedResults` for better testability and documentation.
- Group endpoints using `MapGroup` for shared prefixes or authentication requirements.
- Leverage `EndpointFilter` for cross-cutting concerns like validation.

## Error Handling
- Use a global exception handler (Middleware or `IExceptionHandler`).
- Return `ProblemDetails` for standard error responses.

## Performance
- **Span<T> and Memory<T>**: Use for memory-efficient string and array manipulations.
- **Async/Await**: Use `Task.WhenAll` for parallel operations. Avoid `async void`.
- **ValueTask**: Use for methods that often return synchronously.

## C# Modern Features
- **Records**: Use for immutable data structures.
- **Primary Constructors**: Simplify dependency injection in classes.
- **Pattern Matching**: Use `switch` expressions for concise logic.
