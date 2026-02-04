# Corporate Performance Management System (PMS)

A modern Web Application for employee performance appraisal, featuring objective management, sequential approval workflows, and real-time scoring.

## 🚀 Overview

This system is designed to streamline the performance evaluation process within a corporate environment. It allows employees to define and weight their objectives, managers to review and approve them, and HR to oversee the entire assessment cycle.

### Key Features (Current)
- **Objective Planning**: Create, manage, and weight performance objectives.
- **Dashboard UI**: Modern, responsive dashboard based on specialized design references.
- **Sequential Approval**: Ready for multi-stage approval flows.
- **In-Memory Data Store**: Fast prototyping without database dependencies (current phase).

## 🛠 Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: TanStack Query v5 (React Query)
- **Routing**: React Router 7
- **Icons**: Lucide React

### Backend
- **Framework**: .NET 8 (Web API)
- **Architecture**: Vertical Slice Architecture
- **API Style**: Minimal APIs
- **Testing**: xUnit + FluentAssertions + Microsoft.AspNetCore.Mvc.Testing

## 📁 Project Structure

```text
pms/
├── backend/                # .NET 8 Backend Solution
│   ├── Pms.Api/            # Main Web API project (Vertical Slices)
│   └── Pms.Api.Tests/      # Integration and Unit Tests
├── frontend/               # React TypeScript Frontend
│   ├── src/
│   │   ├── components/     # Shared UI components
│   │   ├── features/       # Feature-based components (Dashboard, Planning)
│   │   ├── services/       # API client logic
│   │   └── pages/          # Top-level route pages
│   └── tests/              # Vitest component tests
├── specs/                  # Design artifacts, PRD, and Implementation Plans
└── .gemini/skills/         # Custom AI agent skills (React Dev, .NET Dev)
```

## 🏁 Getting Started

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20+](https://nodejs.org/)
- [npm](https://www.npmjs.com/)

### Running the Backend
1. Navigate to the backend project:
   ```bash
   cd backend/Pms.Api
   ```
2. Run the application:
   ```bash
   dotnet run
   ```
   The API will be available at `http://localhost:5002` (HTTP) and `https://localhost:7129` (HTTPS). Swagger documentation can be accessed at `/swagger`.

### Running the Frontend
1. Navigate to the frontend project:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   The UI will be available at `http://localhost:5174`.

## 🧪 Testing

### Backend
Run all tests using the .NET CLI:
```bash
cd backend
dotnet test
```

### Frontend
Run component and service tests using Vitest:
```bash
cd frontend
npm test
```

## 📜 Development Guidelines

This project follows a strict **Constitution** (see `.specify/memory/constitution.md`) and utilizes specialized AI agent skills for consistent development:
- **Clean Code**: High readability and maintainability.
- **SOLID & DRY**: Robust architectural principles.
- **TDD (Test-Driven Development)**: Write failing tests before implementation.
- **Vertical Slice Architecture**: Grouping code by feature rather than technical layer.

## 📄 Documentation

Detailed specifications and implementation details can be found in the `specs/` directory:
- [Product Requirements Document (PRD)](PRD.md)
- [Objective Planning Specification](specs/001-perf-manage-system/spec.md)
- [Implementation Plan](specs/001-perf-manage-system/plan.md)
