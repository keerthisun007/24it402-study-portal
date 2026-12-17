import { StudyDayTask } from '../types/course';

export const STUDY_PLAN: StudyDayTask[] = [
  // Week 1
  {
    id: 'w1-d12',
    week: 1,
    dayRange: 'Days 1–2',
    focus: 'HTML Structure, Tags, Forms & Character Encoding',
    watchTasks: [
      'Watch code io HTML Full Course (3jkub2c0kLA, 1:58:38) across two 60-min sittings.',
      'Watch SimpliCode Character Encoding (Zj9iN2xmpOY, 6:04) + Collectiva #11 &nbsp; (IEZGKm0RoRg, 6:20).',
      'Watch IEEE HTML Form Controls (wSxEu4p7qSg, 15:54) + CyberDude #20 Forms (l5_g2_D4N-g, 9:31) + Password/Textarea (_lRbR1jegL8, 76Lsyy5XThc) + hidden #shorts (j9S5zRkshPs).'
    ],
    practiceTask: 'Exercise 1 (Part A): Build a UTF-8 registration form with method="post", action, text/password inputs, textarea, checkboxes, hidden fields, <mark>, &nbsp;, and a colspan timetable.',
    resourceIds: ['u1-html-main', 'u1-html-encoding', 'u1-html-spacing', 'u1-html-forms']
  },
  {
    id: 'w1-d34',
    week: 1,
    dayRange: 'Days 3–4',
    focus: 'CSS Selectors, Fonts, Text Alignment & Bootstrap Containers',
    watchTasks: [
      'Watch code io CSS (l0BTo4VGVVs): 22:30–52:49 (Types/Selectors), 2:14:26–2:46:38 (Text/Fonts), 3:07:10–3:43:36.',
      "Watch Tutor Joe's CSS slice ONLY (8xpEuu0s1A4, 2:04:40–2:27:29) for combinators & grouping selectors.",
      'Watch CyberDude #05 Bootstrap Containers (M-6ey9nK-nc, 10:00).'
    ],
    practiceTask: 'Exercise 1 (Part B): Style the registration page with external CSS, child/group selectors, and contrast .container vs .container-fluid across screen widths.',
    resourceIds: ['u1-css-main', 'u1-css-combinators', 'u1-bootstrap']
  },
  {
    id: 'w1-d56',
    week: 1,
    dayRange: 'Days 5–6',
    focus: 'JavaScript Variables, Operators, Conditionals & Loops',
    watchTasks: [
      'Watch Balachandra JS (toymwoKBtbM) Ch 1 (0:00) through Ch 14 (4:40:31 Scope & Functions).'
    ],
    practiceTask: 'Code CLI/console drills testing === vs ==, ternary, switch grading, and for/while loops with continue skipping invalid entries.',
    resourceIds: ['u1-js-main']
  },
  {
    id: 'w1-d7',
    week: 1,
    dayRange: 'Day 7',
    focus: 'Week 1 Revision & Theory Recall',
    watchTasks: ['Re-skim tricky HTML form attributes & CSS selector specificity notes.'],
    practiceTask: 'Write 5 short exam answers (GET vs POST, .container vs .container-fluid, inline/internal/external CSS precedence, &nbsp;, strict equality).',
    resourceIds: ['u1-html-main', 'u1-css-main', 'u1-bootstrap']
  },

  // Week 2
  {
    id: 'w2-d12',
    week: 2,
    dayRange: 'Days 1–2',
    focus: 'JS DOM Manipulation & OOP Principles',
    watchTasks: [
      'Watch CyberDude DOM targeted episodes (#07, #12, #15–#18, #20, #24) + #81/#82 JavaScript this keyword (ZHNe8gqqCAg, tWDtAXhcAac).',
      'Watch Info Techiezz JS OOPs Part 11 (C9vUdIeqrbo, 36:02) end-to-end.'
    ],
    practiceTask: 'Exercise 2: Build the Dynamic Lab Inventory DOM App using ES6 classes, `#stock` private encapsulation, `extends`/`super`, method overriding, and `document.createElement()`.',
    resourceIds: ['u1-js-dom', 'u1-js-oop']
  },
  {
    id: 'w2-d34',
    week: 2,
    dayRange: 'Days 3–4',
    focus: 'TypeScript Compiler, Types, Interfaces, Enums, Generics & Compatibility',
    watchTasks: [
      'Watch JVL code TypeScript Crash Course (jrFZkfDmq2I, 3:17:08 — skip Closures/Decorators if short on time).',
      'Watch GnanJyo TypeScript Variables & Scope (-fMLYvh_U0k, 30:12).'
    ],
    practiceTask: 'Initialize `tsconfig.json` (`strict: true`), type arrays/enums/interfaces, and compile `.ts` files with `npx tsc`.',
    resourceIds: ['u1-ts-main', 'u1-ts-supplements']
  },
  {
    id: 'w2-d56',
    week: 2,
    dayRange: 'Days 5–6',
    focus: 'TS Narrowing, keyof/typeof, Safe Access, Async/Modules, Spread & Utility Types',
    watchTasks: [
      'Watch tapaScript Narrowing (dHmM4hmbzzQ, 38:27) + selva Optional Chaining (63IUiEHv_H0, 3:54).',
      'Watch PingToPrompt #9 Utility Types & keyof/typeof (vGMUaJKRan8, 14:21) + Nicos Spread (QQZL-LdCqNc, 20:27).',
      'Watch Balachandra Async Callbacks (`5hwdCPRcSMk` 0:00–52:00) + OneStop4All TS Part 4 (`NHbGhtHKU00` 1:23–35:44).'
    ],
    practiceTask: 'Exercise 3: Implement Student Marks Validator using discriminated unions, `K extends keyof T`, `?.`, spread updates, and `Partial`/`Pick`/`ReturnType` test mocks.',
    resourceIds: ['u1-ts-supplements', 'u1-js-main']
  },
  {
    id: 'w2-d7',
    week: 2,
    dayRange: 'Day 7',
    focus: 'Unit 1 Timed Lab Consolidation',
    watchTasks: ['Optional skim of SingleStore TS Jest Mocking (`t8sKU918DDk` `19:26`).'],
    practiceTask: 'Review all Unit 1 Checklist topics and ensure zero unchecked Theory or Lab gaps.',
    resourceIds: ['u1-ts-supplements']
  },

  // Week 3
  {
    id: 'w3-d14',
    week: 3,
    dayRange: 'Days 1–4',
    focus: 'React Core, JSX, Props, State, Effects, Events, Lists & Filtering',
    watchTasks: [
      'Watch code io React (01bEb7R-F4s): `0:00–4:26` (JSX, VDOM, Props, Lists, Filtering, useState, useEffect) + `5:05` (onChange) + `6:04` (Cleanup) + `7:27` (Lifecycle).',
      'Optional: skim Instagram Clone `10:00:29` CRUD operations.'
    ],
    practiceTask: 'Build clean component trees passing handlers as props, dynamic lists with stable `key`s, and `useEffect` cleanup timers.',
    resourceIds: ['u2-react-main']
  },
  {
    id: 'w3-d5',
    week: 3,
    dayRange: 'Day 5',
    focus: 'Class Component Baseline & Immutable State Updates',
    watchTasks: [
      'Watch JVL code React (`EVdh8DCLnA0`) slices: `1:11:51–1:33:48` (Class Components/Props) and `2:29:45–3:13:27` (Class State & Object/Array updates).'
    ],
    practiceTask: 'Write one tiny `class Counter extends React.Component` exercise to prepare for Unit 4 Error Boundaries, then return to functional hooks.',
    resourceIds: ['u2-class-and-arrays']
  },
  {
    id: 'w3-d67',
    week: 3,
    dayRange: 'Days 6–7',
    focus: 'Unit 2 Lab Practice Integration',
    watchTasks: ['Optional: JVL Testing video `2:16–9:58` for login form validation UI ideas.'],
    practiceTask: 'Exercise 4: Build Campus Role & Status Dashboard (Login toggle + validation, Student status badges, Role filter, add/remove students).',
    resourceIds: ['u2-react-main', 'u2-class-and-arrays']
  },

  // Week 4
  {
    id: 'w4-d12',
    week: 4,
    dayRange: 'Days 1–2',
    focus: 'Controlled/Uncontrolled Forms, useRef & react-hook-form',
    watchTasks: [
      'Watch JVL code Forms slice (`EVdh8DCLnA0` `3:30:39–4:22:54`).',
      'Watch Tech with Mathan #8 Controlled vs Uncontrolled (`UEH6hs76aVY`, 22:14) + Tamil Coding Wizard useRef (`82ud9Hzg8t4`, 18:09).',
      'Watch Think Digital RHF (`e84wUqogzAA`, 19:43) + Code Complete RHF (`5B3f4I98kHs` `0:00–18:09`).'
    ],
    practiceTask: 'Exercise 5: Build single-state-object registration form, `useRef` quick-ID uncontrolled lookup, and a RHF validated version.',
    resourceIds: ['u3-controlled-forms', 'u3-useref', 'u3-rhf']
  },
  {
    id: 'w4-d34',
    week: 4,
    dayRange: 'Days 3–4',
    focus: 'React Router Core, Nested Layouts, Dynamic Params & Private Routes',
    watchTasks: [
      "Watch Tutor Joe's React Router (`peancb3Dffc`, 1:09:18).",
      'Watch Tech with Mathan Part 2 (`YJVth2iAps4`, 21:50) for React Router v7 + Protected Routes.'
    ],
    practiceTask: 'Exercise 6: Implement Course Portal routing (`/courses/:courseId`, `<Outlet />`, `<NavLink>`, `<ProtectedRoute>` redirecting via `<Navigate replace />`).',
    resourceIds: ['u3-router']
  },
  {
    id: 'w4-d56',
    week: 4,
    dayRange: 'Days 5–6',
    focus: 'Axios CRUD, Interceptors, Auth Headers & RxJS Observables',
    watchTasks: [
      'Watch Tamil Skillhub Axios (`O7DBVCiqrzU`, 39:09) + Tekcasts Session 30 Interceptors (`rnlIxQCixrk`, 12:22) + JVL Login/User API slices (`zgYd2VlP97g` `1:52:14–2:50:14`) + Dave Gray CRUD (`ZEKBDXGnD4s`).',
      'Watch Code நண்பன் Observable (`IaNGI_3JFP8`, 23:02) + Monsterlessons RxJS (`yJdh1_FbtjU`, 37:41).'
    ],
    practiceTask: 'Exercise 7: Spin up `json-server`, wire Axios `baseURL` + Bearer request interceptor + CRUD + Account Summary `useEffect`, plus a standalone RxJS Observable stream.',
    resourceIds: ['u3-axios', 'u3-rxjs']
  },
  {
    id: 'w4-d7',
    week: 4,
    dayRange: 'Day 7',
    focus: 'Unit 3 Theory Review (Router Versions & Promises vs Observables)',
    watchTasks: ['Compare React Router v5/v6/v7 and Controlled vs Uncontrolled notes inside Version Guide.'],
    practiceTask: 'Write exam comparison charts for Observable vs Promise and Controlled vs Uncontrolled inputs.',
    resourceIds: ['u3-router', 'u3-rxjs']
  },

  // Week 5
  {
    id: 'w5-d12',
    week: 5,
    dayRange: 'Days 1–2',
    focus: 'Error Boundaries, HOCs & Render Props',
    watchTasks: [
      'Watch Tekcasts Error Boundary (`hyedI-Q5aLs`, 13:54) + Code Tamizha (`G6j3mIXiyRY`, 21:56).',
      'Watch Tamil Skillhub HOC (`J8Si-ZfE4RE`, 11:38) + Codevolution #33–37 (HOC Pt 1–3 & Render Props Pt 1–2).'
    ],
    practiceTask: 'Exercise 8: Build class `ErrorBoundary` (`getDerivedStateFromError`), crash-test a widget card, build `withBorder` HOC, and compare with a Render Props version.',
    resourceIds: ['u4-error-boundary', 'u4-hoc-renderprops']
  },
  {
    id: 'w5-d3',
    week: 5,
    dayRange: 'Day 3',
    focus: 'Code Splitting & Route Lazy Loading',
    watchTasks: [
      'Watch Tekcasts Session 31 Lazy Loading (`LV9wRhA0UCs`, 11:05) + Tech with Mathan #17 (`yHb3Xmc0wCg`, 6:21).'
    ],
    practiceTask: 'Inspect network chunk splitting in Chrome DevTools after wrapping a heavy route in `React.lazy()` + `<Suspense>`.',
    resourceIds: ['u4-lazy']
  },
  {
    id: 'w5-d46',
    week: 5,
    dayRange: 'Days 4–6',
    focus: 'React Query / TanStack Query v5 Server State',
    watchTasks: [
      'Watch Anton React Query Ep18 (`jrUxRDHhBEg`, 36:45).',
      'Watch tapaScript TanStack v5 (`Hu1dtgK_CkU` `0:00–36:08`) + PedroTech Refetch (`mqV5OvbyXcM` `11:51`).'
    ],
    practiceTask: 'Exercise 9: Replace manual `useEffect` notice fetch with `useQuery({ queryKey: ["notices"], ... })`, Force Refetch, and `invalidateQueries` on mutation.',
    resourceIds: ['u4-react-query']
  },
  {
    id: 'w5-d7',
    week: 5,
    dayRange: 'Day 7',
    focus: 'Unit 4 Revision & Interactive Lab Audit',
    watchTasks: ['Test the ErrorBoundary & withBorder live sandboxes in this portal!'],
    practiceTask: 'Draft exam answers explaining why Error Boundaries require classes and how `staleTime` differs from `gcTime`.',
    resourceIds: ['u4-error-boundary', 'u4-react-query']
  },

  // Week 6
  {
    id: 'w6-d1',
    week: 6,
    dayRange: 'Day 1',
    focus: 'Context API (Provider, Context.Consumer, useContext, Updating)',
    watchTasks: [
      'Watch UNIQ #09 Context API (`EZfPt9P3eLs`, 24:37 — pay attention to `18:20 Context.Consumer`).',
      'Watch JVL Context 2025 (`fGUjIctl09s`, 59:32).'
    ],
    practiceTask: 'Exercise 10 (Part A): Build `ThemeContext` with both `useContext` and legacy `Context.Consumer`.',
    resourceIds: ['u5-context']
  },
  {
    id: 'w6-d23',
    week: 6,
    dayRange: 'Days 2–3',
    focus: 'Classic Redux Store, Actions, Reducers & Redux Thunk',
    watchTasks: [
      'Watch Tekcasts Classic Redux Sessions 23, 24, 26, 29 (`ozw-1tC769M`, `BBFzDkSe2Ls`, `fzstGt4T6cw`, `NxP1TbPoXnQ`).',
      'Optional after completing Classic Redux: skim JVL RTK (`XUSGOAZh7rg`) to contrast `createSlice` vs switch reducers.'
    ],
    practiceTask: 'Exercise 10 (Part B): Code `counterReducer` + `authReducer` + async Thunk creator wired via `createStore` + `combineReducers` + `applyMiddleware(thunk)`.',
    resourceIds: ['u5-redux']
  },
  {
    id: 'w6-d45',
    week: 6,
    dayRange: 'Days 4–5',
    focus: 'Component Testing with Jest & React Testing Library',
    watchTasks: [
      'Watch JVL code React Testing (`8ODJ2GpXJsY`, 34:27).',
      'Watch Codevolution React Testing `#2, #8, #12, #15, #18, #19`.'
    ],
    practiceTask: 'Exercise 11: Write `describe()` suites testing Login Form validation messages, button clicks, and `authReducer` pure transitions.',
    resourceIds: ['u5-testing']
  },
  {
    id: 'w6-d67',
    week: 6,
    dayRange: 'Days 6–7',
    focus: 'Final Capstone Assembly & Full Mock Revision',
    watchTasks: ['Walk through your entire Unit 1–5 Syllabus Checklist.'],
    practiceTask: 'Build & test the Capstone Project (`24IT402 Campus Student Portal`) integrating RHF, Protected Router, Axios Interceptors, ErrorBoundary, HOC, TanStack Query, Context, Redux+Thunk, and Jest/RTL tests.',
    resourceIds: ['u3-router', 'u3-axios', 'u4-error-boundary', 'u5-redux', 'u5-testing']
  }
];
