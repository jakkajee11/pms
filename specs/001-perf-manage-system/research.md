# Research & Decisions: Objective Planning Module

**Date**: 2026-02-04
**Status**: Completed

This document outlines the key technical decisions made during the planning phase for the Objective Planning Module, based on the provided technology stack.

---

### 1. Frontend State Management

- **Decision**: Utilize **Tanstack Query (React Query) v5** for all server state management. Local UI state will be managed by standard React hooks (`useState`, `useReducer`).
- **Rationale**: 
  - Tanstack Query is the industry standard for managing asynchronous server state in React.
  - It provides robust caching, background refetching, and stale-while-revalidate logic out of the box, which drastically simplifies development and improves user experience.
  - It eliminates the need for a more complex global state manager like Redux for server-side data, aligning with the DRY principle by co-locating data-fetching logic with the components that use it.
- **Alternatives Considered**:
  - **Redux Toolkit with RTK Query**: A powerful alternative, but Tanstack Query is more lightweight and less opinionated, making it a better fit for this project's initial scale.
  - **Manual `fetch` with `useEffect`**: This approach is prone to race conditions, lacks caching, and requires significant boilerplate, violating the Clean Code and DRY principles.

---

### 2. Backend Architecture

- **Decision**: Implement the backend using **.NET 10 Minimal APIs** following a **Vertical Slice Architecture**.
- **Rationale**:
  - **Minimal APIs**: Reduce ceremony and boilerplate for creating HTTP APIs in .NET, making the codebase cleaner and easier to read, which directly supports the **Clean Code** principle.
  - **Vertical Slice Architecture**: Code is organized by feature (e.g., `CreateObjective`, `SubmitObjectives`) rather than by technical layers (e.g., `Controllers`, `Services`, `Repositories`). This improves cohesion and modularity. Each slice is self-contained, which aligns perfectly with the **Single Responsibility Principle (SRP)** from SOLID. Changes to a feature are typically localized to a single slice, making the codebase easier to maintain.
- **Alternatives Considered**:
  - **Traditional MVC with Controllers and Services**: This is a valid pattern, but for this project's scope, it can introduce unnecessary layers of abstraction and boilerplate. Vertical Slices provide a more direct and streamlined approach.

---

### 3. Data Storage

- **Decision**: A static, in-memory collection (e.g., `List<Objective>`) will be used as the data store on the backend for this phase.
- **Rationale**: 
  - This approach fully satisfies the "no database required for this phase" constraint.
  - It decouples the application logic from any specific database technology, allowing development to proceed quickly.
  - It simplifies setup and testing, as no external services are required to run the application.
- **Alternatives Considered**:
  - **In-memory database (e.g., EF Core In-Memory Provider)**: While this is a good option for testing, using a simple collection is even more straightforward and has fewer dependencies for this initial, non-persistent phase.

---

### 4. Testing Strategy

- **Decision**:
  - **Backend**: **xUnit** will be the testing framework. TDD will be applied to business logic within each vertical slice.
  - **Frontend**: **Jest** and **React Testing Library** will be used. TDD will focus on component behavior and user interactions (e.g., filling out a form, button clicks).
- **Rationale**:
  - This combination represents the standard and recommended testing stack for .NET and React, respectively.
  - It directly supports the **Test-Driven Development (TDD)** principle mandated by the constitution. React Testing Library encourages writing tests that resemble how users interact with the application, ensuring features work as expected from a user's perspective.
