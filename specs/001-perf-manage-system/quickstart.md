# Quick Start: Objective Planning Module

**Date**: 2026-02-04
**Status**: Draft

This guide provides basic instructions for setting up and running the frontend and backend services for the Objective Planning Module.

---

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js 20.x](https://nodejs.org/)
- [pnpm](https://pnpm.io/installation) (or your preferred Node.js package manager)

---

## Backend Setup

The backend is a .NET Core Minimal API.

1.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```

2.  **Restore dependencies:**
    ```bash
    dotnet restore
    ```

3.  **Run the application:**
    ```bash
    dotnet run
    ```
    
    The API will be available at `http://localhost:5002` (or a similar port specified in the launch settings).

---

## Frontend Setup

The frontend is a React application built with Vite.

1.  **Navigate to the frontend directory:**
    ```bash
    cd frontend
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

3.  **Run the development server:**
    ```bash
    pnpm dev
    ```

    The application will be available at `http://localhost:5174` (or the next available port). The app will make requests to the backend API.
