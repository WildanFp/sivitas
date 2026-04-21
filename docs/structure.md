# Project Structure Documentation

This document outlines the directory structure and organization of the **Sivitas App**.
All development must adhere to this structure to ensure maintainability and scalability.

## Root Directory

- **`src/`**: Contains all source code.
- **`public/`**: Static assets (images, fonts, favicon).
- **`components.json`**: shadcn/ui configuration.
- **`next.config.ts`**: Next.js configuration.
- **`tailwind.config.ts`**: Tailwind CSS configuration (if present, or managed via postcss/css variables).
- **`tsconfig.json`**: TypeScript configuration with path aliases (`@/*` -> `./src/*`).

## Source Directory (`src/`)

The application follows a **Vertical Slice** or **Feature-Based Architecture**. Code is organized by domain feature rather than technical type (e.g., `features/dashboard` contains components, hooks, and logic specific to the dashboard).

### 1. `app/` (Next.js App Router)
Handles routing and layout composition.
- **`page.tsx`**: Route entry point. Should be minimal and delegate rendering to feature components.
- **`layout.tsx`**: Defines the layout wrapper for the route segment.
- **`globals.css`**: Global styles and Tailwind directives.
- **`api/`**: Backend API routes (Next.js API handlers).

**Example Structure:**
```
src/app/
├── dashboard/
│   └── page.tsx       # Renders <DashboardFeature />
├── login/
│   └── page.tsx       # Renders <LoginFeature />
└── layout.tsx         # Root layout
```

### 2. `features/` (Domain Logic & UI)
Contains the core business logic and UI for specific features. Each folder represents a distinct domain or page section.

**Standard Feature Structure:**
```
src/features/
└── [feature-name]/    # e.g., dashboard, auth, classes
    ├── components/    # Components specific to this feature
    │   ├── FeatureMain.tsx
    │   └── FeatureSubComponent.tsx
    ├── hooks/         # Custom hooks for this feature (e.g., useFeatureData)
    ├── services/      # API calls specific to this feature
    └── types/         # TypeScript interfaces/types for this feature
```

**Note**: Components within a feature should only be used within that feature or explicitly exported if meant for shared use (though shared components belong in `components/`).

### 3. `components/` (Shared UI)
Reusable, generic UI components used across multiple features.
- **`ui/`**: Core design system components (shadcn/ui) like `button.tsx`, `card.tsx`, `input.tsx`.
- **`layout/`**: Shared layout components (Header, Sidebar, Footer).
- **`common/`**: Generic components not tied to a specific feature (e.g., `LoadingSpinner`, `ErrorBoundary`).

### 4. `lib/` (Utilities)
Helper functions and shared logic.
- **`utils.ts`**: Common utilities (e.g., `cn` for class merging).
- **`validators.ts`**: Shared Zod schemas or validation logic.
- **`formatters.ts`**: Date/Currency formatting helpers.

### 5. `services/` (Global API)
Global API interactions and configurations.
- **`axiosInstance.ts`**: Central Axios configuration with interceptors and base URL.
- **`apiProvider.ts`**: (Optional) Context or provider for API state if using React Query globally.

### 6. `hooks/` (Global Hooks)
Shared custom hooks used across multiple features (e.g., `useDebounce`, `useMediaQuery`).

---

## Import Aliases
The project uses absolute imports via `@/` which maps to `./src/`.
- `@/components/ui/button` -> `src/components/ui/button.tsx`
- `@/features/dashboard/components` -> `src/features/dashboard/components`
- `@/lib/utils` -> `src/lib/utils.ts`

**Rule**: Always use absolute imports (`@/...`) instead of relative paths (`../../`).
