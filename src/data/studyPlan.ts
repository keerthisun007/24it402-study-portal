import { StudyDayTask } from '../types/course';

export const STUDY_PLAN: StudyDayTask[] = [
  // WEEK 1
  {
    id: 'w1-d12',
    week: 1,
    dayRange: 'Days 1–2',
    focus: 'HTML Core, Encoding, Spacing & Forms',
    watchLinks: [
      { label: 'HTML Full Course', channel: 'code io', language: 'Tamil', duration: '1:58:38', url: 'https://www.youtube.com/watch?v=3jkub2c0kLA' },
      { label: 'Character Encoding', channel: 'SimpliCode', language: 'English', duration: '6:04', url: 'https://www.youtube.com/watch?v=Zj9iN2xmpOY' },
      { label: '&nbsp; & Line Breaks', channel: 'Collectiva', language: 'Tamil', duration: '6:20', url: 'https://www.youtube.com/watch?v=IEZGKm0RoRg' },
      { label: 'GET/POST & Forms', channel: 'CyberDude', language: 'Tamil', duration: '9:31', url: 'https://www.youtube.com/watch?v=l5_g2_D4N-g' },
      { label: 'Checkbox Input (DOM)', channel: 'CyberDude', language: 'Tamil', duration: '12:33', url: 'https://www.youtube.com/watch?v=JbaF1wJylbA' },
      { label: 'Password Input', channel: 'Tamil Dev', language: 'Tamil', duration: '1:48', url: 'https://www.youtube.com/watch?v=_lRbR1jegL8' },
      { label: 'Textarea Field', channel: 'Tamil Dev', language: 'Tamil', duration: '3:26', url: 'https://www.youtube.com/watch?v=76Lsyy5XThc' },
      { label: 'Hidden Input Field', channel: 'Prog4Beg', language: 'English', duration: '4:36', url: 'https://www.youtube.com/watch?v=SSUgEuSVRjo' }
    ],
    watchTasks: ['HTML structure, headings, tables, mark, encoding, &nbsp;, and form inputs'],
    practiceTask: 'Code Exercise 1 (Part A): Registration page with method="post", action, password, textarea, checkboxes & hidden input.',
    exerciseNumber: 1,
    resourceIds: ['u1-html-main', 'u1-html-encoding', 'u1-html-spacing', 'u1-html-forms']
  },
  {
    id: 'w1-d34',
    week: 1,
    dayRange: 'Days 3–4',
    focus: 'CSS Selectors, Fonts & Bootstrap Containers',
    watchLinks: [
      { label: 'CSS Course (Start @ 22:55)', channel: 'code io', language: 'Tamil', duration: '3:43:36', url: 'https://www.youtube.com/watch?v=l0BTo4VGVVs&t=1375s' },
      { label: 'Combinators Slice (2:04:40)', channel: "Tutor Joe's", language: 'Tamil', duration: '~23m', url: 'https://www.youtube.com/watch?v=8xpEuu0s1A4&t=7480s' },
      { label: 'Bootstrap Containers', channel: 'CyberDude', language: 'Tamil', duration: '10:00', url: 'https://www.youtube.com/watch?v=M-6ey9nK-nc' }
    ],
    watchTasks: ['Inline/Internal/External CSS, selectors, text alignment, fonts & .container / .container-fluid'],
    practiceTask: 'Code Exercise 1 (Part B): External CSS with child/group selectors + toggle .container vs .container-fluid.',
    exerciseNumber: 1,
    resourceIds: ['u1-css-main', 'u1-css-combinators', 'u1-bootstrap']
  },
  {
    id: 'w1-d56',
    week: 1,
    dayRange: 'Days 5–6',
    focus: 'JavaScript Syntax, Operators, Conditions & Loops',
    watchLinks: [
      { label: 'JS Basics (Ch 1–14)', channel: 'Balachandra', language: 'Tamil', duration: 'First 4h40m', url: 'https://www.youtube.com/watch?v=toymwoKBtbM' },
      { label: 'ES6 Arrow Functions', channel: 'CyberDude', language: 'Tamil', duration: '24:31', url: 'https://www.youtube.com/watch?v=WvyPf0-gIqU' }
    ],
    watchTasks: ['Variables, strict equality ===, if-else, switch, for/while/continue loops & scope'],
    practiceTask: 'Practice === vs ==, switch grade calculator, and for/while loops with continue.',
    resourceIds: ['u1-js-main']
  },
  {
    id: 'w1-d7',
    week: 1,
    dayRange: 'Day 7',
    focus: 'Week 1 Revision & Theory Questions',
    watchLinks: [
      { label: 'HTML Review', channel: 'code io', language: 'Tamil', duration: 'Review', url: 'https://www.youtube.com/watch?v=3jkub2c0kLA' },
      { label: 'CSS Review', channel: 'code io', language: 'Tamil', duration: 'Review', url: 'https://www.youtube.com/watch?v=l0BTo4VGVVs' }
    ],
    watchTasks: ['Re-check HTML form controls & CSS selector specificity'],
    practiceTask: 'Write short exam answers: GET vs POST, .container vs .container-fluid, CSS precedence, === vs ==.',
    resourceIds: ['u1-html-main', 'u1-css-main', 'u1-bootstrap']
  },

  // WEEK 2
  {
    id: 'w2-d12',
    week: 2,
    dayRange: 'Days 1–2',
    focus: 'JS DOM Manipulation, this & OOP',
    watchLinks: [
      { label: 'DOM querySelector', channel: 'CyberDude', language: 'Tamil', duration: '9:37', url: 'https://www.youtube.com/watch?v=H1MSkS_mAPk' },
      { label: 'createElement()', channel: 'CyberDude', language: 'Tamil', duration: '34:35', url: 'https://www.youtube.com/watch?v=lT1S6yUacgQ' },
      { label: 'innerHTML vs createElement', channel: 'CyberDude', language: 'Tamil', duration: '8:22', url: 'https://www.youtube.com/watch?v=bax6ny-NRA8' },
      { label: "JS 'this' keyword", channel: 'CyberDude', language: 'Tamil', duration: '13:15', url: 'https://www.youtube.com/watch?v=ZHNe8gqqCAg' },
      { label: 'OOP Classes & Inheritance', channel: 'Logic First', language: 'Tamil', duration: '41:46', url: 'https://www.youtube.com/watch?v=k-U1kvjCNIE' },
      { label: 'OOP 4 Pillars Project', channel: 'CyberDude', language: 'Tamil', duration: '1:15:04', url: 'https://www.youtube.com/watch?v=dWO68DJdxj0' }
    ],
    watchTasks: ['DOM create/update/remove, this binding, classes, inheritance, # private fields & overriding'],
    practiceTask: 'Code Exercise 2: Lab Inventory app using OOP classes, #stock, extends/super & createElement().',
    exerciseNumber: 2,
    resourceIds: ['u1-js-dom', 'u1-js-oop']
  },
  {
    id: 'w2-d34',
    week: 2,
    dayRange: 'Days 3–4',
    focus: 'TypeScript Core, Functions, Enums & Interfaces',
    watchLinks: [
      { label: 'TypeScript 3h Crash Course', channel: 'JVL code', language: 'Tamil', duration: '3:17:08', url: 'https://www.youtube.com/watch?v=jrFZkfDmq2I' },
      { label: 'Scope (var/let/const)', channel: 'Dave Gray', language: 'English', duration: '16:20', url: 'https://www.youtube.com/watch?v=_E96W6ivHng' }
    ],
    watchTasks: ['Compiler setup, static types, duck typing (compatibility), enums, interfaces & generics'],
    practiceTask: 'Compile strict .ts interfaces, enums, and generic functions with `npx tsc --strict`.',
    resourceIds: ['u1-ts-main', 'u1-ts-supplements']
  },
  {
    id: 'w2-d56',
    week: 2,
    dayRange: 'Days 5–6',
    focus: 'TS Narrowing, keyof/typeof, Async, Spread & Utility Types',
    watchLinks: [
      { label: '6 Type Narrowing Techniques', channel: 'tapaScript', language: 'English', duration: '38:27', url: 'https://www.youtube.com/watch?v=dHmM4hmbzzQ' },
      { label: 'Index Signatures & keyof', channel: 'Dave Gray', language: 'English', duration: '20:33', url: 'https://www.youtube.com/watch?v=2eAqXLi8q70&t=820s' },
      { label: 'Utility Types (Partial/Pick/Omit)', channel: 'Dave Gray', language: 'English', duration: '25:11', url: 'https://www.youtube.com/watch?v=YN4RoihmVKM' },
      { label: 'Optional Chaining (?.)', channel: 'selva tutorials', language: 'Tamil', duration: '3:54', url: 'https://www.youtube.com/watch?v=63IUiEHv_H0' },
      { label: 'Async Code in TypeScript', channel: 'Jack Herrington', language: 'English', duration: '38:48', url: 'https://www.youtube.com/watch?v=VcOMq3LQtBU' },
      { label: 'TS #14: ES Modules', channel: 'Net Ninja', language: 'English', duration: '6:37', url: 'https://www.youtube.com/watch?v=EpOPR03z4Vw' },
      { label: 'Spread Operator in Tamil', channel: 'CyberDude', language: 'Tamil', duration: '21:28', url: 'https://www.youtube.com/watch?v=ufOgldNVW0Q' }
    ],
    watchTasks: ['Narrowing guards, keyof/typeof, ?. access, async/modules, spread & Partial/Pick/Omit'],
    practiceTask: 'Code Exercise 3: Student Marks Validator + Partial<Student> unit-test fixture helper.',
    exerciseNumber: 3,
    resourceIds: ['u1-ts-supplements', 'u1-js-main']
  },
  {
    id: 'w2-d7',
    week: 2,
    dayRange: 'Day 7',
    focus: 'Unit 1 Checkpoint & TS Mocking',
    watchLinks: [
      { label: 'Mocking in TS with Jest (@ 19:26)', channel: 'SingleStore', language: 'English', duration: '42:13', url: 'https://www.youtube.com/watch?v=t8sKU918DDk&t=1166s' }
    ],
    watchTasks: ['Optional: TS Jest mock objects + review Unit 1 syllabus'],
    practiceTask: 'Check off every Unit 1 item in Start & Units before starting React.',
    resourceIds: ['u1-ts-supplements']
  },

  // WEEK 3
  {
    id: 'w3-d14',
    week: 3,
    dayRange: 'Days 1–4',
    focus: 'React Core, JSX, Props, useState, useEffect & Lists',
    watchLinks: [
      { label: 'React Full Course (0:00–4:26)', channel: 'code io', language: 'Tamil', duration: '4.5h core', url: 'https://www.youtube.com/watch?v=01bEb7R-F4s' },
      { label: 'onChange & Cleanup (5:05 & 6:04)', channel: 'code io', language: 'Tamil', duration: 'Chapters', url: 'https://www.youtube.com/watch?v=01bEb7R-F4s&t=18314s' },
      { label: 'Lifecycle (7:27:35)', channel: 'code io', language: 'Tamil', duration: 'Chapter', url: 'https://www.youtube.com/watch?v=01bEb7R-F4s&t=26855s' }
    ],
    watchTasks: ['Virtual DOM, JSX, props, state, events, useEffect cleanup & array map/filter with keys'],
    practiceTask: 'Build reusable cards, event handlers as props, filtered lists & cleanup timers.',
    resourceIds: ['u2-react-main']
  },
  {
    id: 'w3-d5',
    week: 3,
    dayRange: 'Day 5',
    focus: 'Class Component Prep (Error Boundaries) + Array Updates',
    watchLinks: [
      { label: 'Class Component (@ 1:11:51)', channel: 'JVL code', language: 'Tamil', duration: '~45m slices', url: 'https://www.youtube.com/watch?v=EVdh8DCLnA0&t=4311s' },
      { label: 'Array State Updates (@ 3:01:45)', channel: 'JVL code', language: 'Tamil', duration: '12m slice', url: 'https://www.youtube.com/watch?v=EVdh8DCLnA0&t=10905s' }
    ],
    watchTasks: ['Understand class React.Component syntax needed for Unit 4 Error Boundaries'],
    practiceTask: 'Code one tiny class component + immutable array add/remove buttons.',
    resourceIds: ['u2-class-and-arrays']
  },
  {
    id: 'w3-d67',
    week: 3,
    dayRange: 'Days 6–7',
    focus: 'Unit 2 Lab Practice (Login, Roles & Status Badges)',
    watchLinks: [
      { label: 'Login Form & Validation', channel: 'goCoder', language: 'Tamil', duration: '18:42', url: 'https://www.youtube.com/watch?v=xpHI4q9_MQQ' }
    ],
    watchTasks: ['Login toggle + conditional rendering for student roles and status badges'],
    practiceTask: 'Code Exercise 4: Campus Role & Status Dashboard (Login toggle, Role filter, Present/Absent badges).',
    exerciseNumber: 4,
    resourceIds: ['u2-react-main', 'u2-class-and-arrays']
  },

  // WEEK 4
  {
    id: 'w4-d12',
    week: 4,
    dayRange: 'Days 1–2',
    focus: 'Controlled/Uncontrolled Forms, useRef & react-hook-form',
    watchLinks: [
      { label: 'Single-State Forms (@ 3:30:39)', channel: 'JVL code', language: 'Tamil', duration: '52m slice', url: 'https://www.youtube.com/watch?v=EVdh8DCLnA0&t=12639s' },
      { label: 'Controlled vs Uncontrolled', channel: 'Tech with Mathan', language: 'Tamil', duration: '22:14', url: 'https://www.youtube.com/watch?v=UEH6hs76aVY' },
      { label: 'useRef Hook Examples', channel: 'Tamil Coding Wizard', language: 'Tamil', duration: '18:09', url: 'https://www.youtube.com/watch?v=82ud9Hzg8t4' },
      { label: 'React Hook Form (Tamil)', channel: 'Think Digital', language: 'Tamil', duration: '19:43', url: 'https://www.youtube.com/watch?v=e84wUqogzAA' }
    ],
    watchTasks: ['Multi-input [e.target.name], useRef DOM reads & react-hook-form validation'],
    practiceTask: 'Code Exercise 5: Compare controlled state form, useRef ID reader & RHF validation.',
    exerciseNumber: 5,
    resourceIds: ['u3-controlled-forms', 'u3-useref', 'u3-rhf']
  },
  {
    id: 'w4-d34',
    week: 4,
    dayRange: 'Days 3–4',
    focus: 'React Router (Params, Nested & Private Routes)',
    watchLinks: [
      { label: 'React Router Complete Course', channel: "Tutor Joe's", language: 'Tamil', duration: '1:09:18', url: 'https://www.youtube.com/watch?v=peancb3Dffc' },
      { label: 'Protected Routes (#15)', channel: 'Codevolution', language: 'English', duration: '19:46', url: 'https://www.youtube.com/watch?v=X8eAbu1RWZ4' },
      { label: 'Block Protected Access (@ 2:50:14)', channel: 'JVL code', language: 'Tamil', duration: '8m slice', url: 'https://www.youtube.com/watch?v=zgYd2VlP97g&t=10214s' }
    ],
    watchTasks: ['BrowserRouter, Routes, NavLink, useParams, Outlet nested routes & PrivateRoute'],
    practiceTask: 'Code Exercise 6: Multi-page router with `/courses/:courseId` and `<Navigate to="/login" />`.',
    exerciseNumber: 6,
    resourceIds: ['u3-router']
  },
  {
    id: 'w4-d56',
    week: 4,
    dayRange: 'Days 5–6',
    focus: 'Axios CRUD, Interceptors, Account Summary & RxJS',
    watchLinks: [
      { label: 'Mastering Axios & Auth', channel: 'Tamil Skillhub', language: 'Tamil', duration: '39:09', url: 'https://www.youtube.com/watch?v=O7DBVCiqrzU' },
      { label: 'Axios Interceptors (Session 30)', channel: 'Tekcasts', language: 'Tamil', duration: '12:22', url: 'https://www.youtube.com/watch?v=rnlIxQCixrk' },
      { label: 'Login & User Details API (@ 1:52:14)', channel: 'JVL code', language: 'Tamil', duration: 'Key chapters', url: 'https://www.youtube.com/watch?v=zgYd2VlP97g&t=6734s' },
      { label: 'Axios Full CRUD', channel: 'Dave Gray', language: 'English', duration: '38:31', url: 'https://www.youtube.com/watch?v=ZEKBDXGnD4s' },
      { label: 'RxJS Crash Course', channel: 'Monsterlessons', language: 'English', duration: '37:41', url: 'https://www.youtube.com/watch?v=yJdh1_FbtjU' }
    ],
    watchTasks: ['Axios Bearer interceptor, GET/POST/PUT/DELETE, Account Summary & RxJS Observable vs Promise'],
    practiceTask: 'Code Exercise 7: Wire Axios interceptors + CRUD with json-server & a standalone RxJS Observable.',
    exerciseNumber: 7,
    resourceIds: ['u3-axios', 'u3-rxjs']
  },
  {
    id: 'w4-d7',
    week: 4,
    dayRange: 'Day 7',
    focus: 'Unit 3 Theory Review',
    watchLinks: [
      { label: 'RxJS Observable (Tamil Intro)', channel: 'Code நண்பன்', language: 'Tamil', duration: '23:02', url: 'https://www.youtube.com/watch?v=IaNGI_3JFP8' }
    ],
    watchTasks: ['Review Router v5/v6/v7 & Observable vs Promise cheatsheet'],
    practiceTask: 'Write comparison notes: Controlled vs Uncontrolled inputs; Promise vs Observable.',
    resourceIds: ['u3-router', 'u3-rxjs']
  },

  // WEEK 5
  {
    id: 'w5-d12',
    week: 5,
    dayRange: 'Days 1–2',
    focus: 'Error Boundaries, HOCs & Render Props',
    watchLinks: [
      { label: 'Error Boundary (Session 20)', channel: 'Tekcasts', language: 'Tamil', duration: '13:54', url: 'https://www.youtube.com/watch?v=hyedI-Q5aLs' },
      { label: 'Error Boundary Limits', channel: 'Code Tamizha', language: 'Tamil', duration: '21:56', url: 'https://www.youtube.com/watch?v=G6j3mIXiyRY' },
      { label: 'HOC Basics (Tamil)', channel: 'Tamil Skillhub', language: 'Tamil', duration: '11:38', url: 'https://www.youtube.com/watch?v=J8Si-ZfE4RE' },
      { label: 'HOC Rules & Render Props (#33–37)', channel: 'Codevolution', language: 'English', duration: '~39m total', url: 'https://www.youtube.com/watch?v=B6aNv8nkUSw' }
    ],
    watchTasks: ['Class getDerivedStateFromError fallback UI, HOC prop spreading & HOC vs Render Props'],
    practiceTask: 'Code Exercise 8: Crash-safe `ErrorBoundary` + `withBorder` HOC + Render Props demo.',
    exerciseNumber: 8,
    resourceIds: ['u4-error-boundary', 'u4-hoc-renderprops']
  },
  {
    id: 'w5-d3',
    week: 5,
    dayRange: 'Day 3',
    focus: 'Performance Intro, Code Splitting & Lazy Loading',
    watchLinks: [
      { label: 'Lazy Loading & Code Splitting', channel: 'Tekcasts', language: 'Tamil', duration: '11:05', url: 'https://www.youtube.com/watch?v=LV9wRhA0UCs' },
      { label: 'Router Lazy Loading (#14)', channel: 'Codevolution', language: 'English', duration: '6:53', url: 'https://www.youtube.com/watch?v=MJn4W7pR6RU' }
    ],
    watchTasks: ['React.lazy() + <Suspense fallback={...}> chunk splitting'],
    practiceTask: 'Wrap heavy route in React.lazy() and verify split JS chunks in DevTools Network tab.',
    resourceIds: ['u4-lazy']
  },
  {
    id: 'w5-d46',
    week: 5,
    dayRange: 'Days 4–6',
    focus: 'React Query / TanStack Query v5',
    watchLinks: [
      { label: 'React Query Concept (Ep18)', channel: 'Anton Jeejo', language: 'Tamil', duration: '36:45', url: 'https://www.youtube.com/watch?v=jrUxRDHhBEg' },
      { label: 'TanStack Query v5 (0:00–36:08)', channel: 'tapaScript', language: 'English', duration: '47:41', url: 'https://www.youtube.com/watch?v=Hu1dtgK_CkU&t=399s' },
      { label: 'Refetch & Lazy Query (@ 11:51)', channel: 'PedroTech', language: 'English', duration: '41:29', url: 'https://www.youtube.com/watch?v=mqV5OvbyXcM&t=711s' }
    ],
    watchTasks: ['QueryClientProvider, useQuery keys/functions, refetching & invalidateQueries'],
    practiceTask: 'Code Exercise 9: Notice feed using TanStack Query v5 `useQuery`, refetch & `invalidateQueries`.',
    exerciseNumber: 9,
    resourceIds: ['u4-react-query']
  },
  {
    id: 'w5-d7',
    week: 5,
    dayRange: 'Day 7',
    focus: 'Unit 4 Revision & Sandbox Check',
    watchLinks: [
      { label: 'Render Props Part 2 (#37)', channel: 'Codevolution', language: 'English', duration: '11:09', url: 'https://www.youtube.com/watch?v=EZil2OTyB4w' }
    ],
    watchTasks: ['Test ErrorBoundary & withBorder live sandboxes in Practice Labs'],
    practiceTask: 'Review React Query v3 vs v5 (`cacheTime` vs `gcTime`) in Quick Notes.',
    resourceIds: ['u4-error-boundary', 'u4-react-query']
  },

  // WEEK 6
  {
    id: 'w6-d1',
    week: 6,
    dayRange: 'Day 1',
    focus: 'Context API (Provider, Consumer & useContext)',
    watchLinks: [
      { label: 'Context & Consumer (@ 18:20)', channel: 'UNIQ Tech', language: 'Tamil', duration: '24:37', url: 'https://www.youtube.com/watch?v=EZfPt9P3eLs' },
      { label: 'Updating Context & Best Use', channel: 'JVL code', language: 'Tamil', duration: '59:32', url: 'https://www.youtube.com/watch?v=fGUjIctl09s' }
    ],
    watchTasks: ['createContext, Provider, Context.Consumer, useContext & updating state'],
    practiceTask: 'Code Exercise 10 (Part A): ThemeContext with both useContext & <ThemeContext.Consumer>.',
    exerciseNumber: 10,
    resourceIds: ['u5-context']
  },
  {
    id: 'w6-d23',
    week: 6,
    dayRange: 'Days 2–3',
    focus: 'Classic Redux Store, Reducers & Redux Thunk',
    watchLinks: [
      { label: 'Session 23: Redux Flow', channel: 'Tekcasts', language: 'Tamil', duration: '12:13', url: 'https://www.youtube.com/watch?v=ozw-1tC769M' },
      { label: 'Session 24: Store & Reducers', channel: 'Tekcasts', language: 'Tamil', duration: '29:40', url: 'https://www.youtube.com/watch?v=BBFzDkSe2Ls' },
      { label: 'Session 26: Redux Thunk', channel: 'Tekcasts', language: 'Tamil', duration: '38:16', url: 'https://www.youtube.com/watch?v=fzstGt4T6cw' },
      { label: 'Session 29: Hooks', channel: 'Tekcasts', language: 'Tamil', duration: '12:06', url: 'https://www.youtube.com/watch?v=NxP1TbPoXnQ' },
      { label: '#6 Pure Reducers', channel: 'Codevolution', language: 'English', duration: '5:11', url: 'https://www.youtube.com/watch?v=qdAThMLtF98' }
    ],
    watchTasks: ['createStore, combineReducers, actions, pure reducers & applyMiddleware(thunk)'],
    practiceTask: 'Code Exercise 10 (Part B): `counterReducer`, `authReducer` & async Thunk action creator.',
    exerciseNumber: 10,
    resourceIds: ['u5-redux']
  },
  {
    id: 'w6-d45',
    week: 6,
    dayRange: 'Days 4–5',
    focus: 'Jest & React Testing Library',
    watchLinks: [
      { label: 'React Testing in Tamil', channel: 'JVL code', language: 'Tamil', duration: '34:27', url: 'https://www.youtube.com/watch?v=8ODJ2GpXJsY' },
      { label: '#12 Grouping Tests (describe)', channel: 'Codevolution', language: 'English', duration: '4:58', url: 'https://www.youtube.com/watch?v=5Zw6P_2fad0' },
      { label: '#15 Common Matchers', channel: 'Codevolution', language: 'English', duration: '6:55', url: 'https://www.youtube.com/watch?v=GiPXVB-lL7w' },
      { label: '#18 RTL getByRole', channel: 'Codevolution', language: 'English', duration: '10:02', url: 'https://www.youtube.com/watch?v=Veaql3noyyo' }
    ],
    watchTasks: ['describe/test suites, Jest matchers, RTL render(), getByRole & getByText'],
    practiceTask: 'Code Exercise 11: Write Jest + RTL tests for Login validation and authReducer.',
    exerciseNumber: 11,
    resourceIds: ['u5-testing']
  },
  {
    id: 'w6-d67',
    week: 6,
    dayRange: 'Days 6–7',
    focus: 'Final Capstone Project & Exam Wrap-up',
    watchLinks: [
      { label: 'Optional RTK Modern Comparison', channel: 'JVL code', language: 'Tamil', duration: '52:46', url: 'https://www.youtube.com/watch?v=XUSGOAZh7rg' }
    ],
    watchTasks: ['Final Unit 1–5 walkthrough & RTK vs Classic Redux comparison'],
    practiceTask: 'Build Final Capstone: 24IT402 Campus Student Portal combining RHF, Router, Axios, ErrorBoundary, Query, Context, Redux & Tests.',
    resourceIds: ['u3-router', 'u3-axios', 'u4-error-boundary', 'u5-redux', 'u5-testing']
  }
];
