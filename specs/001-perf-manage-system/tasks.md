# Tasks: Objective Planning Module

**Input**: Design documents from `/specs/001-perf-manage-system/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure for both frontend and backend.

- [X] T001 [P] Initialize .NET solution and backend projects (`dotnet new sln`, `dotnet new webapi`) in `backend/`.
- [X] T002 [P] Initialize React project using Vite and TypeScript (`pnpm create vite`) in `frontend/`.
- [X] T003 [P] Install backend dependencies (if any beyond the SDK).
- [X] T004 [P] Install frontend dependencies (`pnpm install react react-dom @tanstack/react-query tailwindcss postcss autoprefixer`).
- [X] T005 [P] Configure Tailwind CSS in `frontend/tailwind.config.js` and `frontend/postcss.config.js`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before the user story can be implemented.

- [X] T006 [P] Create backend project structure as defined in `plan.md` (e.g., `src/Domain`, `src/Objectives`, `tests/Objectives`).
- [X] T007 [P] Create frontend directory structure as defined in `plan.md` (e.g., `src/components`, `src/features`, `src/services`, `src/pages`).
- [X] T008 Implement the in-memory data store for objectives in the backend `Program.cs` or a separate static class.
- [X] T009 Configure basic API endpoint mapping in backend `Program.cs`.
- [X] T010 Configure Tanstack Query `QueryClientProvider` in frontend `App.tsx`.
- [X] T011 Set up basic routing to render `PlanningPage` at the root URL in `frontend/App.tsx`.

---

## Phase 3: User Story 1 - Employee Objective Management (🎯 MVP)

**Goal**: Allow an employee to create, manage, and submit their performance objectives.

**Independent Test**: An employee can navigate to the planning page, add multiple objectives, set their weights to 100%, and submit them. The UI should reflect the "Pending Approval" status.

### Backend Tasks for User Story 1

> **NOTE: Write tests FIRST, ensure they FAIL before implementation (TDD)**

- [X] T012 [P] [US1] Write failing unit test for the `Objective` domain model's validation logic in `backend/tests/Objectives/DomainTests.cs`.
- [X] T013 [US1] Implement the `Objective` domain model in `backend/src/Domain/Objective.cs`.
- [X] T014 [P] [US1] Write failing integration test for the `GET /api/objectives` endpoint in `backend/tests/Objectives/GetObjectivesTests.cs`.
- [X] T015 [US1] Implement the `GetObjectives` vertical slice and endpoint in `backend/src/Objectives/GetObjectives.cs`.
- [X] T016 [P] [US1] Write failing integration test for the `POST /api/objectives/submit` endpoint, covering validation rules (weighting, min/max count) in `backend/tests/Objectives/SubmitObjectivesTests.cs`.
- [X] T017 [US1] Implement the `SubmitObjectives` vertical slice and endpoint in `backend/src/Objectives/SubmitObjectives.cs`.

### Frontend Tasks for User Story 1

> **NOTE: Write tests FIRST, ensure they FAIL before implementation (TDD)**

- [X] T018 [P] [US1] Write failing unit tests for the `objectiveService.ts` functions in `frontend/src/services/objectiveService.test.ts`.
- [X] T019 [US1] Implement API client functions (`getObjectives`, `submitObjectives`) in `frontend/src/services/objectiveService.ts`.
- [X] T020 [P] [US1] Write failing component test for `ObjectiveForm.tsx` to ensure it captures user input correctly in `frontend/tests/features/objective-planning/ObjectiveForm.test.tsx`.
- [X] T021 [US1] Implement the `ObjectiveForm.tsx` component for adding and editing objectives in `frontend/src/features/objective-planning/ObjectiveForm.tsx`.
- [X] T022 [P] [US1] Write failing component test for `ObjectiveList.tsx` to ensure it renders a list of objectives in `frontend/tests/features/objective-planning/ObjectiveList.test.tsx`.
- [X] T023 [US1] Implement the `ObjectiveList.tsx` component to display objectives received from the API in `frontend/src/features/objective-planning/ObjectiveList.tsx`.
- [X] T024 [US1] Combine components into the main page in `frontend/src/pages/PlanningPage.tsx` and manage state using Tanstack Query hooks.

---

## Phase 4: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect the overall user experience.

- [X] T025 [P] Implement loading states in the UI while data is being fetched or submitted.
- [X] T026 [P] Implement user-friendly error messages in the UI for API or validation failures.
- [X] T027 [P] Add Swagger/OpenAPI documentation generation to the backend.
- [X] T028 Conduct a final code review to ensure alignment with Clean Code, SOLID, and DRY principles.

---

## Dependencies & Execution Order

- **Phase 1 (Setup)** must complete before **Phase 2 (Foundational)**.
- **Phase 2 (Foundational)** must complete before **Phase 3 (User Story 1)**.
- Within **Phase 3**, backend and frontend tasks can largely run in parallel, but frontend API service tasks (`T018`, `T019`) depend on the backend API being defined.
- Within each feature (e.g., `GetObjectives`), the test task must be completed before the implementation task.
- **Phase 4 (Polish)** can be addressed after Phase 3 is functionally complete.
