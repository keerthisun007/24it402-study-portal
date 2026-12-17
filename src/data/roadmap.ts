import { RoadmapEntry } from '../types/course';

export const ROADMAP_ENTRIES: RoadmapEntry[] = [
  // UNIT 1
  {
    id: 'u1-html-main',
    unit: 1,
    topic: 'HTML Core (Elements, Hierarchy, Tables, Lists, Links, Images, mark, div, Forms)',
    title: 'HTML Full Course in 2 Hours | Web Development in Tamil | code io',
    channel: 'code io - Tamil',
    language: 'Tamil',
    duration: '1:58:38',
    directUrl: 'https://www.youtube.com/watch?v=3jkub2c0kLA',
    chapters: [
      { time: '2:13', seconds: 133, label: 'Structure of HTML' },
      { time: '17:17', seconds: 1037, label: 'Heading Tags' },
      { time: '20:03', seconds: 1203, label: 'Paragraph' },
      { time: '22:30', seconds: 1350, label: 'pre Tag' },
      { time: '25:10', seconds: 1510, label: 'a Tag' },
      { time: '28:57', seconds: 1737, label: 'img Tag' },
      { time: '37:04', seconds: 2224, label: 'br & hr' },
      { time: '1:00:23', seconds: 3623, label: 'mark Tag' },
      { time: '1:11:35', seconds: 4295, label: 'target attr' },
      { time: '1:19:53', seconds: 4793, label: 'Tables (colspan/rowspan)' },
      { time: '1:29:18', seconds: 5358, label: 'Lists' },
      { time: '1:34:54', seconds: 5694, label: 'div & span' },
      { time: '1:39:07', seconds: 5947, label: 'class & id' },
      { time: '1:46:38', seconds: 6398, label: 'Forms Intro' }
    ],
    whySelected: 'Clear Tamil pacing with trivia checkpoints covering ~85% of Unit 1 HTML in 2 hours.'
  },
  {
    id: 'u1-html-encoding',
    unit: 1,
    topic: 'HTML Character Encoding (<meta charset="UTF-8">)',
    title: 'Character Encoding In HTML Explained | HTML Encoding Tutorial | HTML For Beginners | SimpliCode',
    channel: 'SimpliCode',
    language: 'English',
    duration: '6:04',
    directUrl: 'https://www.youtube.com/watch?v=Zj9iN2xmpOY',
    chapters: [
      { time: '0:37', seconds: 37, label: 'How computers read text' },
      { time: '1:59', seconds: 119, label: 'What is character encoding?' },
      { time: '3:22', seconds: 202, label: 'HTML encoding example' }
    ],
    whySelected: 'Focused 6-minute explanation of ASCII/UTF-8 character sets for exam theory questions.'
  },
  {
    id: 'u1-html-spacing',
    unit: 1,
    topic: 'Line Breaks (<br>) & Non-Breaking Spaces (&nbsp;)',
    title: '#11 Text Breaking and Spacing || HTML5 in Tamil',
    channel: 'Collectiva Knowledge Academy',
    language: 'Tamil',
    duration: '6:20',
    directUrl: 'https://www.youtube.com/watch?v=IEZGKm0RoRg',
    chaptersNote: 'No chapter timestamps listed (6:20 single-topic clip: white-space collapse, <pre>, <br>, <hr>, and character entities incl. &nbsp;).',
    chapters: [],
    whySelected: 'Directly demonstrates whitespace collapse and &nbsp; character entities in Tamil.'
  },
  {
    id: 'u1-html-forms',
    unit: 1,
    topic: 'HTML Forms, GET/POST, Action, Password, Textarea, Checkboxes & Hidden Controls',
    title: '#20 HTML5 Forms (CyberDude) + Checkbox/Password/Textarea/Hidden Form Clips',
    channel: 'CyberDude + Tamil Developer + Programming For Beginners + Code With Bubb',
    language: 'Tamil + English',
    duration: 'Short targeted clips (~32 min total)',
    directUrl: 'https://www.youtube.com/watch?v=l5_g2_D4N-g',
    additionalLinks: [
      { label: '#47 Handling Checkbox Input Elements (Tamil)', url: 'https://www.youtube.com/watch?v=JbaF1wJylbA', duration: '12:33', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: 'HTML Form Password Input Field', url: 'https://www.youtube.com/watch?v=_lRbR1jegL8', duration: '1:48', channel: 'Tamil Developer', language: 'Tamil' },
      { label: 'HTML Textarea Field Explained', url: 'https://www.youtube.com/watch?v=76Lsyy5XThc', duration: '3:26', channel: 'Tamil Developer', language: 'Tamil' },
      { label: '#67 Input Type Hidden in HTML Form', url: 'https://www.youtube.com/watch?v=SSUgEuSVRjo', duration: '4:36', channel: 'Programming For Beginners', language: 'English' },
      { label: "The 'hidden' HTML5 attribute #shorts", url: 'https://www.youtube.com/watch?v=j9S5zRkshPs', duration: '0:59', channel: 'Code With Bubb', language: 'English' }
    ],
    chaptersNote: 'Focused single-topic clips from established Tamil & English creators covering GET/POST, action, checkboxes, password, textarea, and hidden fields.',
    chapters: [],
    whySelected: 'High-clarity dedicated form clips covering every HTML form attribute and input control in the syllabus.'
  },
  {
    id: 'u1-css-main',
    unit: 1,
    topic: 'Inline/Internal/External CSS, Type/Class/ID Selectors, Font Properties & Text Alignment',
    title: 'CSS for Beginners in Tamil | 4 Hours Full Course | Beginner to Advanced | code io - Tamil',
    channel: 'code io - Tamil',
    language: 'Tamil',
    duration: '3:43:36',
    directUrl: 'https://www.youtube.com/watch?v=l0BTo4VGVVs',
    chapters: [
      { time: '22:55', seconds: 1375, label: 'Inline CSS' },
      { time: '26:41', seconds: 1601, label: 'Internal CSS' },
      { time: '28:55', seconds: 1735, label: 'External CSS' },
      { time: '36:50', seconds: 2210, label: 'Types of Selectors' },
      { time: '2:14:26', seconds: 8066, label: 'Text Formatting' },
      { time: '2:30:50', seconds: 9050, label: 'Font Families' },
      { time: '2:34:54', seconds: 9294, label: 'Font Fallback' },
      { time: '2:37:52', seconds: 9472, label: 'Font Formatting & Styles' },
      { time: '3:07:10', seconds: 11230, label: 'More on Selectors (class)' },
      { time: '3:11:32', seconds: 11492, label: 'Priority of Styles' },
      { time: '3:41:39', seconds: 13299, label: 'Visibility hidden vs Display none' }
    ],
    whySelected: 'Natural Tamil continuation of code io HTML; teaches CSS types, cascade priority, selectors, and font/text styling clearly.'
  },
  {
    id: 'u1-css-combinators',
    unit: 1,
    topic: 'CSS Selector Combinations (Parent/Child & Grouping Selectors)',
    title: 'CSS Complete Tutorial in Tamil | CSS in Tamil | தமிழ் | Tutor Joes (Targeted Slice Only)',
    channel: "Tutor Joe's Stanley",
    language: 'Tamil',
    duration: '10:31:45 (watch ~23 min)',
    directUrl: 'https://www.youtube.com/watch?v=8xpEuu0s1A4',
    chapters: [
      { time: '1:32:11', seconds: 5531, label: 'Class and ID in CSS' },
      { time: '2:04:40', seconds: 7480, label: 'Parent and Child in CSS' },
      { time: '2:15:12', seconds: 8112, label: 'Grouping Multiple CSS Selectors' },
      { time: '2:18:26', seconds: 8306, label: 'More about CSS Selectors' },
      { time: '5:38:23', seconds: 20303, label: 'SELECTOR TYPES' }
    ],
    whySelected: 'Use ONLY the timestamped combinator/grouping slice (~23 min) so you get exam selector rules without repeating a full 10-hour CSS course.'
  },
  {
    id: 'u1-bootstrap',
    unit: 1,
    topic: 'Bootstrap .container and .container-fluid',
    title: '#05 - Bootstrap Containers - (தமிழில்) (Tamil) | Bootstrap Course | Web Design',
    channel: 'CyberDude Networks Pvt. Ltd.',
    language: 'Tamil',
    duration: '10:00',
    directUrl: 'https://www.youtube.com/watch?v=M-6ey9nK-nc',
    chapters: [
      { time: '0:30', seconds: 30, label: 'Container examples' },
      { time: '1:12', seconds: 72, label: '.container class' },
      { time: '5:04', seconds: 304, label: '.container-fluid class' },
      { time: '5:40', seconds: 340, label: 'Responsive containers' },
      { time: '7:59', seconds: 479, label: 'Website modification' }
    ],
    whySelected: '10-minute direct visual demonstration of fixed-width vs fluid containers; no wasted hours on unused Bootstrap widgets.'
  },
  {
    id: 'u1-js-main',
    unit: 1,
    topic: 'JavaScript Core, Operators, Control Flow, Functions, Scope & Callbacks',
    title: 'JavaScript Tutorial for beginners in Tamil | Full Course for Beginners | Basic to Advanced concepts',
    channel: 'Balachandra',
    language: 'Tamil',
    duration: '10:57:02',
    directUrl: 'https://www.youtube.com/watch?v=toymwoKBtbM',
    additionalLinks: [
      { label: 'Asynchronous JavaScript (Callbacks & Promises)', url: 'https://www.youtube.com/watch?v=5hwdCPRcSMk', duration: '1:35:45', channel: 'Balachandra', language: 'Tamil' },
      { label: '#10 ES6+ Arrow Functions in Tamil', url: 'https://www.youtube.com/watch?v=WvyPf0-gIqU', duration: '24:31', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' }
    ],
    chapters: [
      { time: '0:00', seconds: 0, label: 'Ch 1 Intro & Data Types' },
      { time: '37:28', seconds: 2248, label: 'Ch 2 Link JS to HTML' },
      { time: '1:57:27', seconds: 7047, label: 'Ch 7 If Statements' },
      { time: '2:18:54', seconds: 8334, label: 'Ch 8 Switch Statements' },
      { time: '3:13:39', seconds: 11619, label: 'Ch 12 Loops (for/while/continue)' },
      { time: '3:45:47', seconds: 13547, label: 'Ch 13 Functions' },
      { time: '4:15:39', seconds: 15339, label: 'Ch 14 Scope (var/let/const)' },
      { time: '5:46:10', seconds: 20770, label: 'Ch 17 Objects' },
      { time: '6:25:42', seconds: 23142, label: 'Ch 18 Classes' },
      { time: '7:53:40', seconds: 28420, label: 'Ch 21 DOM' },
      { time: '9:04:06', seconds: 32646, label: 'Ch 22 Event Listeners' },
      { time: '10:18:07', seconds: 37087, label: 'Ch 24 Modules' }
    ],
    whySelected: 'Methodical Tamil explanation of JS operators, control structures, scope, arrow functions (via WvyPf0-gIqU), and async callbacks/promises (via 5hwdCPRcSMk).'
  },
  {
    id: 'u1-js-dom',
    unit: 1,
    topic: 'DOM Methods, Creating/Inserting/Removing Elements & HTML Content',
    title: 'Javascript DOM (JS DOM) in Tamil (Verified Direct Episodes #07, #12, #15–#18, #20, #24)',
    channel: 'CyberDude Networks Pvt. Ltd.',
    language: 'Tamil',
    duration: '8 short episodes (~2h10m subset)',
    directUrl: 'https://www.youtube.com/playlist?list=PL73Obo20O_7jhOOPDASWk0PVcRxGEyrm9',
    additionalLinks: [
      { label: '#07 DOM Properties & Methods', url: 'https://www.youtube.com/watch?v=NRl7nF4vIFw', duration: '21:49', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: '#12 getElementById()', url: 'https://www.youtube.com/watch?v=khi85Y4ylCw', duration: '22:13', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: '#15 querySelector() & querySelectorAll()', url: 'https://www.youtube.com/watch?v=H1MSkS_mAPk', duration: '9:37', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: '#16 Creating DOM Elements (createElement)', url: 'https://www.youtube.com/watch?v=lT1S6yUacgQ', duration: '34:35', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: '#17 Changing Content (innerText vs textContent)', url: 'https://www.youtube.com/watch?v=clQO1vcCgHo', duration: '17:30', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: '#18 innerHTML vs createElement()', url: 'https://www.youtube.com/watch?v=bax6ny-NRA8', duration: '8:22', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: '#20 Inserting DOM Elements', url: 'https://www.youtube.com/watch?v=6sfvRNcGqTQ', duration: '9:27', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: '#24 Removing DOM Elements', url: 'https://www.youtube.com/watch?v=AHQqt19ogVE', duration: '21:40', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' }
    ],
    chapters: [],
    whySelected: 'Breaks down DOM element creation, innerHTML vs createElement, and node removal step-by-step for programming labs.'
  },
  {
    id: 'u1-js-oop',
    unit: 1,
    topic: 'JS OOP: Objects, Constructors, this, Classes, Inheritance, Encapsulation (#), Polymorphism',
    title: "Object Oriented Programming in JS (Logic First Tamil, 41m) + CyberDude OOP Library App + 'this' #81–#82",
    channel: 'Logic First Tamil + CyberDude Networks Pvt. Ltd.',
    language: 'Tamil',
    duration: '41:46 + 1:15:04 + 22m this clips',
    directUrl: 'https://www.youtube.com/watch?v=k-U1kvjCNIE',
    additionalLinks: [
      { label: '#23 Building a Library App using JS OOP (4 Pillars in Tamil)', url: 'https://www.youtube.com/watch?v=dWO68DJdxj0', duration: '1:15:04', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: "#81 Understanding JavaScript 'this' keyword", url: 'https://www.youtube.com/watch?v=ZHNe8gqqCAg', duration: '13:15', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: '#82 Passing this keyword (call/apply/bind/arrow)', url: 'https://www.youtube.com/watch?v=tWDtAXhcAac', duration: '9:07', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' }
    ],
    chapters: [
      { time: '0:00', seconds: 0, label: 'Object recap (Logic First)' },
      { time: '1:19', seconds: 79, label: "Using 'this'" },
      { time: '2:35', seconds: 155, label: 'Classes & constructors' },
      { time: '16:25', seconds: 985, label: 'Inheritance (extends/super)' },
      { time: '22:25', seconds: 1345, label: 'Overriding (Polymorphism)' },
      { time: '25:34', seconds: 1534, label: 'Prototype' },
      { time: '31:58', seconds: 1918, label: 'Get & Set (Encapsulation)' },
      { time: '1:21', seconds: 81, label: 'this binding deep dive (#81)', videoId: 'ZHNe8gqqCAg' }
    ],
    whySelected: 'Trusted Tamil instruction by Logic First Tamil & CyberDude covering all 4 OOP pillars, getters/setters, overriding, and full `this` binding rules.'
  },
  {
    id: 'u1-ts-main',
    unit: 1,
    topic: 'TypeScript Advantages, Compiler, Static/Core Types, Functions, Interfaces, Generics, Enums & Type Compatibility',
    title: 'TypeScript Crash Course in Tamil: Beginner to Advanced in 3 Hours',
    channel: 'JVL code',
    language: 'Tamil',
    duration: '3:17:08',
    directUrl: 'https://www.youtube.com/watch?v=jrFZkfDmq2I',
    repoUrl: 'https://github.com/jvlcode/typescript-course-2024',
    chapters: [
      { time: '4:04', seconds: 244, label: 'What is TypeScript?' },
      { time: '6:22', seconds: 382, label: 'Setup & tsc Compiler' },
      { time: '10:58', seconds: 658, label: 'Strong Typing' },
      { time: '18:35', seconds: 1115, label: 'Types' },
      { time: '21:00', seconds: 1260, label: 'Inferred Typing' },
      { time: '23:10', seconds: 1390, label: 'Duck Typing (Compatibility)' },
      { time: '29:09', seconds: 1749, label: 'Arrays' },
      { time: '33:50', seconds: 2030, label: 'Enums' },
      { time: '40:47', seconds: 2447, label: 'Functions' },
      { time: '45:32', seconds: 2732, label: 'Optional Params' },
      { time: '54:08', seconds: 3248, label: 'Interfaces' },
      { time: '1:07:54', seconds: 4074, label: 'Classes & Inheritance' },
      { time: '1:57:46', seconds: 7066, label: 'Access Modifiers' },
      { time: '2:31:44', seconds: 9104, label: 'Generics' }
    ],
    whySelected: 'Solid Tamil TypeScript crash course with GitHub repo and explicit coverage of Duck Typing (structural type compatibility).'
  },
  {
    id: 'u1-ts-supplements',
    unit: 1,
    topic: 'TS Advanced Supplements: Scope, Type Narrowing, keyof/typeof, Safe Property Access, Utility Types, Modules/Async, Spread',
    title: 'Curated High-Trust TS Supplements (Dave Gray, tapaScript, Jack Herrington, Net Ninja, CyberDude, selva, SingleStore)',
    channel: 'Dave Gray · tapaScript · Jack Herrington · Net Ninja · CyberDude · selva tutorials · SingleStore',
    language: 'Tamil + English',
    duration: 'Focused clips (~2h35m total)',
    directUrl: 'https://www.youtube.com/watch?v=dHmM4hmbzzQ',
    additionalLinks: [
      { label: '1. Global, Function & Block Scope (var/let/const)', url: 'https://www.youtube.com/watch?v=_E96W6ivHng', duration: '16:20', channel: 'Dave Gray', language: 'English' },
      { label: '2. Optional Chaining (?.) Safe Property Access', url: 'https://www.youtube.com/watch?v=63IUiEHv_H0', duration: '3:54', channel: 'selva tutorials', language: 'Tamil' },
      { label: '3. Index Signatures & keyof Assertions', url: 'https://www.youtube.com/watch?v=2eAqXLi8q70', duration: '20:33', channel: 'Dave Gray', language: 'English' },
      { label: '4. TypeScript Utility Types (Partial/Pick/Omit/ReturnType)', url: 'https://www.youtube.com/watch?v=YN4RoihmVKM', duration: '25:11', channel: 'Dave Gray', language: 'English' },
      { label: '5. Mastering Async Code with TypeScript & JS', url: 'https://www.youtube.com/watch?v=VcOMq3LQtBU', duration: '38:48', channel: 'Jack Herrington', language: 'English' },
      { label: '6. TypeScript #14: ES Modules', url: 'https://www.youtube.com/watch?v=EpOPR03z4Vw', duration: '6:37', channel: 'Net Ninja', language: 'English' },
      { label: '7. Learn Spread Operator in Tamil (Array/Object)', url: 'https://www.youtube.com/watch?v=ufOgldNVW0Q', duration: '21:28', channel: 'CyberDude Networks Pvt. Ltd.', language: 'Tamil' },
      { label: '8. Mocking & Unit Testing in TypeScript with Jest', url: 'https://www.youtube.com/watch?v=t8sKU918DDk', duration: '42:13', channel: 'SingleStore', language: 'English' }
    ],
    chapters: [
      { time: '4:52', seconds: 292, label: 'Narrowing: typeof guard' },
      { time: '7:05', seconds: 425, label: 'Truthiness narrowing' },
      { time: '11:27', seconds: 687, label: 'Equality narrowing' },
      { time: '14:16', seconds: 856, label: 'in operator' },
      { time: '16:31', seconds: 991, label: 'instanceof guard' },
      { time: '25:59', seconds: 1559, label: 'Type Predicate' },
      { time: '35:33', seconds: 2133, label: 'Discriminated Unions' }
    ],
    whySelected: 'Every TypeScript supplement now comes from verified, well-established educators (Dave Gray, Jack Herrington, Net Ninja, tapaScript, CyberDude, SingleStore) targeting exact syllabus items.'
  },

  // UNIT 2
  {
    id: 'u2-react-main',
    unit: 2,
    topic: 'React Features, JSX, Virtual DOM, Functional Components, Props, useState, useEffect, Lifecycle, Events, Lists/Keys/Filtering',
    title: 'React for Beginners Full Course with Projects - Instagram Clone | 11 Hours | code io - Tamil',
    channel: 'code io - Tamil',
    language: 'Tamil',
    duration: '10:45:38',
    directUrl: 'https://www.youtube.com/watch?v=01bEb7R-F4s',
    verifiedVersion: 'Modern Vite React (functional hooks; exact version not printed in description)',
    additionalLinks: [
      { label: 'Login Form Authentication & Validation Practice (Tamil)', url: 'https://www.youtube.com/watch?v=xpHI4q9_MQQ', duration: '18:42', channel: 'goCoder', language: 'Tamil' }
    ],
    chapters: [
      { time: '0:20', seconds: 20, label: 'What is React?' },
      { time: '10:31', seconds: 631, label: 'Virtual DOM' },
      { time: '17:02', seconds: 1022, label: 'First React App' },
      { time: '34:17', seconds: 2057, label: 'Components & JSX' },
      { time: '1:10:20', seconds: 4220, label: 'Props in React' },
      { time: '1:33:40', seconds: 5620, label: 'Conditional Rendering' },
      { time: '1:48:53', seconds: 6533, label: 'Map (Arrays)' },
      { time: '2:08:08', seconds: 7688, label: 'Keys' },
      { time: '2:17:30', seconds: 8250, label: 'Sorting & Filtering' },
      { time: '2:26:49', seconds: 8809, label: 'Click Events' },
      { time: '2:44:57', seconds: 9897, label: 'useState Hook' },
      { time: '3:12:21', seconds: 11541, label: 'Methods as Props' },
      { time: '3:29:34', seconds: 12574, label: 'useEffect Hook' },
      { time: '5:05:14', seconds: 18314, label: 'onChange Event' },
      { time: '6:04:35', seconds: 21875, label: 'Cleanup & Updater Fn' },
      { time: '7:27:35', seconds: 26855, label: 'Component Lifecycle' },
      { time: '10:00:29', seconds: 36029, label: 'CRUD (Add/Delete)' }
    ],
    whySelected: '2025 Vite-based Tamil React course with cleanly separated chapters covering nearly all of Unit 2 without jumping around channels.'
  },
  {
    id: 'u2-class-and-arrays',
    unit: 2,
    topic: 'Class Component Baseline (Required for Error Boundaries) + Immutable Object/Array State Updates',
    title: 'React JS Course in Tamil | Full Video (Targeted Slices Only)',
    channel: 'JVL code',
    language: 'Tamil',
    duration: '4:22:54 (watch ~45 min slices)',
    directUrl: 'https://www.youtube.com/watch?v=EVdh8DCLnA0',
    repoUrl: 'https://github.com/jvlcode/react-basics',
    verifiedVersion: 'React ^18.2.0 (CRA react-scripts 5.0.1)',
    chapters: [
      { time: '1:11:51', seconds: 4311, label: 'Class Component' },
      { time: '1:30:00', seconds: 5400, label: 'Props in Class Component' },
      { time: '2:29:45', seconds: 8985, label: 'State in Class Components' },
      { time: '2:43:42', seconds: 9822, label: 'State with Object' },
      { time: '3:01:45', seconds: 10905, label: 'Updating Arrays in State' }
    ],
    whySelected: 'Reuses one course slice for two needs: Class Components (Unit 4 Error Boundary prereq) and clean array add/remove updates.'
  },

  // UNIT 3
  {
    id: 'u3-controlled-forms',
    unit: 3,
    topic: 'Controlled Components, Two-Way Binding, Multiple Inputs, Single-State Object Forms & Textarea',
    title: 'React JS Course in Tamil | Full Video (Form Section Only: 3:30:39 – 4:22:54)',
    channel: 'JVL code',
    language: 'Tamil',
    duration: '~52 min slice',
    directUrl: 'https://www.youtube.com/watch?v=EVdh8DCLnA0',
    chapters: [
      { time: '3:30:39', seconds: 12639, label: 'Creating Form' },
      { time: '3:35:24', seconds: 12924, label: 'Getting Input to State' },
      { time: '3:41:03', seconds: 13263, label: 'Submitting Form' },
      { time: '3:46:51', seconds: 13611, label: 'Multiple Input Fields' },
      { time: '4:00:18', seconds: 14418, label: 'Simplifying onChange Handler' },
      { time: '4:08:42', seconds: 14922, label: 'Initial Form Values' },
      { time: '4:16:57', seconds: 15417, label: 'Textarea in React' }
    ],
    whySelected: 'Dedicated 52-minute Tamil walkthrough of `[e.target.name]` single-state-object forms and `<textarea>`.'
  },
  {
    id: 'u3-useref',
    unit: 3,
    topic: 'Controlled vs Uncontrolled Components, Validation & useRef DOM Access',
    title: '#8 React JS Forms | Controlled Forms & Un-Controlled Forms (Mathan) + useRef Hook (Tamil Coding Wizard)',
    channel: 'Tech with Mathan + Tamil Coding Wizard',
    language: 'Tamil',
    duration: '22:14 + 18:09',
    directUrl: 'https://www.youtube.com/watch?v=UEH6hs76aVY',
    repoUrl: 'https://github.com/TamilCodingWizard/ref',
    additionalLinks: [
      { label: 'React useRef Hook Tamil with examples', url: 'https://www.youtube.com/watch?v=82ud9Hzg8t4', duration: '18:09', channel: 'Tamil Coding Wizard', language: 'Tamil' }
    ],
    chapters: [
      { time: '2:06', seconds: 126, label: 'Uncontrolled Form Example' },
      { time: '6:34', seconds: 394, label: 'Uncontrolled Validation' },
      { time: '10:08', seconds: 608, label: 'Controlled Form Example' },
      { time: '15:44', seconds: 944, label: 'Controlled Validation' },
      { time: '10:40', seconds: 640, label: 'useRef Access DOM', videoId: '82ud9Hzg8t4' }
    ],
    whySelected: 'Tech with Mathan explicitly compares Uncontrolled vs Controlled Forms side-by-side in Tamil; Tamil Coding Wizard deepens `useRef`.'
  },
  {
    id: 'u3-rhf',
    unit: 3,
    topic: 'Form Validation & react-hook-form',
    title: 'React Form Validation Using React Hook Form | Tamil + Code Complete Chapters',
    channel: 'Think Digital + Code Complete',
    language: 'Tamil + English',
    duration: '19:43 + 22:27',
    directUrl: 'https://www.youtube.com/watch?v=e84wUqogzAA',
    repoUrl: 'https://github.com/CP-ThinkDigital/study-react',
    verifiedVersion: 'react-hook-form ^7.43.9, react ^18.2.0',
    additionalLinks: [
      { label: 'React Hook Form - Beginners Tutorial (watch 0:00–18:09)', url: 'https://www.youtube.com/watch?v=5B3f4I98kHs', duration: '22:27', channel: 'Code Complete', language: 'English' }
    ],
    chapters: [
      { time: '3:22', seconds: 202, label: 'rhf Setup (Code Complete)', videoId: '5B3f4I98kHs' },
      { time: '8:22', seconds: 502, label: 'Validation Rules', videoId: '5B3f4I98kHs' },
      { time: '9:35', seconds: 575, label: 'Rendering Errors', videoId: '5B3f4I98kHs' },
      { time: '14:54', seconds: 894, label: 'API Submit + Loading', videoId: '5B3f4I98kHs' }
    ],
    whySelected: 'Think Digital teaches RHF v7 in Tamil; Code Complete adds clear chapters on built-in validation rules & loading state.'
  },
  {
    id: 'u3-router',
    unit: 3,
    topic: 'Client-Side Routing, Core Components, Dynamic Params (useParams), Nested Routes, Redirects & Private Routes',
    title: "React Router Complete Tutorial in Tamil (Tutor Joe's) + Protected Routes (JVL & Codevolution #15)",
    channel: "Tutor Joe's Stanley + JVL code + Codevolution",
    language: 'Tamil + English',
    duration: '1:09:18 + 19:46',
    directUrl: 'https://www.youtube.com/watch?v=peancb3Dffc',
    verifiedVersion: "Tutor Joe's & Codevolution: react-router-dom v6 (declarative API identical in v7)",
    additionalLinks: [
      { label: 'React Router #15 - Authentication & Protected Routes', url: 'https://www.youtube.com/watch?v=X8eAbu1RWZ4', duration: '19:46', channel: 'Codevolution', language: 'English' },
      { label: 'Block Protected Routes in Tamil (@ 2:50:14)', url: 'https://www.youtube.com/watch?v=zgYd2VlP97g&t=10214s', duration: '8m slice', channel: 'JVL code', language: 'Tamil' }
    ],
    chapters: [
      { time: '8:56', seconds: 536, label: 'BrowserRouter' },
      { time: '19:41', seconds: 1181, label: 'Link Navigation' },
      { time: '26:39', seconds: 1599, label: 'NavLink & Redirects' },
      { time: '34:24', seconds: 2064, label: 'Nested Routes & Layouts' },
      { time: '54:56', seconds: 3296, label: 'Dynamic Routing & Params' },
      { time: '2:50:14', seconds: 10214, label: 'Protect Routes (JVL)', videoId: 'zgYd2VlP97g' }
    ],
    whySelected: 'Covers every router syllabus concept cleanly in Tamil while pairing JVL Block Access & Codevolution #15 Protected Routes.'
  },
  {
    id: 'u3-axios',
    unit: 3,
    topic: 'REST APIs, Promises, Axios CRUD, Interceptors, Headers, Tokens & Login/Account Summary API Integration',
    title: 'Mastering Axios (Tamil) + Login/API User Details Integration (JVL, 2h58m) + Interceptors + CRUD',
    channel: 'Tamil Skillhub + JVL code + Tekcasts Tamil + Dave Gray',
    language: 'Tamil + English',
    duration: '39:09 + slices',
    directUrl: 'https://www.youtube.com/watch?v=O7DBVCiqrzU',
    verifiedVersion: 'Tekcasts & Dave Gray repos: axios ^0.21.1 (API syntax identical in axios 1.x)',
    additionalLinks: [
      { label: 'React Login, Axios API & User Details Dashboard (Tamil)', url: 'https://www.youtube.com/watch?v=zgYd2VlP97g', duration: '2:58:38', channel: 'JVL code', language: 'Tamil' },
      { label: 'Session 30: Axios Request/Response Interceptors & CORS', url: 'https://www.youtube.com/watch?v=rnlIxQCixrk', duration: '12:22', channel: 'Tekcasts Tamil', language: 'Tamil' },
      { label: 'React Axios API Requests (GET/POST/PUT/DELETE CRUD)', url: 'https://www.youtube.com/watch?v=ZEKBDXGnD4s', duration: '38:31', channel: 'Dave Gray', language: 'English' }
    ],
    chapters: [
      { time: '55:58', seconds: 3358, label: 'Axios + API (JVL)', videoId: 'zgYd2VlP97g' },
      { time: '1:52:14', seconds: 6734, label: 'Login API Req (JVL)', videoId: 'zgYd2VlP97g' },
      { time: '2:26:09', seconds: 8769, label: 'Fetch User Details (JVL)', videoId: 'zgYd2VlP97g' },
      { time: '2:50:14', seconds: 10214, label: 'Block Dashboard Access (JVL)', videoId: 'zgYd2VlP97g' },
      { time: '7:08', seconds: 428, label: 'GET/POST/PUT/DELETE (Dave Gray)', videoId: 'ZEKBDXGnD4s' }
    ],
    whySelected: 'Tamil Skillhub & Tekcasts teach auth headers & interceptors; JVL code builds complete Login API, User Details account summary, and Protected Access in Tamil.'
  },
  {
    id: 'u3-rxjs',
    unit: 3,
    topic: 'Observables using RxJS',
    title: '21) Observable | #AngularInTamil + Standalone Beginner RxJS Crash Course',
    channel: 'Code நண்பன் + Monsterlessons Academy',
    language: 'Tamil + English',
    duration: '23:02 + 37:41',
    directUrl: 'https://www.youtube.com/watch?v=IaNGI_3JFP8',
    additionalLinks: [
      { label: "Beginner's RxJS Tutorial: Dive Deep with RxJS Crash Course!", url: 'https://www.youtube.com/watch?v=yJdh1_FbtjU', duration: '37:41', channel: 'Monsterlessons Academy', language: 'English' }
    ],
    chaptersNote: 'Code நண்பன் shows Observable concepts inside Angular (skip Angular boilerplate); Monsterlessons chapters below:',
    chapters: [
      { time: '7:30', seconds: 450, label: 'Observable & observer', videoId: 'yJdh1_FbtjU' },
      { time: '9:08', seconds: 548, label: 'of & from', videoId: 'yJdh1_FbtjU' },
      { time: '20:35', seconds: 1235, label: 'Observables vs Promises', videoId: 'yJdh1_FbtjU' },
      { time: '25:18', seconds: 1518, label: 'next, error & complete', videoId: 'yJdh1_FbtjU' },
      { time: '27:58', seconds: 1678, label: 'Custom Observable', videoId: 'yJdh1_FbtjU' }
    ],
    whySelected: 'Pairs Tamil conceptual clarity with a clean framework-free RxJS crash course explicitly comparing Observables vs Promises.'
  },

  // UNIT 4
  {
    id: 'u4-error-boundary',
    unit: 4,
    topic: 'React Unhandled Errors, Error Boundaries, Fallback UI & getDerivedStateFromError',
    title: 'ReactJS (Tamil) - Error Boundary - Session 20 + React Error Boundary | Tamil',
    channel: 'Tekcasts Tamil + Code Tamizha Code',
    language: 'Tamil',
    duration: '13:54 + 21:56',
    directUrl: 'https://www.youtube.com/watch?v=hyedI-Q5aLs',
    repoUrl: 'https://github.com/tekcasts/react-redux-series',
    verifiedVersion: 'React ^17.0.2 (class ErrorBoundary lifecycle identical in React 18/19)',
    additionalLinks: [
      { label: 'React Error Boundary | Tamil (Limitations + react-error-boundary)', url: 'https://www.youtube.com/watch?v=G6j3mIXiyRY', duration: '21:56', channel: 'Code Tamizha Code', language: 'Tamil' }
    ],
    chapters: [
      { time: '1:11', seconds: 71, label: 'Custom Error Boundary', videoId: 'G6j3mIXiyRY' },
      { time: '13:00', seconds: 780, label: 'react-error-boundary & limits', videoId: 'G6j3mIXiyRY' }
    ],
    whySelected: 'Covers both the syllabus-required class lifecycle methods (`getDerivedStateFromError`) AND limitations for event handlers/async code in Tamil.'
  },
  {
    id: 'u4-hoc-renderprops',
    unit: 4,
    topic: 'Reusable Logic, Higher-Order Components (HOCs), Structure, Rules & HOCs vs Render Props',
    title: 'Higher Order Component in Tamil + Codevolution ReactJS #33–37 (HOC & Render Props)',
    channel: 'Tamil Skillhub + Codevolution',
    language: 'Tamil + English',
    duration: '11:38 + ~39 min (5 clips)',
    directUrl: 'https://www.youtube.com/watch?v=J8Si-ZfE4RE',
    additionalLinks: [
      { label: '#33 Higher Order Components (Part 1)', url: 'https://www.youtube.com/watch?v=B6aNv8nkUSw', duration: '6:50', channel: 'Codevolution', language: 'English' },
      { label: '#34 Higher Order Components (Part 2)', url: 'https://www.youtube.com/watch?v=rsBQj6X7UK8', duration: '12:38', channel: 'Codevolution', language: 'English' },
      { label: '#35 Higher Order Components (Part 3)', url: 'https://www.youtube.com/watch?v=l8V59zIdBXU', duration: '3:42', channel: 'Codevolution', language: 'English' },
      { label: '#36 Render Props (Part 1)', url: 'https://www.youtube.com/watch?v=NdapMDgNhtE', duration: '4:57', channel: 'Codevolution', language: 'English' },
      { label: '#37 Render Props (Part 2)', url: 'https://www.youtube.com/watch?v=EZil2OTyB4w', duration: '11:09', channel: 'Codevolution', language: 'English' }
    ],
    chapters: [],
    chaptersNote: 'Tamil Skillhub introduces HOCs in 11m; Codevolution #33–37 covers prop forwarding (`...this.props`), rules, and side-by-side Render Props comparison.',
    whySelected: 'Codevolution #33–37 solves the exact same shared counter first with HOCs then with Render Props — ideal for exam comparisons.'
  },
  {
    id: 'u4-lazy',
    unit: 4,
    topic: 'Performance Optimization Intro, Code Splitting & Lazy Loading',
    title: 'ReactJS (Tamil) - Lazy Loading & Suspense (Session 31) + React Router #14 Lazy Loading',
    channel: 'Tekcasts Tamil + Codevolution',
    language: 'Tamil + English',
    duration: '11:05 + 6:53',
    directUrl: 'https://www.youtube.com/watch?v=LV9wRhA0UCs',
    verifiedVersion: 'Tekcasts: React ^17.0.2 · Codevolution: React Router v6 + React.lazy()',
    additionalLinks: [
      { label: 'React Router #14 - Lazy Loading', url: 'https://www.youtube.com/watch?v=MJn4W7pR6RU', duration: '6:53', channel: 'Codevolution', language: 'English' }
    ],
    chapters: [],
    chaptersNote: '18 minutes total across Tekcasts (Tamil) and Codevolution (English) demonstrating bundle code-splitting with React.lazy() & <Suspense>.',
    whySelected: '18 minutes total showing production bundle chunk splitting with `React.lazy()` and `<Suspense>` from two trusted channels.'
  },
  {
    id: 'u4-react-query',
    unit: 4,
    topic: 'React Query Setup, useQuery, Query Keys, Query Functions, Refetching & Query Invalidation',
    title: 'How to use React Query? (Tamil Ep18) + React Query Tutorial 2026 (TanStack v5)',
    channel: 'Anton Francis Jeejo + tapaScript (+ PedroTech Refetch clip)',
    language: 'Tamil + English',
    duration: '36:45 + 47:41',
    directUrl: 'https://www.youtube.com/watch?v=jrUxRDHhBEg',
    repoUrl: 'https://github.com/tapascript/tanstack-query-crash-course',
    verifiedVersion: 'Anton: version unverified · tapaScript: @tanstack/react-query ^5.101.2, React ^19.2.7',
    additionalLinks: [
      { label: 'React Query Tutorial 2026 (TanStack v5 — watch 0:00–36:08)', url: 'https://www.youtube.com/watch?v=Hu1dtgK_CkU', duration: '47:41', channel: 'tapaScript by Tapas Adhikary', language: 'English' },
      { label: 'PedroTech Refetch & Lazy Queries Chapter (11:51)', url: 'https://www.youtube.com/watch?v=mqV5OvbyXcM&t=711s', duration: '41:29', channel: 'PedroTech', language: 'English' }
    ],
    chapters: [
      { time: '4:19', seconds: 259, label: 'Client vs Server State', videoId: 'Hu1dtgK_CkU' },
      { time: '6:39', seconds: 399, label: 'TanStack v5 Setup', videoId: 'Hu1dtgK_CkU' },
      { time: '11:42', seconds: 702, label: 'useQuery & Keys', videoId: 'Hu1dtgK_CkU' },
      { time: '19:41', seconds: 1181, label: 'staleTime vs gcTime', videoId: 'Hu1dtgK_CkU' },
      { time: '25:24', seconds: 1524, label: 'useMutation & Invalidation', videoId: 'Hu1dtgK_CkU' }
    ],
    whySelected: 'Anton simplifies React Query in Tamil; tapaScript gives verified TanStack Query v5 code (`gcTime`, `invalidateQueries`).'
  },

  // UNIT 5
  {
    id: 'u5-testing',
    unit: 5,
    topic: 'React Component Testing, Jest (Writing/Grouping/Matchers) & React Testing Library (render, queries)',
    title: 'React Testing in Tamil | Testing Library + Codevolution React Testing Playlist',
    channel: 'JVL code + Codevolution',
    language: 'Tamil + English',
    duration: '34:27 + Selected Playlist Episodes',
    directUrl: 'https://www.youtube.com/watch?v=8ODJ2GpXJsY',
    repoUrl: 'https://github.com/jvlcode/react-testing-library-tutorial',
    verifiedVersion: 'CRA react-scripts 5.0.1, @testing-library/react ^13.4.0 (Codevolution: ^13.0.0), jest-dom ^5.17.0',
    additionalLinks: [
      { label: 'Full 54-Video Codevolution React Testing Playlist', url: 'https://www.youtube.com/playlist?list=PLC3y8-rFHvwirqe1KHFCHJ0RqNuN61SJd', duration: '54 videos', channel: 'Codevolution', language: 'English' },
      { label: '#2 Jest vs React Testing Library', url: 'https://www.youtube.com/watch?v=Budumtq35Ls', duration: '2:09', channel: 'Codevolution', language: 'English' },
      { label: '#8 Your First Test', url: 'https://www.youtube.com/watch?v=R6Opu2K6xbk', duration: '7:21', channel: 'Codevolution', language: 'English' },
      { label: '#12 Grouping Tests (describe)', url: 'https://www.youtube.com/watch?v=5Zw6P_2fad0', duration: '4:58', channel: 'Codevolution', language: 'English' },
      { label: '#15 Assertions & Matchers', url: 'https://www.youtube.com/watch?v=GiPXVB-lL7w', duration: '6:55', channel: 'Codevolution', language: 'English' },
      { label: '#18 getByRole', url: 'https://www.youtube.com/watch?v=Veaql3noyyo', duration: '10:02', channel: 'Codevolution', language: 'English' },
      { label: '#19 getByRole Options', url: 'https://www.youtube.com/watch?v=jq7Q_MwotDA', duration: '9:02', channel: 'Codevolution', language: 'English' }
    ],
    chapters: [
      { time: '2:16', seconds: 136, label: 'Building Login Form' },
      { time: '13:33', seconds: 813, label: 'Test Suite Setup' },
      { time: '15:57', seconds: 957, label: 'Component Loaded Test' },
      { time: '18:48', seconds: 1128, label: 'Testing Elements' },
      { time: '25:09', seconds: 1509, label: 'Testing Inputs' }
    ],
    whySelected: 'JVL code tests a Login Form end-to-end in Tamil; Codevolution teaches Jest `describe`, matchers, and RTL query priorities.'
  },
  {
    id: 'u5-context',
    unit: 5,
    topic: 'Context API: When to Use, createContext, Provider, Context.Consumer, useContext & Updating Values',
    title: 'React Context API Explained (#09) + React Context API Full Course (2025)',
    channel: 'UNIQ Technologies + JVL code',
    language: 'Tamil',
    duration: '24:37 + 59:32',
    directUrl: 'https://www.youtube.com/watch?v=EZfPt9P3eLs',
    repoUrl: 'https://github.com/uniqvideos/reactjs-tutorials-code/tree/main/React%20Js/EP9-ContextAPI',
    verifiedVersion: 'UNIQ: React ^18.3.1 (Vite) · JVL code: React ^19.0.0 (Vite 6.2.0)',
    additionalLinks: [
      { label: 'React Context API Full Course (2025) — Updating State & When to Use', url: 'https://www.youtube.com/watch?v=fGUjIctl09s', duration: '59:32', channel: 'JVL code', language: 'Tamil' }
    ],
    chapters: [
      { time: '5:30', seconds: 330, label: 'Creating Context (UNIQ)' },
      { time: '8:05', seconds: 485, label: 'Context Provider' },
      { time: '10:45', seconds: 645, label: 'useContext Hook' },
      { time: '18:20', seconds: 1100, label: 'Context.Consumer' },
      { time: '28:24', seconds: 1704, label: 'Updating State (JVL)', videoId: 'fGUjIctl09s' },
      { time: '57:02', seconds: 3422, label: 'When Should You Use Context?', videoId: 'fGUjIctl09s' }
    ],
    whySelected: 'UNIQ explicitly teaches `Context.Consumer` (`18:20`) required by your syllabus; JVL code teaches updating values & tradeoffs.'
  },
  {
    id: 'u5-redux',
    unit: 5,
    topic: 'Redux Store, Actions, Reducers & Asynchronous State with Redux Thunk',
    title: 'ReactJS (Tamil) Redux Classic Series — Sessions 23, 24, 26 & 29 (+ Codevolution #6 Reducers)',
    channel: 'Tekcasts Tamil (+ Codevolution)',
    language: 'Tamil',
    duration: '92 min across 4 sessions',
    directUrl: 'https://www.youtube.com/watch?v=BBFzDkSe2Ls',
    repoUrl: 'https://github.com/tekcasts/react-redux-series',
    verifiedVersion: 'Classic Redux ^4.1.0, react-redux ^7.2.4, redux-thunk ^2.3.0 (React ^17.0.2)',
    additionalLinks: [
      { label: 'Session 23: Redux Data Flow', url: 'https://www.youtube.com/watch?v=ozw-1tC769M', duration: '12:13', channel: 'Tekcasts Tamil', language: 'Tamil' },
      { label: 'Session 26: Redux Thunk (applyMiddleware + API)', url: 'https://www.youtube.com/watch?v=fzstGt4T6cw', duration: '38:16', channel: 'Tekcasts Tamil', language: 'Tamil' },
      { label: 'Session 29: useSelector & useDispatch', url: 'https://www.youtube.com/watch?v=NxP1TbPoXnQ', duration: '12:06', channel: 'Tekcasts Tamil', language: 'Tamil' },
      { label: 'Codevolution #6: Implementing Pure Reducers (5:11)', url: 'https://www.youtube.com/watch?v=qdAThMLtF98', duration: '5:11', channel: 'Codevolution', language: 'English' },
      { label: 'Optional Modern RTK Comparison (@reduxjs/toolkit ^1.9.7)', url: 'https://www.youtube.com/watch?v=XUSGOAZh7rg', duration: '52:46', channel: 'JVL code', language: 'Tamil' }
    ],
    chapters: [
      { time: '1:03', seconds: 63, label: 'Defining State (Codevolution #6)', videoId: 'qdAThMLtF98' },
      { time: '2:32', seconds: 152, label: 'Implementing Reducer (#6)', videoId: 'qdAThMLtF98' },
      { time: '4:06', seconds: 246, label: 'Immutable Updates (#6)', videoId: 'qdAThMLtF98' }
    ],
    whySelected: 'Matches the exact Classic Redux syllabus (`createStore`, action creators, switch reducers, `combineReducers`, `applyMiddleware(thunk)`) in clear Tamil.'
  }
];
