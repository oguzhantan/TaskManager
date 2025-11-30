Repository: TaskManager (frontend)

Quick context
- This is a Vite + React + TypeScript single-page frontend (root of this workspace).
- Dev server: `npm run dev` (Vite). Build: `npm run build` (runs `tsc -b` then `vite build`).
- API client: `src/api/axiosClient.ts` — baseURL is `http://localhost:5000/api` (backend expected locally).

Big picture (what code lives where)
- Routing: `src/router/AppRouter.tsx` defines routes used by the app (/, /tasks/:id, /create).
- Pages: `src/pages/*` (TaskList, TaskDetail, CreateTask) contain page-level containers and use services.
- Components: `src/components/*` (TaskCard.tsx, TaskForm.tsx, Navbar.tsx) are presentational and small containers.
- API/service layer: `src/api/axiosClient.ts` provides an axios instance; `src/services/taskService.ts` wraps REST calls (getAll, getById, create, update, delete).

Why this matters for an AI coder
- Prefer changing page behavior inside `src/pages/*` and use `taskService` for server interactions instead of calling axios directly.
- Keep network assumptions in mind: backend runs at `http://localhost:5000` and routes are under `/api`.

Conventions & patterns to follow
- Use the service wrappers in `src/services` for API access. Example: `taskService.getAll()` returns axios promise.
- Forms are implemented with Formik + Yup (dependencies present). Look at `src/components/TaskForm.tsx` for form patterns (validation and submission flow).
- Local/global state: `zustand` is available (listed in package.json) — check existing usage before adding new stores.
- Styling: CSS files are colocated (e.g., `App.css`, `index.css`). Follow existing className patterns.

Developer workflows (commands)
- Install: `npm install`.
- Dev server: `npm run dev` — launches Vite dev server with HMR.
- Build for production: `npm run build` (runs TypeScript build then Vite production build).
- Preview production build locally: `npm run preview`.
- Lint: `npm run lint` (uses ESLint configuration from repo).

Integration points & gotchas
- Backend URL: `src/api/axiosClient.ts` sets baseURL to `http://localhost:5000/api`. When changing endpoints, update that file.
- CORS: backend must allow requests from the dev server origin (Vite default is http://localhost:5173).
- TypeScript project references: repo has `tsconfig.app.json` and `tsconfig.node.json` — builds may rely on these for type-aware linting.

Examples (copy/paste friendly)
- Read tasks in a page:
  - import taskService from "../services/taskService";
  - taskService.getAll().then(res => {/* res.data */});
- Get single task route mapping: `src/router/AppRouter.tsx` uses `Route path="/tasks/:id"` — use react-router's `useParams()` to access `id` in `TaskDetail`.

What NOT to change without checking
- Do not change `axiosClient` baseURL or headers without coordinating with backend setup or tests.
- Avoid global refactors that replace service layer calls with direct axios calls — keep `taskService` as the single integration surface.

Files to inspect first for most tasks
- `src/pages/TaskList.tsx`, `src/pages/TaskDetail.tsx`, `src/pages/CreateTask.tsx`
- `src/components/TaskForm.tsx`, `src/components/TaskCard.tsx`
- `src/api/axiosClient.ts`, `src/services/taskService.ts`, `src/router/AppRouter.tsx`

If you need to add tests or CI hints
- There are no tests in the repo; prefer adding small unit tests for pure logic and integration / e2e tests for API flows.
- CI should run `npm ci`, `npm run lint`, `npm run build` to validate type-check + production build.

When in doubt, ask the developer for:
- Backend base URL and auth/CORS expectations.
- Whether zustand stores exist and the intended global state shape.

Feedback
- If any of the above assumptions are wrong (backend URL, use of Zustand, or form patterns), tell me which parts to update.
