# Senior React Developer Boilerplate

## Recommended Project Structure
```text
src/
├── assets/          # Static assets (images, fonts)
├── components/      # Shared components (Button, Input, Modal)
├── config/          # Configuration files, env variables
├── features/        # Feature-based organization
│   └── [feature-name]/
│       ├── api/     # Feature-specific API calls
│       ├── components/
│       ├── hooks/
│       ├── types/
│       └── index.ts # Public API for the feature
├── hooks/           # Shared hooks (useAuth, useLocalStorage)
├── lib/             # Third-party library initializations (axios, queryClient)
├── providers/       # Context providers (ThemeProvider, AuthProvider)
├── routes/          # Routing configuration
├── services/        # Shared services (analytics, logging)
├── types/           # Shared TypeScript types/interfaces
└── utils/           # Shared utility functions
```
