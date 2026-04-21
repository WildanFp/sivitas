You are a coding agent working in my repository. Your task is to add a new UI page/section that matches the existing design and coding conventions.

## 0) Project constraints (must follow)
- Framework: Next.js 16 (App Router) with React 19
- Styling: Tailwind CSS v4
- State management / server state: React Query (`@tanstack/react-query`)
- Architecture: Vertical Slice / Feature-Based

## 1) Coding standards (must follow)
- Strict TypeScript: no `any` (use proper `type`/`interface`)
- Use functional components + hooks
- Use absolute imports via `@/` (e.g., `@/components/ui/button`)
- Naming: `PascalCase` for components, `camelCase` for functions/variables
- Keep components clean, compact, and focused; extract logic into custom hooks when appropriate

## 2) Project familiarization (required)
- Scan and understand the project structure and existing patterns.
- Use these references as the source of truth for layout, UI “vibes”, component structure, and styling:
  - src/app/dashboard/
  - src/app/classes/
  - src/app/ko-asistensi/
  - src/app/components-ui/
  - plus any related shared components/styles/hooks used by those areas.

## 3) Goal
Create a new page that feels consistent with the references (same vibe, spacing, typography, color usage, components, and interaction patterns).

## 4) Design autonomy (allowed + encouraged)
- You are allowed to analyze the references and decide which components/patterns are the best fit for this new page (e.g., cards vs table, filters, search, tabs, empty states, pagination).
- If an equivalent component already exists in the references, reuse it.
- If a needed component does not exist, you are allowed to design and create a new component based on your analysis.
  - The new component must match the reference “vibe” (spacing scale, typography, radius, shadows, hover states, colors).
  - Keep it professional, clean, and compact (avoid over-engineering and excessive props).
  - Follow the repo’s file structure, naming conventions, and TypeScript standards.

## 5) Page details
- Route/page location to create: src/app/[PUT-ROUTE-HERE]/page.tsx
- Page name/title: [PUT TITLE HERE]
- Primary purpose: [1–2 sentences]
- Sections/components to include (you may refine/improve this list if it helps UX and still fits the goal):
  - [Section A]
  - [Section B]
  - [Section C]

## 6) Data requirements (important)
- Implement at least 20 dummy records as hardcoded data (no API call required for now).
- Dummy data must be realistic and aligned with the page domain (names, dates, statuses, categories, etc.).
- Prefer placing dummy data in a dedicated constant (e.g., `const DUMMY_ITEMS = [...] as const`) near the top of the page, or extracting it to a small local module if that matches existing repo patterns.
- Render the page using this dummy data using the same UI pattern as the reference pages (grid/table/cards).

## 7) Acceptance criteria
- The new page visually and structurally matches the reference pages.
- Includes 20+ hardcoded dummy data items and renders them.
- Any new components match the existing design language and code patterns.
- No TypeScript errors and no new lint issues in modified files.

## 8) Output
- List exactly which files you created/changed.
- Briefly explain the key UI decisions and how they align with the reference styles/patterns.