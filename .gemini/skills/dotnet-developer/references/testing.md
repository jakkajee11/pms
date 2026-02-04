# Testing Strategies in .NET

## Test-Driven Development (TDD)
1. **Red**: Write a failing test in xUnit/nUnit. Use `Theory` and `InlineData` for parameterized tests.
2. **Green**: Write the minimal code to pass the test.
3. **Refactor**: Clean up the code while keeping the tests passing.

## Tooling
- **xUnit**: The preferred modern testing framework.
- **FluentAssertions**: For readable and expressive assertions.
- **Moq / NSubstitute**: For mocking dependencies.
- **Bogus**: For generating realistic test data.

## Integration Testing
Use `WebApplicationFactory<TEntryPoint>` to run integration tests against an in-memory test server. This verifies the entire stack from routing to storage.
