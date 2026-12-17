import { PracticalExercise } from '../types/course';

export const PRACTICAL_EXERCISES: PracticalExercise[] = [
  {
    id: 'ex-1',
    number: 1,
    unit: 1,
    title: 'HTML, CSS & Bootstrap — Registration Portal Layout',
    syllabusFocus: ['UTF-8 charset', 'Forms GET/POST/action', 'password/textarea/checkbox/hidden', 'CSS selector combinations', 'Bootstrap .container vs .container-fluid'],
    objective: 'Build a clean course registration HTML page with character encoding, mark notice, &nbsp; footer spacing, colspan fee table, external CSS child/group selectors, and toggled .container vs .container-fluid layout.',
    acceptanceChecks: [
      'Includes <meta charset="UTF-8">, <input type="hidden">, <input type="password">, <textarea>, and checkboxes',
      'Form uses explicit action and method="post"',
      'External stylesheet uses at least one element+class selector, child combinator (form > div), and grouped selector (h1, h2)'
    ],
    filename: 'register.html',
    starterCode: `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>24IT402 Registration</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <!-- Toggle container <-> container-fluid and inspect breakpoint width -->
  <main class="container py-4">
    <h1>24IT402 Exam Registration</h1>
    <p><mark>Deadline:</mark> Submit lab record before Friday 5:00&nbsp;PM.</p>

    <table class="table table-bordered">
      <thead><tr><th colspan="2">Lab Modules</th></tr></thead>
      <tbody><tr><td>Unit 1–3</td><td>Core Web + Forms</td></tr></tbody>
    </table>

    <form action="/register" method="post" class="reg-form">
      <input type="hidden" name="courseCode" value="24IT402" />
      <div class="mb-3">
        <label>Student Name: <input type="text" name="name" required /></label>
      </div>
      <div class="mb-3">
        <label>Portal PIN: <input type="password" name="pin" required /></label>
      </div>
      <div class="mb-3">
        <label>Lab Notes:<br /><textarea name="notes" rows="3"></textarea></label>
      </div>
      <div class="mb-3">
        <label><input type="checkbox" name="tracks" value="react" /> React Labs</label>
        <label><input type="checkbox" name="tracks" value="ts" /> TypeScript Labs</label>
      </div>
      <button type="submit" class="btn btn-primary">Register Student</button>
    </form>
  </main>
</body>
</html>`
  },
  {
    id: 'ex-2',
    number: 2,
    unit: 1,
    title: 'JavaScript & OOP — Dynamic Lab Inventory DOM App',
    syllabusFocus: ['ES6 Classes & constructors', 'this keyword', '# private encapsulation', 'extends / polymorphism', 'for / continue / switch / ===', 'createElement / DOM manipulation'],
    objective: 'Implement base Item and subclass LabEquipment overriding getDetails(), protect stock with a private #stock field, filter via strict equality & continue, and render removable DOM nodes.',
    acceptanceChecks: [
      'Private #stock rejects negative updates',
      'LabEquipment overrides getDetails() cleanly via super',
      'DOM updates use document.createElement + appendChild + button click removal'
    ],
    filename: 'inventory.js',
    starterCode: `class Item {
  #stock;
  constructor(name, stock) {
    this.name = name;
    this.#stock = stock > 0 ? stock : 0;
  }
  get stock() {
    return this.#stock;
  }
  deduct(qty) {
    if (qty <= 0 || qty > this.#stock) return false;
    this.#stock -= qty;
    return true;
  }
  getDetails() {
    return \`\${this.name} (\${this.#stock} left)\`;
  }
}

class LabEquipment extends Item {
  constructor(name, stock, labRoom) {
    super(name, stock);
    this.labRoom = labRoom;
  }
  getDetails() {
    return \`[\${this.labRoom}] \${super.getDetails()}\`;
  }
}

const catalog = [
  new LabEquipment('Raspberry Pi Kit', 4, 'IT-Lab-2'),
  new Item('Archived Cable', 0),
  new LabEquipment('Router Switch', 2, 'Net-Lab')
];

function renderAvailable(listEl) {
  listEl.innerHTML = '';
  for (let i = 0; i < listEl.length || i < catalog.length; i++) {
    const item = catalog[i];
    if (item.stock === 0) continue; // strict equality + continue
    const li = document.createElement('li');
    li.textContent = item.getDetails();
    listEl.appendChild(li);
  }
}`
  },
  {
    id: 'ex-3',
    number: 3,
    unit: 1,
    title: 'TypeScript + Testing Utility Types — Student Marks Validator',
    syllabusFocus: ['Interfaces & Enums', 'Generic keyof safe property access', 'Discriminated Union narrowing', 'Optional chaining ?.', 'Spread operator', 'Partial / Omit / ReturnType for Jest mocks'],
    objective: 'Build strongly typed TS student validation functions alongside typed mock builders using Utility Types so unit tests stay DRY.',
    acceptanceChecks: [
      'Compiles cleanly under tsc --strict with zero `any` types',
      'Uses `K extends keyof T` safely',
      'Includes makeMockStudent(overrides?: Partial<Student>) test helper'
    ],
    filename: 'marksValidator.ts',
    starterCode: `export enum Role {
  STUDENT = 'STUDENT',
  TA = 'TA'
}

export interface Student {
  id: string;
  name: string;
  role: Role;
  marks: number;
  guardian?: { phone?: string };
}

export type EvalResult =
  | { status: 'pass'; grade: 'O' | 'A' | 'B' }
  | { status: 'fail'; reason: string };

export function pluck<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

export function evaluateStudent(s: Student): EvalResult {
  if (s.marks >= 50) {
    return { status: 'pass', grade: s.marks >= 85 ? 'O' : 'A' };
  }
  return { status: 'fail', reason: 'Below 50% threshold' };
}

export function getGuardianContact(s: Student): string {
  return s.guardian?.phone ?? 'Not provided'; // safe property access
}

// Utility types specifically applied to Unit Testing test fixtures
export type CreateStudentInput = Omit<Student, 'id'>;
export function makeMockStudent(overrides: Partial<Student> = {}): Student {
  return {
    id: '24IT001',
    name: 'Kavin',
    role: Role.STUDENT,
    marks: 88,
    ...overrides
  };
}`
  },
  {
    id: 'ex-4',
    number: 4,
    unit: 2,
    title: 'React Foundations — Student Roster, Status Badges & Login Toggle',
    syllabusFocus: ['Arrow components', 'Props & methods as props', 'useState dynamic updates', 'useEffect cleanup timer', 'Conditional rendering & key filtering'],
    objective: 'Satisfy every Unit 2 Practice item: toggle authenticated login view with basic validation, filter students by role, toggle Present/Absent status badges, and add/remove students cleanly.',
    acceptanceChecks: [
      'Each student row receives stable unique key prop',
      'Status badge renders green Present vs amber Absent conditionally',
      'useEffect clock/timer clears interval on unmount'
    ],
    filename: 'StudentDashboard.tsx',
    starterCode: `import { useState, useEffect } from 'react';

type Student = { id: number; name: string; role: 'Student' | 'TA'; present: boolean };

export const StudentDashboard = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [roleFilter, setRoleFilter] = useState<'All' | 'Student' | 'TA'>('All');
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: 'Ananya', role: 'TA', present: true },
    { id: 2, name: 'Karthik', role: 'Student', present: false }
  ]);

  useEffect(() => {
    const id = setInterval(() => {
      // session heartbeat cleanup demo
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const toggleStatus = (id: number) =>
    setStudents(prev => prev.map(s => (s.id === id ? { ...s, present: !s.present } : s)));

  const visible = students.filter(s => (roleFilter === 'All' ? true : s.role === roleFilter));

  if (!loggedIn) {
    return <button onClick={() => setLoggedIn(true)}>Log In to 24IT402 Roster</button>;
  }

  return (
    <div>
      <button onClick={() => setLoggedIn(false)}>Log Out</button>
      {['All', 'Student', 'TA'].map(r => (
        <button key={r} onClick={() => setRoleFilter(r as typeof roleFilter)}>{r}</button>
      ))}
      <ul>
        {visible.map(s => (
          <li key={s.id}>
            {s.name} ({s.role}) — {s.present ? 'Present' : 'Absent'}
            <button onClick={() => toggleStatus(s.id)}>Toggle</button>
          </li>
        ))}
      </ul>
    </div>
  );
};`
  },
  {
    id: 'ex-5',
    number: 5,
    unit: 3,
    title: 'Forms — Single-State Object, useRef Uncontrolled & react-hook-form',
    syllabusFocus: ['Controlled multiple inputs', 'Single-state-object [e.target.name]', 'Uncontrolled useRef', 'react-hook-form validation'],
    objective: 'Build both a controlled multi-field form stored in one object + an uncontrolled useRef ID lookup, then compare with a react-hook-form validated form.',
    acceptanceChecks: [
      'Controlled form updates single object via computed property [e.target.name]',
      'Uncontrolled input avoids re-render on typing and reads ref.current.value on submit',
      'react-hook-form shows clear field error messages before allowing submit'
    ],
    filename: 'DualProfileForm.tsx',
    starterCode: `import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';

export function DualProfileForm() {
  // 1) Controlled single-state object
  const [form, setForm] = useState({ name: '', email: '', bio: '' });
  const quickIdRef = useRef<HTMLInputElement>(null);

  const handleControlledChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // 2) react-hook-form validation
  const { register, handleSubmit, formState: { errors } } = useForm<{ regNo: string; email: string }>();

  return (
    <div>
      <form onSubmit={e => { e.preventDefault(); alert(quickIdRef.current?.value); }}>
        <input ref={quickIdRef} placeholder="Uncontrolled Roll No" />
        <button type="submit">Read Ref</button>
      </form>

      <input name="name" value={form.name} onChange={handleControlledChange} placeholder="Controlled Name" />
      <textarea name="bio" value={form.bio} onChange={handleControlledChange} />

      <form onSubmit={handleSubmit(data => console.log(data))}>
        <input {...register('email', { required: 'College email required', pattern: /@/ })} />
        {errors.email && <span>{errors.email.message}</span>}
        <button type="submit">Validate & Submit</button>
      </form>
    </div>
  );
}`
  },
  {
    id: 'ex-6',
    number: 6,
    unit: 3,
    title: 'React Router — Nested Layouts, useParams & Private Routes',
    syllabusFocus: ['BrowserRouter / Routes / Route', 'useParams', 'Nested routes & Outlet', 'NavLink', 'PrivateRoute with Navigate replace'],
    objective: 'Wire public course catalog routes, dynamic detail parameters, and an authenticated protected dashboard layout redirecting unauthenticated visitors cleanly.',
    acceptanceChecks: [
      'Dynamic route `/courses/:courseId` reads ID via useParams()',
      'Nested `/dashboard` uses `<Outlet />` inside shared layout',
      'ProtectedRoute redirects guests to `/login` using `<Navigate to="/login" replace />`'
    ],
    filename: 'AppRouter.tsx',
    starterCode: `import { BrowserRouter, Routes, Route, Navigate, Outlet, useParams } from 'react-router-dom';

function ProtectedRoute({ isAuth }: { isAuth: boolean }) {
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
}

function CourseDetail() {
  const { courseId } = useParams();
  return <h2>Course Detail: {courseId}</h2>;
}

export function AppRouter({ isAuth }: { isAuth: boolean }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<div>Login Page</div>} />
        <Route path="/courses/:courseId" element={<CourseDetail />} />
        <Route element={<ProtectedRoute isAuth={isAuth} />}>
          <Route path="/dashboard" element={<div>Dashboard <Outlet /></div>}>
            <Route path="summary" element={<div>Account Summary</div>} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}`
  },
  {
    id: 'ex-7',
    number: 7,
    unit: 3,
    title: 'Axios CRUD + Interceptors + Auth Token & RxJS Stream',
    syllabusFocus: ['Axios GET/POST/PUT/DELETE', 'Request/Response Interceptors', 'Authorization Bearer headers', 'useEffect Account Summary', 'RxJS Observable'],
    objective: 'Configure a shared Axios client that injects JWT Bearer headers automatically, executes full CRUD, and pair with an RxJS Observable cleaned up on unmount.',
    acceptanceChecks: [
      'Request interceptor adds `Authorization: Bearer ...` when token exists',
      'Response interceptor catches 401 status globally',
      'RxJS subscription terminates cleanly inside useEffect return callback'
    ],
    filename: 'apiAndStream.ts',
    starterCode: `import axios from 'axios';
import { Observable } from 'rxjs';

export const api = axios.create({ baseURL: 'http://localhost:3500' });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = \`Bearer \${token}\`;
  return config;
});

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) console.warn('Unauthorized session');
    return Promise.reject(err);
  }
);

export const healthStream$ = new Observable<string>(subscriber => {
  subscriber.next('API online');
  const t = setInterval(() => subscriber.next('Heartbeat OK'), 4000);
  return () => clearInterval(t); // cleanup on unsubscribe()
});`
  },
  {
    id: 'ex-8',
    number: 8,
    unit: 4,
    title: 'Error Boundaries, withBorder HOC & Render Props',
    syllabusFocus: ['Class ErrorBoundary', 'getDerivedStateFromError', 'HOC rules (...props forwarding)', 'HOC vs Render Props'],
    objective: 'Build a class ErrorBoundary catching render crashes without crashing siblings, wrap components with a `withBorder` HOC, and compare against a Render Prop container.',
    acceptanceChecks: [
      'Implements static getDerivedStateFromError() returning { hasError: true }',
      'withBorder spreads incoming props (<WrappedComponent {...props} />)',
      'Siblings outside ErrorBoundary keep rendering normally after a crash'
    ],
    filename: 'ErrorAndHoc.tsx',
    starterCode: `import React from 'react';

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  state = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error) {
    console.error('Captured render error:', error);
  }

  render() {
    if (this.state.hasError) {
      return <div role="alert">Fallback UI: {this.state.message}</div>;
    }
    return this.props.children;
  }
}

export function withBorder<P extends object>(
  Wrapped: React.ComponentType<P>,
  borderColor = '#0b5cad'
) {
  function WithBorder(props: P) {
    return (
      <div style={{ border: \`2px solid \${borderColor}\`, padding: 12, borderRadius: 8 }}>
        <Wrapped {...props} />
      </div>
    );
  }
  WithBorder.displayName = \`WithBorder(\${Wrapped.displayName || Wrapped.name || 'Component'})\`;
  return WithBorder;
}`
  },
  {
    id: 'ex-9',
    number: 9,
    unit: 4,
    title: 'TanStack Query v5 — Cached Notice Feed, Refetch & Invalidation',
    syllabusFocus: ['QueryClientProvider', 'useQuery (v5 object syntax)', 'queryKey & queryFn', 'refetch & invalidateQueries'],
    objective: 'Fetch announcements with useQuery v5, observe automatic caching & manual refetching, and invalidate cached entries on useMutation post.',
    acceptanceChecks: [
      'Uses TanStack Query v5 `{ queryKey, queryFn }` syntax',
      'Manual Refetch button invokes `refetch()`',
      'Successful mutation runs `queryClient.invalidateQueries({ queryKey: ["notices"] })`'
    ],
    filename: 'NoticesQuery.tsx',
    starterCode: `import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './apiAndStream';

export function NoticesQuery() {
  const qc = useQueryClient();
  const { data, isPending, isError, refetch } = useQuery({
    queryKey: ['notices'],
    queryFn: async () => (await api.get('/notices')).data,
    staleTime: 30_000,
    gcTime: 300_000
  });

  const addNotice = useMutation({
    mutationFn: (title: string) => api.post('/notices', { title }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['notices'] })
  });

  if (isPending) return <p>Loading notices...</p>;
  if (isError) return <p>Failed to fetch notices.</p>;

  return (
    <div>
      <button onClick={() => refetch()}>Force Refetch</button>
      <button onClick={() => addNotice.mutate('Lab test tomorrow')}>Post Notice</button>
      <ul>{data?.map((n: any) => <li key={n.id}>{n.title}</li>)}</ul>
    </div>
  );
}`
  },
  {
    id: 'ex-10',
    number: 10,
    unit: 5,
    title: 'Context API (incl. Consumer) & Classic Redux Auth/Counter Reducers + Thunk',
    syllabusFocus: ['createContext / Provider / Context.Consumer', 'Classic Redux createStore / combineReducers', 'Auth reducer & Counter reducer', 'Redux Thunk async'],
    objective: 'Combine ThemeContext (consumed via both useContext and Context.Consumer) with a Classic Redux store housing counterReducer, authReducer, and an async Thunk login action.',
    acceptanceChecks: [
      'Footer reads context using `<ThemeContext.Consumer>` render function',
      'counterReducer handles INCREMENT, DECREMENT, RESET immutably',
      'authReducer handles LOGIN_REQUEST, LOGIN_SUCCESS, LOGIN_FAILURE, LOGOUT via thunk'
    ],
    filename: 'store.ts',
    starterCode: `import { createStore, combineReducers, applyMiddleware } from 'redux';
import { thunk } from 'redux-thunk';

export function counterReducer(state = { count: 0 }, action: { type: string }) {
  switch (action.type) {
    case 'INCREMENT': return { count: state.count + 1 };
    case 'DECREMENT': return { count: Math.max(0, state.count - 1) };
    case 'RESET': return { count: 0 };
    default: return state;
  }
}

const authInit = { user: null as string | null, loading: false, error: null as string | null };
export function authReducer(state = authInit, action: any) {
  switch (action.type) {
    case 'LOGIN_REQUEST': return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS': return { user: action.payload, loading: false, error: null };
    case 'LOGIN_FAILURE': return { user: null, loading: false, error: action.payload };
    case 'LOGOUT': return { ...authInit };
    default: return state;
  }
}

export const loginAsync = (email: string) => async (dispatch: any) => {
  dispatch({ type: 'LOGIN_REQUEST' });
  if (!email.includes('@')) {
    dispatch({ type: 'LOGIN_FAILURE', payload: 'Invalid email' });
    return;
  }
  dispatch({ type: 'LOGIN_SUCCESS', payload: email });
};

export const rootReducer = combineReducers({ counter: counterReducer, auth: authReducer });
export const store = createStore(rootReducer, applyMiddleware(thunk));`
  },
  {
    id: 'ex-11',
    number: 11,
    unit: 5,
    title: 'Jest & React Testing Library — Testing Components & Reducers',
    syllabusFocus: ['describe() grouping', 'Common Jest & jest-dom matchers', 'RTL render & getByRole / getByLabelText', 'Pure reducer unit tests'],
    objective: 'Write unit + component tests validating form error states, button interaction, and pure state transitions of authReducer & counterReducer.',
    acceptanceChecks: [
      'Uses describe() blocks and semantic queries (getByRole / getByLabelText)',
      'Asserts DOM visibility using `expect(...).toBeInTheDocument()`',
      'Asserts authReducer returns expected immutable next state'
    ],
    filename: 'LoginForm.test.tsx',
    starterCode: `import { describe, test, expect } from 'vitest'; // In CRA Jest: globals available automatically
import { render, screen, fireEvent } from '@testing-library/react';
import { authReducer, counterReducer } from './store';

describe('Unit 5 Reducers', () => {
  test('counterReducer increments count', () => {
    const next = counterReducer({ count: 1 }, { type: 'INCREMENT' });
    expect(next.count).toBe(2);
  });

  test('authReducer stores user on LOGIN_SUCCESS', () => {
    const next = authReducer(
      { user: null, loading: true, error: null },
      { type: 'LOGIN_SUCCESS', payload: 'student@college.edu' }
    );
    expect(next.user).toBe('student@college.edu');
    expect(next.loading).toBe(false);
  });
});`
  }
];

export const CAPSTONE_BLUEPRINT = {
  title: '24IT402 Campus Student Portal',
  tagline: 'End-to-End Project Integrating All 5 Units',
  modules: [
    {
      unit: 'Unit 1 — Foundations & TS',
      items: 'Bootstrap `.container` responsive shell, external CSS combinators, strict TypeScript interfaces (`Student`, `Notice`), enums (`Role`), generic helpers, and `Partial<T>` test fixtures.'
    },
    {
      unit: 'Unit 2 — React Core',
      items: 'Filterable Student Directory with Present/Absent status badges, user role pills, add/remove enrollments, and `useEffect` session cleanup.'
    },
    {
      unit: 'Unit 3 — Forms, Router, Axios & RxJS',
      items: 'Validated Login & Enrollment forms (`react-hook-form` + controlled `<textarea>` + `useRef` quick-search), nested `/portal/*` routes with `<Outlet />` & `<ProtectedRoute>`, dynamic `/courses/:id` (`useParams`), Axios instance with JWT Bearer interceptor + full CRUD + Account Summary fetch, and RxJS live notice stream.'
    },
    {
      unit: 'Unit 4 — Resilience, Reusability & Server State',
      items: 'Class-based `ErrorBoundary` isolating dashboard widget crashes, `withBorder` HOC highlighting urgent cards, `React.lazy` + `<Suspense>` on Analytics route, and TanStack Query v5 `useQuery` + `invalidateQueries` for notices.'
    },
    {
      unit: 'Unit 5 — Context, Redux/Thunk & Testing',
      items: '`ThemeContext` consumed via both `useContext` & `<ThemeContext.Consumer>`, Classic Redux store with `authReducer` + `counterReducer` + Redux Thunk async login, and Jest + RTL suite verifying forms, protected navigation redirects, and pure reducer transitions.'
    }
  ]
};
