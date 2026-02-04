---
name: react-code-reviewer
description: Expert React code review. Use when analyzing React components, hooks, or application architecture to ensure best practices, performance, accessibility, and security.
---

# React Code Reviewer

This skill provides a structured approach to reviewing React code (TypeScript/JavaScript).

## Workflow

1. **Analyze Component Structure**: Check for component size, prop usage, and clear naming. Reference [best-practices.md](references/best-practices.md).
2. **Review Hooks & State**: Examine `useEffect`, `useState`, and custom hooks for common pitfalls like stale closures or dependency array issues. Reference [hooks-guide.md](references/hooks-guide.md).
3. **Performance Check**: Identify unnecessary re-renders or heavy computations that need memoization. Reference [performance.md](references/performance.md).
4. **Accessibility (a11y) Audit**: Verify semantic HTML and ARIA attribute usage. Reference [accessibility.md](references/accessibility.md).
5. **Security Scan**: Check for `dangerouslySetInnerHTML` and other common vulnerabilities. Reference [security.md](references/security.md).
6. **Generate Report**: Use the [review-template.md](assets/review-template.md) to provide a clear, actionable report.

## Guidelines

- **Be Constructive**: Focus on the code, not the developer. Explain *why* a change is suggested.
- **Prioritize**: Distinguish between critical bugs, performance issues, and stylistic preferences.
- **Provide Examples**: When suggesting a refactor, provide a brief code snippet to illustrate the improvement.