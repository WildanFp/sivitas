# UI/UX Design Rules

This document defines the strict styling conventions and visual patterns for the application, particularly the Dashboard module.
These rules ensure consistency in layout, component composition, typography, and color usage.

## General Principles (Tailwind CSS)

1.  **Mobile First**: Design for small screens first, then scale up using `md:`, `lg:`, `xl:`.
2.  **Consistent Spacing**: Use the spacing scale (`p-4`, `m-2`, `gap-4`). Avoid arbitrary values (`w-[312px]`) unless absolutely required by design specs.
3.  **Component Encapsulation**: Styles should be scoped to components using `module.css` or Tailwind utility classes.
4.  **Dark Mode Support**: Ensure all colors have dark mode equivalents (e.g., `text-slate-800 dark:text-slate-200`).

## Dashboard Specifics (Ref: `app/dashboard/*`)

### Layout Rules

-   **Container**: Use a main wrapper with `p-6` and `max-w-[1600px] mx-auto`.
-   **Vertical Spacing**: Sections separated by `space-y-4`.
-   **Grid Systems**:
    -   **Stats Row**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4`.
    -   **Content Sections**: Responsive grids with `gap-4`.
        -   Middle (Overview/Calendar): `grid-cols-1 lg:grid-cols-3`.
        -   Bottom (Lists): `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
-   **Alignment**: Standardize card heights (e.g., `min-h-[450px]`) in grids.
-   **Animations**: Entrance animations: `animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out`.

### Component Styling

-   **Card Base**:
    -   `rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden`.
    -   Interactive: `hover:shadow-md transition-all`.
-   **Card Interior**:
    -   **Header**: `p-6 pb-0 flex-row items-center justify-between`.
    -   **Content**: `p-6 flex-1 flex flex-col`.
-   **Headers & Widgets**:
    -   **Icon Container**: `w-10 h-10 rounded-xl flex items-center justify-center shadow-inner`.
        -   Backgrounds: Low opacity variants (`bg-indigo-50`, `bg-yellow-400/10`).
    -   **Titles**: `text-lg font-semibold text-slate-800 tracking-tight`.

### Typography Rules

-   **Primary Data**: `text-xl` to `text-3xl`, `font-black text-slate-800 tracking-tighter`.
-   **Headings**: `text-lg font-semibold text-slate-800 tracking-tight`.
-   **Labels (Caps)**: `text-[10px]` or `text-[11px]`, `font-black`/`font-semibold`, `uppercase tracking-widest text-slate-400`.
-   **Body/Meta**: `text-sm font-semibold text-slate-500` or `text-slate-400`.
-   **Tabular Data**: Use `tabular-nums` for alignment.

### Color & Visual Rules

-   **Backgrounds**:
    -   Primary: `bg-white` (Cards).
    -   Secondary: `bg-slate-50` (Section backgrounds).
-   **Borders**: `slate-100` (Primary), `slate-50` (Divider).
-   **Accents**:
    -   Primary: Indigo (`indigo-600`).
    -   Data: Teal (`teal-400`), Pink (`pink-400`), Red (`red-400`), Green (`green-400`), Yellow (`yellow-400`).
-   **Shadows**: `shadow-sm` (Cards), `shadow-inner` (Icons), `shadow-lg` (Active).

### Spacing & Sizing

-   **Padding**: Standard `p-6`.
-   **Gaps**: Standard `gap-4`. List items `space-y-8`.
-   **Radius**: `rounded-2xl` (Cards), `rounded-xl` (Inner containers).
-   **Icons**: Default size `20` (Lucide).

### Do's & Don'ts

-   **Do**: Use `tracking-tighter` on large numbers.
-   **Do**: Apply `shadow-inner` to icon backgrounds.
-   **Do**: Use patterns (e.g., diagonal hatch) for chart fills.
-   **Don't**: Use `rounded-lg` (standard shadcn) for dashboard cards; enforce `rounded-2xl`.
-   **Don't**: Use heavy borders; keep it light (`slate-100`).
-   **Don't**: Mix slate shades inconsistently.

---
*Note: This document consolidates rules from `rules.md` and extends them for broader application context.*
