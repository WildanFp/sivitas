# Dashboard Styling Rules

## Styling Scope

This guide defines the styling conventions and visual patterns for the Dashboard module (`app/dashboard/*`). It focuses on layout, component composition, typography, and color usage to ensure visual consistency across the student interface.

## Layout Rules

- **Container**: The dashboard uses a main wrapper with `p-6` and a max-width of `max-w-[1600px] mx-auto`.
- **Vertical Spacing**: Sections are separated by `space-y-4`.
- **Grid Systems**:
  - **Stats Row**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4`.
  - **Content Sections**: Use responsive grids with `gap-4`.
    - Middle section (Overview/Calendar): `grid-cols-1 lg:grid-cols-3`.
    - Bottom section (Lists): `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`.
- **Alignment**: Standardized minimum height of `min-h-[450px]` for cards in regular grids to maintain vertical alignment.
- **Animations**: Entrance animations should use `animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out`.

## Component Styling Rules

- **Card Base**:
  - Style: `rounded-2xl border-slate-100 shadow-sm bg-white overflow-hidden`.
  - Interactive: `hover:shadow-md transition-all`.
- **Card Interior**:
  - **Header**: `padding: 6 (p-6 pb-0)`, `flex-row items-center justify-between`.
  - **Content**: `padding: 6 (p-6)`, `flex-1 flex flex-col`.
- **Headers & Widgets**:
  - Icon Container: `w-10 h-10 rounded-xl flex items-center justify-center shadow-inner`. Use low-opacity background variants (e.g., `bg-indigo-50`, `bg-yellow-400/10`).
  - Titles: `text-lg font-semibold text-slate-800 tracking-tight`.

## Typography Rules

- **Primary Data**: `text-xl` to `text-3xl`, `font-black text-slate-800 tracking-tighter`.
- **Headings**: `text-lg font-semibold text-slate-800 tracking-tight`.
- **Labels (Caps)**: `text-[10px]` or `text-[11px]`, `font-black` or `font-semibold`, `uppercase tracking-widest text-slate-400`.
- **Body/Meta**: `text-sm font-semibold text-slate-500` or `text-slate-400`.
- **Tabular Data**: Use `tabular-nums` for time or numeric lists.

## Color & Visual Rules

- **Backgrounds**: Pure white `bg-white` for cards; `bg-slate-50` for secondary backgrounds or region separation.
- **Borders**: Primary border color `slate-100`. Divider color `slate-50`.
- **Primary Accent**: Indigo (`#4f46e5` / `indigo-600`).
- **Data Accents**: Teal (`teal-400`), Pink (`pink-400`), Red (`red-400`), Green (`green-400`), Yellow (`yellow-400`).
- **Shadows**: Use `shadow-sm` for cards, `shadow-inner` for icon blocks, and `shadow-lg` for active/selected states.

## Spacing & Sizing Rules

- **Padding**: Standard container padding is `6` (1.5rem).
- **Gaps**: Standard grid/flex gap is `4` (1rem). List items use `space-y-8`.
- **Radius**: Consistent `rounded-2xl` (16px) for cards; `rounded-xl` (12px) for inner containers like avatars or icon boxes.
- **Icon Sizing**: Default Lucide icon size is `20`.

## Do & Don't (Styling Only)

- **Do**: Use `tracking-tighter` on large numbers to enhance the modern high-density look.
- **Do**: Apply `shadow-inner` to colorful icon backgrounds to create depth.
- **Do**: Use `diagonalHatch` patterns in charts instead of flat fills for a technical aesthetic.
- **Don't**: Use standard shadcn `rounded-lg` for cards; always override with `rounded-2xl`.
- **Don't**: Use heavy borders; stick to `slate-100` or `slate-50`.
- **Don't**: Mix different slate shades for primary borders; consistency with `slate-100` is key.
