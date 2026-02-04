# Data Model: Objective Planning Module

**Date**: 2026-02-04
**Status**: Draft

This document defines the data entities for the Objective Planning Module, based on the feature specification. The fields are logical and do not presuppose a specific database schema. For this phase, these models will be represented by C# classes and TypeScript interfaces.

---

### 1. Objective

Represents a single performance objective created by an employee.

| Field | Type | Description | Validation Rules |
| :--- | :--- | :--- | :--- |
| `id` | Guid | Unique identifier for the objective. | Required, System-generated. |
| `userId` | Guid | The ID of the employee who owns this objective. | Required. |
| `title` | String | A short, descriptive title for the objective. | Required, Max 200 characters. |
| `description`| String | A detailed description of the objective. | Optional, Max 2000 characters. |
| `weight` | Integer | The importance of the objective as a percentage. | Required, Min: 1, Max: 100. |
| `progress` | Integer | The employee's self-reported progress percentage. | Required, Min: 0, Max: 100. |
| `status` | Enum | The current state of the objective in the workflow. | Required. See `ObjectiveStatus` enum. |
| `comments` | String | Employee's comments on progress. | Optional. |

#### State Transitions (`status` field)

The `status` of an Objective can transition as follows:

- **`Draft`**: The initial state. Can be edited by the employee.
  - -> `Pending Approval` (on submit)
- **`Pending Approval`**: Submitted and waiting for review. Cannot be edited by the employee.
  - -> `Draft` (on reject)
  - -> `Approved` (on approve)
- **`Approved`**: Approved by the manager. Employee can update `progress` and `comments`.
- **`Rejected`**: Rejected by the manager. Employee can edit and resubmit.
  - -> `Pending Approval` (on resubmit)

#### `ObjectiveStatus` Enum
- `Draft`
- `PendingApproval`
- `Approved`
- `Rejected`

---

### 2. User

Represents an employee in the system. The scope is limited for this feature.

| Field | Type | Description | Validation Rules |
| :--- | :--- | :--- | :--- |
| `id` | Guid | Unique identifier for the user. | Required, System-generated. |
| `name` | String | The user's full name. | Required. |
| `email` | String | The user's email address. | Required, Must be a valid email format. |

---

### 3. AppraisalConfig

Represents the global configuration for an appraisal period. For this feature, these are read-only values that the system would consume.

| Field | Type | Description |
| :--- | :--- | :--- |
| `year` | Integer | The appraisal year (e.g., 2026). |
| `minObjectiveCount` | Integer | The minimum number of objectives an employee must create. |
| `maxObjectiveCount` | Integer | The maximum number of objectives an employee can create. |
