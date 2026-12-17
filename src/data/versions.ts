import { VersionMigrationItem } from '../types/course';

export const VERSION_MIGRATIONS: VersionMigrationItem[] = [
  {
    id: 'vm-router',
    area: 'React Router (v5 → v6 → v7)',
    verifiedInCourses: 'Tekcasts (react-router-dom ^5.2.0) · JVL & Tutor Joe (v6, ^6.18.0) · Tech with Mathan (react-router ^7.0.2)',
    comparisons: [
      {
        versionLabel: 'v5 (Legacy — e.g. Tekcasts)',
        packageSpec: 'react-router-dom@^5.2.0',
        keySyntax: [
          '<Switch><Route path="/courses/:id" component={CourseDetail} /></Switch>',
          'const history = useHistory(); history.push("/dashboard");',
          '<Redirect to="/login" />'
        ],
        examNote: 'Recognize <Switch>, component prop, and useHistory() if older question banks reference them.'
      },
      {
        versionLabel: 'v6 (Most Current Labs)',
        packageSpec: 'react-router-dom@^6.18.0',
        keySyntax: [
          '<Routes><Route path="/courses/:id" element={<CourseDetail />} /></Routes>',
          'const navigate = useNavigate(); navigate("/dashboard");',
          '<Navigate to="/login" replace /> & <Outlet /> for nested/private routes'
        ],
        examNote: 'Primary exam/lab standard: exact matching by default, element={...} prop, and Outlet layouts.'
      },
      {
        versionLabel: 'v7 (Latest — Mathan Part 2)',
        packageSpec: 'react-router@^7.0.2',
        keySyntax: [
          "import { BrowserRouter, Routes, Route, useParams } from 'react-router';",
          'Declarative <BrowserRouter> API remains identical to v6.'
        ],
        examNote: 'Imports consolidated directly from `react-router` instead of `react-router-dom`.'
      }
    ],
    watchOut: 'When writing PrivateRoute in v6/v7, render `<Outlet />` (or `children`) when authenticated and `<Navigate to="/login" replace />` otherwise.'
  },
  {
    id: 'vm-query',
    area: 'React Query / TanStack Query (v3 → v5)',
    verifiedInCourses: 'tapaScript 2026 repo (@tanstack/react-query ^5.101.2, React ^19.2.7) · older repos use react-query@^3',
    comparisons: [
      {
        versionLabel: 'v3 (Classic React Query)',
        packageSpec: 'react-query@^3.x',
        keySyntax: [
          "import { useQuery, QueryClientProvider } from 'react-query';",
          "useQuery('notices', fetchNotices, { cacheTime: 300000 })",
          "queryClient.invalidateQueries('notices')"
        ],
        examNote: 'Accepted string keys and positional arguments.'
      },
      {
        versionLabel: 'v5 (Modern TanStack Query)',
        packageSpec: '@tanstack/react-query@^5.x',
        keySyntax: [
          "import { useQuery, QueryClientProvider } from '@tanstack/react-query';",
          "useQuery({ queryKey: ['notices'], queryFn: fetchNotices, gcTime: 300000 })",
          "queryClient.invalidateQueries({ queryKey: ['notices'] })"
        ],
        examNote: 'Positional arguments removed: single options object required; `cacheTime` renamed to `gcTime`; initial fetch flag is `isPending`.'
      }
    ],
    watchOut: 'Always use `{ queryKey: [...], queryFn: ... }` when coding on newly installed `@tanstack/react-query` v5 projects.'
  },
  {
    id: 'vm-redux',
    area: 'Classic Redux + Thunk (Syllabus) vs. Redux Toolkit (RTK)',
    verifiedInCourses: 'Tekcasts (redux ^4.1.0, redux-thunk ^2.3.0, react-redux ^7.2.4) · Codevolution (redux ^4.0.4) · JVL RTK (@reduxjs/toolkit ^1.9.7)',
    comparisons: [
      {
        versionLabel: 'Classic Redux + Thunk (24IT402 Syllabus Core)',
        packageSpec: 'redux@^4.1.0 + react-redux + redux-thunk',
        keySyntax: [
          'const store = createStore(rootReducer, applyMiddleware(thunk));',
          'Switch-case pure reducer returning new object: return { ...state, count: state.count + 1 };',
          'Manual action type constants & thunk creator: (dispatch) => { ... }'
        ],
        examNote: 'Directly required by Unit 5! Practice `createStore`, `combineReducers`, manual actions, and thunk functions explicitly.'
      },
      {
        versionLabel: 'Redux Toolkit (Modern Production Standard)',
        packageSpec: '@reduxjs/toolkit@^1.9.7 + react-redux@^8',
        keySyntax: [
          'const store = configureStore({ reducer: { counter: counterReducer } }); // includes thunk automatically',
          'createSlice({ name: "counter", initialState, reducers: { increment: (s) => { s.value += 1; } } })',
          'createAsyncThunk("auth/login", async (creds) => api.post("/login", creds))'
        ],
        examNote: 'Replaces switch boilerplate using Immer + bundles thunk by default. In redux@5, `createStore` is aliased as `legacy_createStore` solely to encourage RTK.'
      }
    ],
    watchOut: 'If you watch JVL code (XUSGOAZh7rg), remember it teaches RTK `configureStore`/`createSlice`; watch Tekcasts Sessions 23–29 first for exam theory and manual reducers.'
  },
  {
    id: 'vm-testing',
    area: 'Testing Stack (CRA + Jest + RTL vs. Vite + Vitest)',
    verifiedInCourses: 'JVL code (react-scripts 5.0.1, RTL ^13.4.0, user-event ^13.5.0) · Codevolution (RTL ^13.0.0, user-event ^14.3.0)',
    comparisons: [
      {
        versionLabel: 'Create React App + Jest (Syllabus Default)',
        packageSpec: 'react-scripts@5.0.1 + @testing-library/react + jest-dom',
        keySyntax: [
          'Runs Jest automatically via `npm test` with global describe/it/expect.',
          'user-event v13: `userEvent.type(input, "abc")` (sync) vs v14: `const u = userEvent.setup(); await u.type(...)` (async).'
        ],
        examNote: 'Watch `@testing-library/user-event` version differences so click/type calls never silently miss state updates.'
      },
      {
        versionLabel: 'Vite + Vitest + RTL (Optional Modern Context)',
        packageSpec: 'vite + vitest + jsdom + @testing-library/react',
        keySyntax: [
          'Same RTL APIs (`render`, `screen`, `getByRole`, `expect().toBeInTheDocument()`).',
          'Uses Vitest runner (`vi.fn()`) instead of Jest (`jest.fn()`).'
        ],
        examNote: 'Note: Separate from syllabus! Use CRA for Jest lab alignment, or note the `jest.fn()` vs `vi.fn()` difference in Vite.'
      }
    ],
    watchOut: 'Prefer `screen.getByRole("button", { name: /login/i })` over `getByTestId` so tests reflect accessible semantics.'
  },
  {
    id: 'vm-rxjs',
    area: 'RxJS Standalone vs. Angular Context',
    verifiedInCourses: 'Code நண்பன் (IaNGI_3JFP8 inside Angular) · Monsterlessons Academy (yJdh1_FbtjU standalone rxjs)',
    comparisons: [
      {
        versionLabel: 'Inside Angular Tutorials',
        packageSpec: '@angular/core + rxjs',
        keySyntax: ['Creates Observables inside ngOnInit() with Angular DI wrapper code.'],
        examNote: 'Ignore Angular decorators when revising RxJS for 24IT402; focus purely on subscribe/next/unsubscribe.'
      },
      {
        versionLabel: 'Standalone RxJS (React / TypeScript Labs)',
        packageSpec: 'rxjs@^7.x',
        keySyntax: [
          "import { Observable, of, from } from 'rxjs';",
          'const sub = obs$.subscribe({ next: v => ..., error: e => ..., complete: () => ... }); return () => sub.unsubscribe();'
        ],
        examNote: 'Always clean up RxJS subscriptions inside `useEffect` return cleanup functions in React!'
      }
    ],
    watchOut: 'Promises resolve once eagerly; Observables emit zero, one, or many values lazily on `subscribe()` and can be cancelled via `unsubscribe()`.'
  }
];

export const EXTRA_PREREQS: { title: string; role: string; skipNote: string }[] = [
  {
    title: 'Tooling Setup (Node.js, VS Code, Vite / CRA, json-server, DevTools)',
    role: 'Required local environment before coding Unit 1 TS and Unit 2–5 React labs.',
    skipNote: 'Install LTS Node.js (`node -v`), Chrome React/Redux DevTools extensions, and `npx json-server db.json --port 3500` for mock APIs.'
  },
  {
    title: 'Styling Libraries Seen in Repos (Tailwind CSS, Chakra UI, Styled Components)',
    role: 'Used for visuals inside Mathan, Think Digital, UNIQ, and tapaScript demo repositories.',
    skipNote: 'Optional for 24IT402! Your verified CSS syllabus is vanilla CSS selectors/fonts + Bootstrap `.container`/`.container-fluid`.'
  },
  {
    title: 'TS Decorators, Closures & Deep Backend Patterns',
    role: 'Taught late inside JVL TS (1:45:51, 2:59:33) and OneStop4All QA series.',
    skipNote: 'Not in Unit 1 TypeScript syllabus; prioritize interfaces, generics, narrowing, keyof/typeof, utility types, spread, modules, and async.'
  },
  {
    title: 'React Ecosystem Extras (Zod, TanStack Router, Redux Saga, Reselect, Redux Toolkit)',
    role: 'Modern/adjacent production patterns appearing inside Code Complete, tapaScript, Tekcasts, and JVL Redux videos.',
    skipNote: 'Treat Redux Toolkit as post-syllabus comparison context after mastering Classic Redux `createStore`, switch reducers, and Redux Thunk.'
  }
];
