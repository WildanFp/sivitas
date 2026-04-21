# API-to-UI Implementation Prompt

```
1. **Project Analysis**
   Analyze and learn the Sivitas App project structure, conventions, and patterns. Reference:
   - Architecture: Feature-based structure (`features/[feature-name]/`)
   - Path aliases: `@/*` mapping to `./src/*`
   - Styling: Tailwind CSS, `cn` utility
   - Documentation: `docs/structure.md`, `docs/style_guide.md`, `docs/ui_rules.md`

2. **Reference Implementation**
   Analyze `@src/app/layanan/beasiswa-reguler` and all related files in the `features/beasiswa-reguler` module. Document and follow the established patterns for:
   - **Data flow**: Page → custom hooks → service → API client
   - **State management**: TanStack Query (`useQuery`, `useMutation`) with `queryKey`, `queryFn`, `staleTime`, `gcTime`
   - **Service layer**: `axiosInstance` + `SERVICE_PATHS`, typed params/responses
   - **Type definitions**: Interfaces in `types/index.ts` for API request/response
   - **Component structure**: Barrel exports, loading/error/empty states, composition
   - **Error handling**: Dedicated error state component, early returns for `isError`
   - **Folder structure**: `features/[feature]/` → `components/`, `hooks/`, `services/`, `types/`

3. **Implementation Request**
   Implement the same patterns for a new feature/component:
   - Follow the same folder structure, naming conventions, and styling
   - Implement service → hook → page/component flow
   - Handle loading, error, and empty states
   - Use TanStack Query for server state and caching
   - Maintain consistency with existing documentation and conventions
```
