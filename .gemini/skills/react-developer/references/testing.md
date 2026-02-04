# Testing Excellence

## The Testing Trophy
- **Static**: Use TypeScript and ESLint to catch common errors early.
- **Unit**: Test isolated logic and pure functions (Jest/Vitest).
- **Integration**: Focus on how components work together (React Testing Library). This is the "sweet spot" of testing.
- **E2E**: Verify critical user journeys in a real browser (Playwright/Cypress).

## Patterns
- **User-Centric Testing**: Test from the user's perspective (e.g., `getByRole('button', { name: /submit/i })`).
- **Mocking**: Mock external APIs and heavy dependencies to keep tests fast and deterministic.
