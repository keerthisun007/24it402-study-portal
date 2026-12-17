import { SyllabusItem } from '../types/course';

export const SYLLABUS_ITEMS: SyllabusItem[] = [
  // ================= UNIT 1 — HTML =================
  {
    id: 's1-html-struct',
    unit: 1,
    section: 'HTML',
    topic: 'Elements, attributes, document structure',
    mappedResourceIds: ['u1-html-main'],
    mappedHint: 'code io HTML (2:13 Structure, 8:34 Code, 43:36 Attrs)',
    bestVideo: {
      title: 'HTML Full Course in 2 Hours (Document Structure @ 2:13)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '1:58:38',
      url: 'https://www.youtube.com/watch?v=3jkub2c0kLA&t=133s',
      timestampNote: 'Starts @ 2:13'
    }
  },
  {
    id: 's1-html-charset',
    unit: 1,
    section: 'HTML',
    topic: 'Character encoding (<meta charset="UTF-8">)',
    mappedResourceIds: ['u1-html-encoding'],
    mappedHint: 'SimpliCode Character Encoding (0:37–6:04)',
    bestVideo: {
      title: 'Character Encoding In HTML Explained | SimpliCode',
      channel: 'SimpliCode',
      language: 'English',
      duration: '6:04',
      url: 'https://www.youtube.com/watch?v=Zj9iN2xmpOY&t=119s',
      timestampNote: 'Starts @ 1:59'
    }
  },
  {
    id: 's1-html-hidden',
    unit: 1,
    section: 'HTML',
    topic: 'Hidden elements (<input type="hidden"> & HTML5 hidden attribute)',
    mappedResourceIds: ['u1-html-forms'],
    mappedHint: 'Prog4Beg #67 Input Type Hidden (SSUgEuSVRjo) + Code With Bubb hidden attr (j9S5zRkshPs)',
    bestVideo: {
      title: 'HTML Tutorial #67 - Input Type Hidden in HTML Form',
      channel: 'Programming For Beginners',
      language: 'English',
      duration: '4:36',
      url: 'https://www.youtube.com/watch?v=SSUgEuSVRjo',
      timestampNote: 'Covers <input type="hidden">'
    },
    companionVideos: [
      {
        title: "The 'hidden' HTML5 attribute #shorts",
        channel: 'Code With Bubb',
        language: 'English',
        duration: '0:59',
        url: 'https://www.youtube.com/watch?v=j9S5zRkshPs',
        timestampNote: '<div hidden> attribute'
      }
    ]
  },
  {
    id: 's1-html-headings',
    unit: 1,
    section: 'HTML',
    topic: 'Headings, paragraphs, structural hierarchy',
    mappedResourceIds: ['u1-html-main'],
    mappedHint: 'code io HTML (17:17 Headings, 20:03 Paragraph, 22:30 pre)',
    bestVideo: {
      title: 'HTML Full Course in 2 Hours (Headings & Paragraphs @ 17:17)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '1:58:38',
      url: 'https://www.youtube.com/watch?v=3jkub2c0kLA&t=1037s',
      timestampNote: 'Starts @ 17:17'
    }
  },
  {
    id: 's1-html-breaks',
    unit: 1,
    section: 'HTML',
    topic: 'Line breaks (<br>) and non-breaking spaces (&nbsp;)',
    mappedResourceIds: ['u1-html-spacing', 'u1-html-main'],
    mappedHint: 'Collectiva #11 Text Breaking & Spacing + code io (37:04)',
    bestVideo: {
      title: '#11 Text Breaking and Spacing || HTML5 in Tamil',
      channel: 'Collectiva Knowledge Academy',
      language: 'Tamil',
      duration: '6:20',
      url: 'https://www.youtube.com/watch?v=IEZGKm0RoRg',
      timestampNote: 'Full 6m clip (<br> & &nbsp;)'
    }
  },
  {
    id: 's1-html-mark-lists',
    unit: 1,
    section: 'HTML',
    topic: 'mark tag, ordered/unordered lists',
    mappedResourceIds: ['u1-html-main'],
    mappedHint: 'code io HTML (1:00:23 mark Tag, 1:29:18 Lists)',
    bestVideo: {
      title: 'HTML Full Course in 2 Hours (mark @ 1:00:23, Lists @ 1:29:18)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '1:58:38',
      url: 'https://www.youtube.com/watch?v=3jkub2c0kLA&t=3623s',
      timestampNote: '1:00:23 mark · 1:29:18 lists'
    }
  },
  {
    id: 's1-html-links-img-div',
    unit: 1,
    section: 'HTML',
    topic: 'Hyperlinks, images, div, tables',
    mappedResourceIds: ['u1-html-main'],
    mappedHint: 'code io HTML (25:10 a, 28:57 img, 1:19:53 tables, 1:34:54 div)',
    bestVideo: {
      title: 'HTML Full Course in 2 Hours (Links, Images, Tables, div)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '1:58:38',
      url: 'https://www.youtube.com/watch?v=3jkub2c0kLA&t=1510s',
      timestampNote: '25:10 a · 28:57 img · 1:19:53 tables'
    }
  },
  {
    id: 's1-html-forms-action',
    unit: 1,
    section: 'HTML',
    topic: 'Forms, GET/POST, action',
    mappedResourceIds: ['u1-html-forms', 'u1-html-main'],
    mappedHint: 'CyberDude #20 HTML5 Forms (GET/POST) + code io (1:46:38)',
    bestVideo: {
      title: '#20 HTML5 Forms - (Tamil)(Tutorial) | CyberDude Networks',
      channel: 'CyberDude Networks Pvt. Ltd.',
      language: 'Tamil',
      duration: '9:31',
      url: 'https://www.youtube.com/watch?v=l5_g2_D4N-g',
      timestampNote: '9:31 full clip (GET/POST & action)'
    }
  },
  {
    id: 's1-html-inputs',
    unit: 1,
    section: 'HTML',
    topic: 'Text/password inputs, textarea, checkboxes',
    mappedResourceIds: ['u1-html-forms', 'u1-html-main'],
    mappedHint: 'CyberDude #47 Checkbox (JbaF1wJylbA) + Tamil Dev Password (_lRbR1jegL8) & Textarea (76Lsyy5XThc) + code io Forms',
    bestVideo: {
      title: '#47 - Handling Checkbox Input Elements - (தமிழில்) | CyberDude Networks',
      channel: 'CyberDude Networks Pvt. Ltd.',
      language: 'Tamil',
      duration: '12:33',
      url: 'https://www.youtube.com/watch?v=JbaF1wJylbA&t=189s',
      timestampNote: 'Checkboxes @ 3:09'
    },
    companionVideos: [
      {
        title: 'HTML Form Password Input Field Explained',
        channel: 'Tamil Developer',
        language: 'Tamil',
        duration: '1:48',
        url: 'https://www.youtube.com/watch?v=_lRbR1jegL8'
      },
      {
        title: 'HTML Textarea Field Explained',
        channel: 'Tamil Developer',
        language: 'Tamil',
        duration: '3:26',
        url: 'https://www.youtube.com/watch?v=76Lsyy5XThc'
      }
    ]
  },

  // ================= UNIT 1 — CSS & BOOTSTRAP =================
  {
    id: 's1-css-types',
    unit: 1,
    section: 'CSS & Bootstrap',
    topic: 'Inline/internal/external CSS',
    mappedResourceIds: ['u1-css-main'],
    mappedHint: 'code io CSS (22:55 Inline, 26:41 Internal, 28:55 External)',
    bestVideo: {
      title: 'CSS for Beginners in Tamil (Inline/Internal/External @ 22:55)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '3:43:36',
      url: 'https://www.youtube.com/watch?v=l0BTo4VGVVs&t=1375s',
      timestampNote: 'Starts @ 22:55'
    }
  },
  {
    id: 's1-css-classes-ids',
    unit: 1,
    section: 'CSS & Bootstrap',
    topic: 'Classes and IDs, type/class/ID selectors',
    mappedResourceIds: ['u1-css-main'],
    mappedHint: 'code io CSS (36:50 Types of Selectors, 3:07:10 Class Selectors)',
    bestVideo: {
      title: 'CSS for Beginners in Tamil (Selectors & Priority @ 36:50)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '3:43:36',
      url: 'https://www.youtube.com/watch?v=l0BTo4VGVVs&t=2210s',
      timestampNote: 'Starts @ 36:50'
    }
  },
  {
    id: 's1-css-combos',
    unit: 1,
    section: 'CSS & Bootstrap',
    topic: 'Selector combinations (parent/child & grouping selectors)',
    mappedResourceIds: ['u1-css-combinators'],
    mappedHint: "Tutor Joe's CSS slice (2:04:40 Parent/Child, 2:15:12 Grouping)",
    bestVideo: {
      title: "CSS Complete Tutorial in Tamil (Parent/Child & Grouping @ 2:04:40)",
      channel: "Tutor Joe's Stanley",
      language: 'Tamil',
      duration: '~23m slice',
      url: 'https://www.youtube.com/watch?v=8xpEuu0s1A4&t=7480s',
      timestampNote: '2:04:40 – 2:27:29'
    }
  },
  {
    id: 's1-css-fonts',
    unit: 1,
    section: 'CSS & Bootstrap',
    topic: 'Font properties & text alignment',
    mappedResourceIds: ['u1-css-main'],
    mappedHint: 'code io CSS (2:14:26 Text Formatting, 2:30:50 Fonts)',
    bestVideo: {
      title: 'CSS for Beginners in Tamil (Text & Font Properties @ 2:14:26)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '3:43:36',
      url: 'https://www.youtube.com/watch?v=l0BTo4VGVVs&t=8066s',
      timestampNote: '2:14:26 – 2:46:38'
    }
  },
  {
    id: 's1-bs-containers',
    unit: 1,
    section: 'CSS & Bootstrap',
    topic: 'Bootstrap .container and .container-fluid',
    mappedResourceIds: ['u1-bootstrap'],
    mappedHint: 'CyberDude #05 Bootstrap Containers (1:12 & 5:04)',
    bestVideo: {
      title: '#05 - Bootstrap Containers - (தமிழில்) | CyberDude Networks',
      channel: 'CyberDude Networks Pvt. Ltd.',
      language: 'Tamil',
      duration: '10:00',
      url: 'https://www.youtube.com/watch?v=M-6ey9nK-nc&t=72s',
      timestampNote: '1:12 .container · 5:04 .container-fluid'
    }
  },

  // ================= UNIT 1 — JAVASCRIPT & OOP =================
  {
    id: 's1-js-scripts-ops',
    unit: 1,
    section: 'JavaScript',
    topic: 'Inline/external scripts, variables, data types, arithmetic/relational/strict equality/logical operators',
    mappedResourceIds: ['u1-js-main'],
    mappedHint: 'Balachandra JS Ch 1–5 (0:00–1:44:16)',
    bestVideo: {
      title: 'JavaScript Tutorial for beginners in Tamil (Ch 1–5)',
      channel: 'Balachandra',
      language: 'Tamil',
      duration: '10:57:02',
      url: 'https://www.youtube.com/watch?v=toymwoKBtbM&t=2248s',
      timestampNote: '37:28 Link JS · 0:00–1:44:16 Basics'
    }
  },
  {
    id: 's1-js-flow',
    unit: 1,
    section: 'JavaScript',
    topic: 'if-else, switch, for, continue, while',
    mappedResourceIds: ['u1-js-main'],
    mappedHint: 'Balachandra JS (1:57:27 If, 2:18:54 Switch, 3:13:39 Loops)',
    bestVideo: {
      title: 'JavaScript Tutorial in Tamil (If/Switch/Loops @ 1:57:27)',
      channel: 'Balachandra',
      language: 'Tamil',
      duration: '10:57:02',
      url: 'https://www.youtube.com/watch?v=toymwoKBtbM&t=7047s',
      timestampNote: '1:57:27 If · 2:18:54 Switch · 3:13:39 Loops'
    }
  },
  {
    id: 's1-js-dom-methods',
    unit: 1,
    section: 'JavaScript',
    topic: 'DOM methods (getElementById, querySelector, properties)',
    mappedResourceIds: ['u1-js-dom'],
    mappedHint: 'CyberDude JS DOM #07, #12, #15 (NRl7nF4vIFw, khi85Y4ylCw, H1MSkS_mAPk)',
    bestVideo: {
      title: '#15 - DOM Query Selector (querySelector / querySelectorAll)',
      channel: 'CyberDude Networks Pvt. Ltd.',
      language: 'Tamil',
      duration: '9:37',
      url: 'https://www.youtube.com/watch?v=H1MSkS_mAPk',
      timestampNote: 'querySelector() · Companion clips cover getElementById & DOM props'
    },
    companionVideos: [
      {
        title: '#12 - getElementById() Selector',
        channel: 'CyberDude Networks Pvt. Ltd.',
        language: 'Tamil',
        duration: '22:13',
        url: 'https://www.youtube.com/watch?v=khi85Y4ylCw'
      },
      {
        title: '#07 - DOM Properties & Methods',
        channel: 'CyberDude Networks Pvt. Ltd.',
        language: 'Tamil',
        duration: '21:49',
        url: 'https://www.youtube.com/watch?v=NRl7nF4vIFw'
      }
    ]
  },
  {
    id: 's1-js-dom-create',
    unit: 1,
    section: 'JavaScript',
    topic: 'Creating/manipulating DOM elements & HTML content (createElement, innerHTML, textContent, append, remove)',
    mappedResourceIds: ['u1-js-dom'],
    mappedHint: 'CyberDude JS DOM #16 Creating Elements (lT1S6yUacgQ) + #17/#18/#20/#24',
    bestVideo: {
      title: '#16 - Creating DOM elements using Javascript (createElement)',
      channel: 'CyberDude Networks Pvt. Ltd.',
      language: 'Tamil',
      duration: '34:35',
      url: 'https://www.youtube.com/watch?v=lT1S6yUacgQ&t=529s',
      timestampNote: 'Starts @ 8:49 createElement()'
    }
  },
  {
    id: 's1-js-this',
    unit: 1,
    section: 'JavaScript OOP',
    topic: 'this keyword (objects, constructors, object methods, bind/call/apply)',
    mappedResourceIds: ['u1-js-oop'],
    mappedHint: "CyberDude #81 Understanding 'this' keyword + #82 Passing this",
    bestVideo: {
      title: "#81 - Understanding Javascript 'this' keyword - (தமிழில்)",
      channel: 'CyberDude Networks Pvt. Ltd.',
      language: 'Tamil',
      duration: '13:15',
      url: 'https://www.youtube.com/watch?v=ZHNe8gqqCAg&t=81s',
      timestampNote: 'Starts @ 1:21 · Watch #82 next for bind/call/apply'
    },
    companionVideos: [
      {
        title: '#82 - Passing this keyword (Best Practices)',
        channel: 'CyberDude Networks Pvt. Ltd.',
        language: 'Tamil',
        duration: '9:07',
        url: 'https://www.youtube.com/watch?v=tWDtAXhcAac'
      }
    ]
  },
  {
    id: 's1-js-oop',
    unit: 1,
    section: 'JavaScript OOP',
    topic: 'Objects, constructors, classes, inheritance, encapsulation (#), polymorphism',
    mappedResourceIds: ['u1-js-oop', 'u1-js-main'],
    mappedHint: 'Logic First Tamil OOP (k-U1kvjCNIE) + CyberDude OOP Library App (dWO68DJdxj0)',
    bestVideo: {
      title: 'Object Oriented Programming in JS | Inheritance, Get/Set & Overriding',
      channel: 'Logic First Tamil',
      language: 'Tamil',
      duration: '41:46',
      url: 'https://www.youtube.com/watch?v=k-U1kvjCNIE',
      timestampNote: '2:35 Classes · 16:25 Inheritance · 22:25 Overriding · 31:58 Get/Set'
    },
    companionVideos: [
      {
        title: '#23 - JS OOP Library App (4 Pillars + Encapsulation)',
        channel: 'CyberDude Networks Pvt. Ltd.',
        language: 'Tamil',
        duration: '1:15:04',
        url: 'https://www.youtube.com/watch?v=dWO68DJdxj0&t=54s'
      }
    ]
  },

  // ================= UNIT 1 — TYPESCRIPT =================
  {
    id: 's1-ts-intro',
    unit: 1,
    section: 'TypeScript',
    topic: 'Advantages over JavaScript, compiler/transpilation, static/core types',
    mappedResourceIds: ['u1-ts-main'],
    mappedHint: 'JVL code TS (4:04 Intro, 6:22 tsc Setup, 10:58–31:44 Static Types)',
    bestVideo: {
      title: 'TypeScript Crash Course in Tamil (Intro, Compiler & Core Types)',
      channel: 'JVL code',
      language: 'Tamil',
      duration: '3:17:08',
      url: 'https://www.youtube.com/watch?v=jrFZkfDmq2I&t=244s',
      timestampNote: 'Starts @ 4:04'
    }
  },
  {
    id: 's1-ts-scope',
    unit: 1,
    section: 'TypeScript',
    topic: 'Block, function & global scope',
    mappedResourceIds: ['u1-ts-supplements', 'u1-js-main'],
    mappedHint: 'Dave Gray Scope (_E96W6ivHng) + Balachandra Ch 14 Scope (4:15:39 Tamil)',
    bestVideo: {
      title: 'var let const in Javascript Scope | Global, Function & Block Scope',
      channel: 'Dave Gray',
      language: 'English',
      duration: '16:20',
      url: 'https://www.youtube.com/watch?v=_E96W6ivHng',
      timestampNote: 'Full 16m scope breakdown (identical in TypeScript)'
    },
    companionVideos: [
      {
        title: 'Scope Explained (Ch 14 @ 4:15:39)',
        channel: 'Balachandra',
        language: 'Tamil',
        duration: 'Ch 14',
        url: 'https://www.youtube.com/watch?v=toymwoKBtbM&t=15339s'
      }
    ]
  },
  {
    id: 's1-ts-fn-arrow',
    unit: 1,
    section: 'TypeScript',
    topic: 'Functions & arrow functions',
    mappedResourceIds: ['u1-ts-main', 'u1-js-main'],
    mappedHint: 'JVL TS Functions (jrFZkfDmq2I&t=2447s) + CyberDude ES6 Arrow Functions (WvyPf0-gIqU)',
    bestVideo: {
      title: 'TypeScript Crash Course in Tamil (Typed Functions @ 40:47)',
      channel: 'JVL code',
      language: 'Tamil',
      duration: '3:17:08',
      url: 'https://www.youtube.com/watch?v=jrFZkfDmq2I&t=2447s',
      timestampNote: 'Typed Params @ 40:47 · Watch CyberDude clip for arrow syntax'
    },
    companionVideos: [
      {
        title: '#10 - ES6+ Arrow Functions in Tamil',
        channel: 'CyberDude Networks Pvt. Ltd.',
        language: 'Tamil',
        duration: '24:31',
        url: 'https://www.youtube.com/watch?v=WvyPf0-gIqU&t=319s'
      }
    ],
    gapNote: 'Combine typed parameters & return types from JVL TS (40:47) with arrow function syntax (`const fn = (x: number): number => x * 2`).'
  },
  {
    id: 's1-ts-generics',
    unit: 1,
    section: 'TypeScript',
    topic: 'Generic functions',
    mappedResourceIds: ['u1-ts-main'],
    mappedHint: 'JVL code TS (2:31:44 Generics)',
    bestVideo: {
      title: 'TypeScript Crash Course in Tamil (Generics @ 2:31:44)',
      channel: 'JVL code',
      language: 'Tamil',
      duration: '3:17:08',
      url: 'https://www.youtube.com/watch?v=jrFZkfDmq2I&t=9104s',
      timestampNote: 'Starts @ 2:31:44'
    }
  },
  {
    id: 's1-ts-typeof-keyof',
    unit: 1,
    section: 'TypeScript',
    topic: 'typeof, keyof & safe property access',
    mappedResourceIds: ['u1-ts-supplements'],
    mappedHint: 'Dave Gray Index Signatures & keyof (2eAqXLi8q70) + tapaScript typeof (dHmM4hmbzzQ) + selva ?. (63IUiEHv_H0)',
    bestVideo: {
      title: 'Typescript Index Signatures, keyof Assertions & Record',
      channel: 'Dave Gray',
      language: 'English',
      duration: '20:33',
      url: 'https://www.youtube.com/watch?v=2eAqXLi8q70&t=820s',
      timestampNote: 'keyof Assertions @ 13:40 · Pair w/ Optional Chaining (?.)'
    },
    companionVideos: [
      {
        title: 'Optional Chaining (?.) Safe Property Access',
        channel: 'selva tutorials',
        language: 'Tamil',
        duration: '3:54',
        url: 'https://www.youtube.com/watch?v=63IUiEHv_H0'
      },
      {
        title: '6 Type Narrowing Techniques (typeof @ 4:52)',
        channel: 'tapaScript by Tapas Adhikary',
        language: 'English',
        duration: '38:27',
        url: 'https://www.youtube.com/watch?v=dHmM4hmbzzQ&t=292s'
      }
    ]
  },
  {
    id: 's1-ts-narrowing',
    unit: 1,
    section: 'TypeScript',
    topic: 'Type narrowing',
    mappedResourceIds: ['u1-ts-supplements'],
    mappedHint: 'tapaScript 6 Type Narrowing Techniques (dHmM4hmbzzQ)',
    bestVideo: {
      title: 'TypeScript Course || 6 Type Narrowing Techniques',
      channel: 'tapaScript by Tapas Adhikary',
      language: 'English',
      duration: '38:27',
      url: 'https://www.youtube.com/watch?v=dHmM4hmbzzQ&t=292s',
      timestampNote: 'Starts @ 4:52 (typeof, in, instanceof, predicates)'
    }
  },
  {
    id: 's1-ts-enums-obj',
    unit: 1,
    section: 'TypeScript',
    topic: 'Enums & object properties',
    mappedResourceIds: ['u1-ts-main'],
    mappedHint: 'JVL code TS (33:50 Enums, 54:08 Interfaces / Object Properties)',
    bestVideo: {
      title: 'TypeScript Crash Course in Tamil (Enums @ 33:50, Interfaces @ 54:08)',
      channel: 'JVL code',
      language: 'Tamil',
      duration: '3:17:08',
      url: 'https://www.youtube.com/watch?v=jrFZkfDmq2I&t=2030s',
      timestampNote: '33:50 Enums · 54:08 Interfaces'
    }
  },
  {
    id: 's1-ts-modules-async',
    unit: 1,
    section: 'TypeScript',
    topic: 'Modules, asynchronous functions & callbacks',
    mappedResourceIds: ['u1-ts-supplements', 'u1-js-main'],
    mappedHint: 'Jack Herrington Async TS (VcOMq3LQtBU) + Net Ninja TS #14 Modules (EpOPR03z4Vw) + Balachandra Callbacks (5hwdCPRcSMk)',
    bestVideo: {
      title: 'Mastering async code with Typescript and Javascript',
      channel: 'Jack Herrington',
      language: 'English',
      duration: '38:48',
      url: 'https://www.youtube.com/watch?v=VcOMq3LQtBU',
      timestampNote: 'Typed async/await & Promises · Modules & Tamil Callbacks beside'
    },
    companionVideos: [
      {
        title: 'TypeScript Tutorial #14 - Modules',
        channel: 'Net Ninja',
        language: 'English',
        duration: '6:37',
        url: 'https://www.youtube.com/watch?v=EpOPR03z4Vw'
      },
      {
        title: 'Asynchronous JS (Callbacks & Promises)',
        channel: 'Balachandra',
        language: 'Tamil',
        duration: '1:35:45',
        url: 'https://www.youtube.com/watch?v=5hwdCPRcSMk&t=265s'
      }
    ]
  },
  {
    id: 's1-ts-compat-spread',
    unit: 1,
    section: 'TypeScript',
    topic: 'Type compatibility & spread operator',
    mappedResourceIds: ['u1-ts-main', 'u1-ts-supplements'],
    mappedHint: 'JVL TS Duck Typing (jrFZkfDmq2I&t=1390s) + CyberDude #26 Spread Operator (ufOgldNVW0Q)',
    bestVideo: {
      title: 'TypeScript Crash Course in Tamil (Duck Typing / Type Compatibility @ 23:10)',
      channel: 'JVL code',
      language: 'Tamil',
      duration: '3:17:08',
      url: 'https://www.youtube.com/watch?v=jrFZkfDmq2I&t=1390s',
      timestampNote: 'Compatibility @ 23:10 · Watch Spread Operator next'
    },
    companionVideos: [
      {
        title: '#26 - Learn Javascript Spread Operator in Tamil',
        channel: 'CyberDude Networks Pvt. Ltd.',
        language: 'Tamil',
        duration: '21:28',
        url: 'https://www.youtube.com/watch?v=ufOgldNVW0Q&t=344s'
      }
    ]
  },
  {
    id: 's1-ts-utility-testing',
    unit: 1,
    section: 'TypeScript',
    topic: 'Utility types for unit testing',
    mappedResourceIds: ['u1-ts-supplements'],
    mappedHint: 'Dave Gray Utility Types (YN4RoihmVKM) + SingleStore TS Jest Mocks (t8sKU918DDk&t=1166s)',
    bestVideo: {
      title: 'Typescript Utility Types | TS Beginners Tutorial',
      channel: 'Dave Gray',
      language: 'English',
      duration: '25:11',
      url: 'https://www.youtube.com/watch?v=YN4RoihmVKM',
      timestampNote: 'Partial, Pick, Omit, ReturnType · Combine w/ Jest Mocking'
    },
    companionVideos: [
      {
        title: 'Unit Testing & Mocking in TypeScript with Jest (@ 19:26)',
        channel: 'SingleStore',
        language: 'English',
        duration: '42:13',
        url: 'https://www.youtube.com/watch?v=t8sKU918DDk&t=1166s'
      }
    ],
    gapNote: 'Watch Dave Gray Utility Types (Partial/Pick/Omit/ReturnType), then SingleStore Jest Mocking (19:26) + Exercise 3 for typed mock builders.'
  },

  // ================= UNIT 2 — REACT FOUNDATIONS =================
  {
    id: 's2-features-vdom-jsx',
    unit: 2,
    section: 'React Core',
    topic: 'React features & benefits, JSX syntax/attributes/return values, Virtual DOM',
    mappedResourceIds: ['u2-react-main'],
    mappedHint: 'code io React (0:20 Features, 10:31 Virtual DOM, 34:17 JSX)',
    bestVideo: {
      title: 'React for Beginners in Tamil (What is React, VDOM & JSX)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '10:45:38',
      url: 'https://www.youtube.com/watch?v=01bEb7R-F4s&t=20s',
      timestampNote: '0:20 Features · 10:31 VDOM · 34:17 JSX'
    }
  },
  {
    id: 's2-components-props',
    unit: 2,
    section: 'React Core',
    topic: 'Creating/rendering components, arrow function components, props, multiple props, component composition',
    mappedResourceIds: ['u2-react-main'],
    mappedHint: 'code io React (34:17 Components, 1:10:20 Multiple Props & Composition)',
    bestVideo: {
      title: 'React for Beginners in Tamil (Components @ 34:17 & Props @ 1:10:20)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '10:45:38',
      url: 'https://www.youtube.com/watch?v=01bEb7R-F4s&t=2057s',
      timestampNote: '34:17 Components · 1:10:20 Props'
    }
  },
  {
    id: 's2-hooks-usestate',
    unit: 2,
    section: 'State & Effects',
    topic: 'Hooks, useState, dynamic state updates',
    mappedResourceIds: ['u2-react-main'],
    mappedHint: 'code io React (2:44:57 useState, 6:04:35 Updater Function)',
    bestVideo: {
      title: 'React for Beginners in Tamil (useState Hook @ 2:44:57)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '10:45:38',
      url: 'https://www.youtube.com/watch?v=01bEb7R-F4s&t=9897s',
      timestampNote: '2:44:57 useState · 6:04:35 Dynamic Updates'
    }
  },
  {
    id: 's2-lifecycle-useeffect',
    unit: 2,
    section: 'State & Effects',
    topic: 'Component lifecycle, side effects, useEffect, execution control and cleanup',
    mappedResourceIds: ['u2-react-main', 'u2-class-and-arrays'],
    mappedHint: 'code io React (3:29:34 useEffect, 6:04:35 Cleanup, 7:27:35 Lifecycle)',
    bestVideo: {
      title: 'React for Beginners in Tamil (useEffect @ 3:29:34 & Lifecycle @ 7:27:35)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '10:45:38',
      url: 'https://www.youtube.com/watch?v=01bEb7R-F4s&t=12574s',
      timestampNote: '3:29:34 useEffect · 6:04:35 Cleanup · 7:27:35 Lifecycle'
    }
  },
  {
    id: 's2-events-handlers',
    unit: 2,
    section: 'Events & Props',
    topic: 'Events, event objects, passing handlers as props',
    mappedResourceIds: ['u2-react-main'],
    mappedHint: 'code io React (2:26:49 Click Events, 3:12:21 Methods as Props, 5:05:14 onChange)',
    bestVideo: {
      title: 'React for Beginners in Tamil (Events @ 2:26:49 & Methods as Props @ 3:12:21)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '10:45:38',
      url: 'https://www.youtube.com/watch?v=01bEb7R-F4s&t=8809s',
      timestampNote: '2:26:49 Events · 3:12:21 Handlers as Props'
    }
  },
  {
    id: 's2-conditional-lists-filter',
    unit: 2,
    section: 'Lists & Rendering',
    topic: 'Conditional rendering, lists, keys, filtering, adding/removing items & rendering arrays of objects',
    mappedResourceIds: ['u2-react-main', 'u2-class-and-arrays'],
    mappedHint: 'code io (1:33:40–2:17:30, 10:00:29 CRUD) + JVL Arrays (EVdh8DCLnA0&t=10905s)',
    bestVideo: {
      title: 'React for Beginners in Tamil (Conditional, Lists, Keys & Filtering @ 1:33:40)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '10:45:38',
      url: 'https://www.youtube.com/watch?v=01bEb7R-F4s&t=5620s',
      timestampNote: '1:33:40 – 2:26:49 Lists & Filtering'
    },
    companionVideos: [
      {
        title: 'Immutable Array Add/Remove Updates (@ 3:01:45)',
        channel: 'JVL code',
        language: 'Tamil',
        duration: '12m slice',
        url: 'https://www.youtube.com/watch?v=EVdh8DCLnA0&t=10905s'
      }
    ]
  },
  {
    id: 's2-practice-login',
    unit: 2,
    section: 'Unit 2 Practice',
    isPractice: true,
    topic: 'Login and validation components, toggle login status',
    mappedResourceIds: ['u2-react-main', 'u5-testing'],
    mappedHint: 'goCoder Login Form Authentication (xpHI4q9_MQQ) + JVL Login Form (8ODJ2GpXJsY&t=136s)',
    bestVideo: {
      title: 'Login Form Authentication and Routing | React Beginners Series in Tamil',
      channel: 'goCoder',
      language: 'Tamil',
      duration: '18:42',
      url: 'https://www.youtube.com/watch?v=xpHI4q9_MQQ',
      timestampNote: '18m login validation demo · Also JVL 2:16'
    }
  },
  {
    id: 's2-practice-badges-roles',
    unit: 2,
    section: 'Unit 2 Practice',
    isPractice: true,
    topic: 'Student lists with status badges, displaying user roles',
    mappedResourceIds: ['u2-react-main'],
    mappedHint: 'code io Conditional Rendering + map (1:33:40–2:17:30) + Live Roster Sandbox & Ex. 4',
    bestVideo: {
      title: 'React for Beginners in Tamil (Conditional Badges & Filtered Arrays @ 1:33:40)',
      channel: 'code io - Tamil',
      language: 'Tamil',
      duration: '10:45:38',
      url: 'https://www.youtube.com/watch?v=01bEb7R-F4s&t=5620s',
      timestampNote: '1:33:40 – 2:26:49 · Complete in Exercise 4'
    },
    gapNote: 'Domain-specific student badge/role prompt is implemented live in Labs Sandbox 1 and Exercise 4.'
  },

  // ================= UNIT 3 — FORMS, ROUTING & APIS =================
  {
    id: 's3-controlled-forms',
    unit: 3,
    section: 'Forms',
    topic: 'Controlled components, two-way binding, multiple inputs, form submission, single-state-object forms',
    mappedResourceIds: ['u3-controlled-forms'],
    mappedHint: 'JVL code Forms (3:30:39–4:22:54)',
    bestVideo: {
      title: 'React JS Course in Tamil (Multiple Inputs & Single-State Form @ 3:30:39)',
      channel: 'JVL code',
      language: 'Tamil',
      duration: '~52m slice',
      url: 'https://www.youtube.com/watch?v=EVdh8DCLnA0&t=12639s',
      timestampNote: 'Watch 3:30:39 – 4:22:54'
    }
  },
  {
    id: 's3-uncontrolled-useref',
    unit: 3,
    section: 'Forms',
    topic: 'Uncontrolled components & useRef',
    mappedResourceIds: ['u3-useref'],
    mappedHint: 'Tech with Mathan #8 (2:06 Uncontrolled vs 10:08 Controlled) + Tamil Coding Wizard (82ud9Hzg8t4)',
    bestVideo: {
      title: '#8 React JS Forms | Controlled Forms & Un-Controlled Forms in Tamil',
      channel: 'Tech with Mathan',
      language: 'Tamil',
      duration: '22:14',
      url: 'https://www.youtube.com/watch?v=UEH6hs76aVY&t=126s',
      timestampNote: 'Starts @ 2:06 Uncontrolled'
    },
    companionVideos: [
      {
        title: 'React useRef Hook Explained with Examples',
        channel: 'Tamil Coding Wizard',
        language: 'Tamil',
        duration: '18:09',
        url: 'https://www.youtube.com/watch?v=82ud9Hzg8t4&t=640s'
      }
    ]
  },
  {
    id: 's3-rhf-validation',
    unit: 3,
    section: 'Forms',
    topic: 'Form validation & react-hook-form',
    mappedResourceIds: ['u3-rhf'],
    mappedHint: 'Think Digital RHF v7 (e84wUqogzAA) + Code Complete RHF Chapters (5B3f4I98kHs)',
    bestVideo: {
      title: 'React Form Validation Using React Hook Form | Tamil',
      channel: 'Think Digital',
      language: 'Tamil',
      duration: '19:43',
      url: 'https://www.youtube.com/watch?v=e84wUqogzAA',
      timestampNote: 'Full 19m RHF v7 in Tamil'
    },
    companionVideos: [
      {
        title: 'React Hook Form Validation Rules (English)',
        channel: 'Code Complete',
        language: 'English',
        duration: '22:27',
        url: 'https://www.youtube.com/watch?v=5B3f4I98kHs'
      }
    ]
  },
  {
    id: 's3-router-core',
    unit: 3,
    section: 'Routing',
    topic: 'Client-side routing, React Router core components, dynamic routes, URL parameters, useParams, nested routes, redirects',
    mappedResourceIds: ['u3-router'],
    mappedHint: "Tutor Joe's React Router (peancb3Dffc: 8:56 BrowserRouter, 26:39 Redirects, 34:24 Nested, 54:56 Params)",
    bestVideo: {
      title: "React Router Complete Tutorial in Tamil | Tutor Joe's Stanley",
      channel: "Tutor Joe's Stanley",
      language: 'Tamil',
      duration: '1:09:18',
      url: 'https://www.youtube.com/watch?v=peancb3Dffc&t=536s',
      timestampNote: 'Starts @ 8:56 BrowserRouter -> 54:56 Params'
    }
  },
  {
    id: 's3-private-routes',
    unit: 3,
    section: 'Routing',
    topic: 'Private / protected routes',
    mappedResourceIds: ['u3-router', 'u3-axios'],
    mappedHint: 'JVL Block Access (@ 2:50:14 Tamil) + Codevolution #15 Authentication & Protected Routes (X8eAbu1RWZ4)',
    bestVideo: {
      title: 'Block Access & Protected Dashboard Route in Tamil (@ 2:50:14)',
      channel: 'JVL code',
      language: 'Tamil',
      duration: '2:58:38',
      url: 'https://www.youtube.com/watch?v=zgYd2VlP97g&t=10214s',
      timestampNote: 'Starts @ 2:50:14 Block Access · English v6 guide next'
    },
    companionVideos: [
      {
        title: 'React Router #15 - Authentication & Protected Routes',
        channel: 'Codevolution',
        language: 'English',
        duration: '19:46',
        url: 'https://www.youtube.com/watch?v=X8eAbu1RWZ4'
      }
    ]
  },
  {
    id: 's3-rest-promises',
    unit: 3,
    section: 'APIs & Axios',
    topic: 'REST APIs, HTTP requests & promises',
    mappedResourceIds: ['u1-js-main', 'u2-react-main'],
    mappedHint: 'Balachandra Promises & API Fetch (5hwdCPRcSMk 11:47–51:55) + code io Fetch (01bEb7R-F4s 3:56:03)',
    bestVideo: {
      title: 'Asynchronous JavaScript in Tamil (Promises & Fetching @ 11:47)',
      channel: 'Balachandra',
      language: 'Tamil',
      duration: '1:35:45',
      url: 'https://www.youtube.com/watch?v=5hwdCPRcSMk&t=707s',
      timestampNote: '11:47 Promises · 40:55 Fetching'
    }
  },
  {
    id: 's3-axios-crud',
    unit: 3,
    section: 'APIs & Axios',
    topic: 'Axios GET/POST/PUT/DELETE',
    mappedResourceIds: ['u3-axios'],
    mappedHint: 'Tamil Skillhub Axios (O7DBVCiqrzU GET/POST) + Dave Gray Axios CRUD (ZEKBDXGnD4s GET/POST/PUT/DELETE)',
    bestVideo: {
      title: 'React Axios API Requests (Full GET/POST/PUT/DELETE CRUD)',
      channel: 'Dave Gray',
      language: 'English',
      duration: '38:31',
      url: 'https://www.youtube.com/watch?v=ZEKBDXGnD4s&t=428s',
      timestampNote: 'Starts @ 7:08 CRUD'
    },
    companionVideos: [
      {
        title: 'Mastering Axios in React (GET/POST in Tamil)',
        channel: 'Tamil Skillhub',
        language: 'Tamil',
        duration: '39:09',
        url: 'https://www.youtube.com/watch?v=O7DBVCiqrzU'
      }
    ]
  },
  {
    id: 's3-axios-interceptors',
    unit: 3,
    section: 'APIs & Axios',
    topic: 'Axios interceptors, headers & authorization tokens',
    mappedResourceIds: ['u3-axios'],
    mappedHint: 'Tamil Skillhub Axios Auth & Interceptors (O7DBVCiqrzU) + Tekcasts Session 30 (rnlIxQCixrk)',
    bestVideo: {
      title: 'Mastering Axios in React: API Requests, Auth & Interceptors (Tamil)',
      channel: 'Tamil Skillhub',
      language: 'Tamil',
      duration: '39:09',
      url: 'https://www.youtube.com/watch?v=O7DBVCiqrzU',
      timestampNote: 'Auth headers + Interceptors'
    },
    companionVideos: [
      {
        title: 'Session 30: Axios Request/Response Interceptors (YouTube)',
        channel: 'Tekcasts Tamil',
        language: 'Tamil',
        duration: '12:22',
        url: 'https://www.youtube.com/watch?v=rnlIxQCixrk'
      }
    ]
  },
  {
    id: 's3-rxjs',
    unit: 3,
    section: 'Reactive Streams',
    topic: 'Observables using RxJS',
    mappedResourceIds: ['u3-rxjs'],
    mappedHint: 'Monsterlessons Standalone RxJS (yJdh1_FbtjU) + Code நண்பன் Tamil (IaNGI_3JFP8)',
    bestVideo: {
      title: "Beginner's RxJS Tutorial: Observables, of/from & Promises Comparison",
      channel: 'Monsterlessons Academy',
      language: 'English',
      duration: '37:41',
      url: 'https://www.youtube.com/watch?v=yJdh1_FbtjU&t=450s',
      timestampNote: '7:30 Observable · 20:35 vs Promises'
    },
    companionVideos: [
      {
        title: 'Observable Concept Explained in Tamil',
        channel: 'Code நண்பன்',
        language: 'Tamil',
        duration: '23:02',
        url: 'https://www.youtube.com/watch?v=IaNGI_3JFP8'
      }
    ]
  },
  {
    id: 's3-practice-api-summary',
    unit: 3,
    section: 'Unit 3 Practice',
    isPractice: true,
    topic: 'Login forms with APIs, private routes, navigation, account summaries using useEffect and Axios',
    mappedResourceIds: ['u3-axios', 'u3-router'],
    mappedHint: 'JVL code React Login & Register (zgYd2VlP97g: 1:52:14 Login API, 2:26:09 Getting User Details, 2:50:14 Block Access)',
    bestVideo: {
      title: 'React Login & Register in Tamil (API, Axios, Router & User Details Dashboard)',
      channel: 'JVL code',
      language: 'Tamil',
      duration: '2:58:38',
      url: 'https://www.youtube.com/watch?v=zgYd2VlP97g&t=6734s',
      timestampNote: '1:52:14 Login API · 2:26:09 User Details · 2:50:14 Protected Route'
    }
  },
  {
    id: 's3-practice-useref-fetch',
    unit: 3,
    section: 'Unit 3 Practice',
    isPractice: true,
    topic: 'Controlled inputs, reading inputs with useRef and fetching user data',
    mappedResourceIds: ['u3-useref', 'u3-axios'],
    mappedHint: 'Tamil Coding Wizard useRef (82ud9Hzg8t4) + JVL Fetching User Details (zgYd2VlP97g&t=8769s) + Mathan #8 (UEH6hs76aVY)',
    bestVideo: {
      title: 'React useRef Hook Explained in Tamil (DOM Access @ 10:40)',
      channel: 'Tamil Coding Wizard',
      language: 'Tamil',
      duration: '18:09',
      url: 'https://www.youtube.com/watch?v=82ud9Hzg8t4&t=640s',
      timestampNote: 'useRef DOM read @ 10:40 · Fetch User Data & Controlled Form beside'
    },
    companionVideos: [
      {
        title: 'Fetch Logged-in User Details (@ 2:26:09 Tamil)',
        channel: 'JVL code',
        language: 'Tamil',
        duration: '2:58:38',
        url: 'https://www.youtube.com/watch?v=zgYd2VlP97g&t=8769s'
      },
      {
        title: '#8 Controlled & Un-Controlled Forms (Tamil)',
        channel: 'Tech with Mathan',
        language: 'Tamil',
        duration: '22:14',
        url: 'https://www.youtube.com/watch?v=UEH6hs76aVY'
      }
    ]
  },

  // ================= UNIT 4 — ADVANCED REACT =================
  {
    id: 's4-error-boundaries',
    unit: 4,
    section: 'Error Boundaries',
    topic: 'React errors, unhandled errors, error boundaries, fallback UI, getDerivedStateFromError',
    mappedResourceIds: ['u4-error-boundary', 'u2-class-and-arrays'],
    mappedHint: 'Tekcasts Session 20 (hyedI-Q5aLs) + Code Tamizha (G6j3mIXiyRY) + JVL Class base (EVdh8DCLnA0&t=4311s)',
    bestVideo: {
      title: 'ReactJS (Tamil) - Error Boundary - Session 20 (getDerivedStateFromError)',
      channel: 'Tekcasts Tamil',
      language: 'Tamil',
      duration: '13:54',
      url: 'https://www.youtube.com/watch?v=hyedI-Q5aLs',
      timestampNote: 'getDerivedStateFromError · Class prereq next'
    },
    companionVideos: [
      {
        title: 'Class Component Syntax Prereq (@ 1:11:51)',
        channel: 'JVL code',
        language: 'Tamil',
        duration: '18m slice',
        url: 'https://www.youtube.com/watch?v=EVdh8DCLnA0&t=4311s'
      },
      {
        title: 'React Error Boundary & Limitations (Tamil)',
        channel: 'Code Tamizha Code',
        language: 'Tamil',
        duration: '21:56',
        url: 'https://www.youtube.com/watch?v=G6j3mIXiyRY'
      }
    ]
  },
  {
    id: 's4-hoc',
    unit: 4,
    section: 'Reusability',
    topic: 'Reusable logic, higher-order components, HOC structure/creation, rules/best practices',
    mappedResourceIds: ['u4-hoc-renderprops'],
    mappedHint: 'Tamil Skillhub HOC (J8Si-ZfE4RE) + Codevolution #33–35 (B6aNv8nkUSw, rsBQj6X7UK8, l8V59zIdBXU)',
    bestVideo: {
      title: 'Higher Order Component in React Js | Tamil Skillhub (+ Codevolution #33–35)',
      channel: 'Tamil Skillhub',
      language: 'Tamil',
      duration: '11:38',
      url: 'https://www.youtube.com/watch?v=J8Si-ZfE4RE',
      timestampNote: 'Intro in Tamil · Rules & prop spreading next'
    },
    companionVideos: [
      {
        title: 'ReactJS #34 - Higher Order Components (Part 2 Props)',
        channel: 'Codevolution',
        language: 'English',
        duration: '12:38',
        url: 'https://www.youtube.com/watch?v=rsBQj6X7UK8'
      }
    ]
  },
  {
    id: 's4-hoc-vs-rp',
    unit: 4,
    section: 'Reusability',
    topic: 'HOCs versus render props',
    mappedResourceIds: ['u4-hoc-renderprops'],
    mappedHint: 'Codevolution #36–37 Render Props (NdapMDgNhtE & EZil2OTyB4w)',
    bestVideo: {
      title: 'ReactJS Tutorial - 36 - Render Props (Part 1)',
      channel: 'Codevolution',
      language: 'English',
      duration: '4:57',
      url: 'https://www.youtube.com/watch?v=NdapMDgNhtE',
      timestampNote: 'Part 1 Intro · Watch Part 2 next'
    },
    companionVideos: [
      {
        title: 'ReactJS Tutorial - 37 - Render Props (Part 2)',
        channel: 'Codevolution',
        language: 'English',
        duration: '11:09',
        url: 'https://www.youtube.com/watch?v=EZil2OTyB4w'
      }
    ]
  },
  {
    id: 's4-perf-lazy',
    unit: 4,
    section: 'Performance',
    topic: 'Performance optimization introduction, code splitting and lazy loading',
    mappedResourceIds: ['u4-lazy'],
    mappedHint: 'Tekcasts Session 31 Lazy Loading (LV9wRhA0UCs) + Codevolution #14 Route Lazy Loading (MJn4W7pR6RU)',
    bestVideo: {
      title: 'ReactJS (Tamil) - Lazy Loading and Suspense - Code Splitting - Session 31',
      channel: 'Tekcasts Tamil',
      language: 'Tamil',
      duration: '11:05',
      url: 'https://www.youtube.com/watch?v=LV9wRhA0UCs',
      timestampNote: 'React.lazy() & Suspense'
    },
    companionVideos: [
      {
        title: 'React Router #14 - Lazy Loading Routes',
        channel: 'Codevolution',
        language: 'English',
        duration: '6:53',
        url: 'https://www.youtube.com/watch?v=MJn4W7pR6RU'
      }
    ]
  },
  {
    id: 's4-react-query',
    unit: 4,
    section: 'Server State',
    topic: 'React Query setup, useQuery, query keys, query functions, refetching & query invalidation',
    mappedResourceIds: ['u4-react-query'],
    mappedHint: 'Anton Ep18 Tamil (jrUxRDHhBEg) + tapaScript TanStack v5 (Hu1dtgK_CkU) + PedroTech Refetch (mqV5OvbyXcM&t=711s)',
    bestVideo: {
      title: 'React Query Tutorial 2026 (TanStack v5 Setup, useQuery & Invalidation)',
      channel: 'tapaScript by Tapas Adhikary',
      language: 'English',
      duration: '47:41',
      url: 'https://www.youtube.com/watch?v=Hu1dtgK_CkU&t=399s',
      timestampNote: 'Starts @ 6:39 (v5 syntax)'
    },
    companionVideos: [
      {
        title: 'How to Use React Query in Tamil (Ep18)',
        channel: 'Anton Francis Jeejo',
        language: 'Tamil',
        duration: '36:45',
        url: 'https://www.youtube.com/watch?v=jrUxRDHhBEg'
      },
      {
        title: 'TanStack Query Refetch & Lazy Queries (@ 11:51)',
        channel: 'PedroTech',
        language: 'English',
        duration: '41:29',
        url: 'https://www.youtube.com/watch?v=mqV5OvbyXcM&t=711s'
      }
    ]
  },
  {
    id: 's4-practice-hoc-border',
    unit: 4,
    section: 'Unit 4 Practice',
    isPractice: true,
    topic: 'Error boundaries, runtime error handling, HOCs and adding a border through an HOC',
    mappedResourceIds: ['u4-error-boundary', 'u4-hoc-renderprops'],
    mappedHint: 'Codevolution HOC Pattern (#33–35) + Tekcasts Error Boundary + Live Sandbox 2 & Ex. 8',
    bestVideo: {
      title: 'ReactJS Tutorial - 33 - Higher Order Components (Reusable Wrapper Pattern)',
      channel: 'Codevolution',
      language: 'English',
      duration: '6:50',
      url: 'https://www.youtube.com/watch?v=B6aNv8nkUSw',
      timestampNote: 'Apply wrapper style to build withBorder in Ex. 8'
    },
    gapNote: 'No YouTube tutorial builds `withBorder` verbatim — use the exact HOC wrapper syntax from #33 & test live in Labs Sandbox 2.'
  },

  // ================= UNIT 5 — TESTING, CONTEXT & REDUX =================
  {
    id: 's5-jest-basics',
    unit: 5,
    section: 'Testing',
    topic: 'React component testing, Jest, writing/grouping tests, common matchers',
    mappedResourceIds: ['u5-testing'],
    mappedHint: 'Codevolution Testing #8 First Test, #12 describe Grouping, #15 Assertions/Matchers',
    bestVideo: {
      title: 'React Testing Tutorial - 12 - Grouping Tests (describe)',
      channel: 'Codevolution',
      language: 'English',
      duration: '4:58',
      url: 'https://www.youtube.com/watch?v=5Zw6P_2fad0',
      timestampNote: 'Grouping tests · First Test & Matchers next'
    },
    companionVideos: [
      {
        title: 'React Testing #8 - Your First Test',
        channel: 'Codevolution',
        language: 'English',
        duration: '7:21',
        url: 'https://www.youtube.com/watch?v=R6Opu2K6xbk'
      },
      {
        title: 'React Testing #15 - Assertions & Matchers',
        channel: 'Codevolution',
        language: 'English',
        duration: '6:55',
        url: 'https://www.youtube.com/watch?v=GiPXVB-lL7w'
      }
    ]
  },
  {
    id: 's5-rtl-queries',
    unit: 5,
    section: 'Testing',
    topic: 'React Testing Library: rendering components & finding elements',
    mappedResourceIds: ['u5-testing'],
    mappedHint: 'JVL code Testing (8ODJ2GpXJsY&t=957s) + Codevolution #18–19 getByRole',
    bestVideo: {
      title: 'React Testing in Tamil | Testing Library (Render & Query Elements @ 15:57)',
      channel: 'JVL code',
      language: 'Tamil',
      duration: '34:27',
      url: 'https://www.youtube.com/watch?v=8ODJ2GpXJsY&t=957s',
      timestampNote: 'Starts @ 15:57 · Deep RTL queries next'
    },
    companionVideos: [
      {
        title: 'React Testing #18 - getByRole Queries',
        channel: 'Codevolution',
        language: 'English',
        duration: '10:02',
        url: 'https://www.youtube.com/watch?v=Veaql3noyyo'
      }
    ]
  },
  {
    id: 's5-context-api',
    unit: 5,
    section: 'Context API',
    topic: 'Context API: when to use, creating context, Provider, consuming in children, Context.Consumer, updating values',
    mappedResourceIds: ['u5-context'],
    mappedHint: 'UNIQ #09 (18:20 Context.Consumer) + JVL Context 2025 (28:24 Update, 57:02 When to Use)',
    bestVideo: {
      title: 'React Context API Explained (#09 — incl. Context.Consumer @ 18:20)',
      channel: 'UNIQ Technologies',
      language: 'Tamil',
      duration: '24:37',
      url: 'https://www.youtube.com/watch?v=EZfPt9P3eLs&t=330s',
      timestampNote: '5:30 Setup · 18:20 Consumer'
    },
    companionVideos: [
      {
        title: 'React Context API Full Course (Updates & When to Use)',
        channel: 'JVL code',
        language: 'Tamil',
        duration: '59:32',
        url: 'https://www.youtube.com/watch?v=fGUjIctl09s&t=1704s'
      }
    ]
  },
  {
    id: 's5-redux-core',
    unit: 5,
    section: 'Redux',
    topic: 'Redux: setup, centralized store, actions, reducers, creating stores/actions/reducers',
    mappedResourceIds: ['u5-redux'],
    mappedHint: 'Tekcasts Sessions 23, 24 & 29 (BBFzDkSe2Ls Store/Actions/Reducers)',
    bestVideo: {
      title: 'ReactJS (Tamil) - Redux Configuration (Store, Actions, Reducers) - Session 24',
      channel: 'Tekcasts Tamil',
      language: 'Tamil',
      duration: '29:40',
      url: 'https://www.youtube.com/watch?v=BBFzDkSe2Ls',
      timestampNote: 'Store, Actions & Reducers · Data Flow & Hooks beside'
    },
    companionVideos: [
      {
        title: 'Session 23: Redux Data Flow',
        channel: 'Tekcasts Tamil',
        language: 'Tamil',
        duration: '12:13',
        url: 'https://www.youtube.com/watch?v=ozw-1tC769M'
      },
      {
        title: 'Session 29: useSelector & useDispatch',
        channel: 'Tekcasts Tamil',
        language: 'Tamil',
        duration: '12:06',
        url: 'https://www.youtube.com/watch?v=NxP1TbPoXnQ'
      }
    ]
  },
  {
    id: 's5-redux-thunk',
    unit: 5,
    section: 'Redux',
    topic: 'Asynchronous state with Redux Thunk',
    mappedResourceIds: ['u5-redux'],
    mappedHint: 'Tekcasts Session 26 Redux Thunk (fzstGt4T6cw — applyMiddleware & Async API)',
    bestVideo: {
      title: 'ReactJS (Tamil) - Redux Thunk - Session 26 (applyMiddleware & API)',
      channel: 'Tekcasts Tamil',
      language: 'Tamil',
      duration: '38:16',
      url: 'https://www.youtube.com/watch?v=fzstGt4T6cw',
      timestampNote: 'Full 38m Classic Redux Thunk walkthrough'
    }
  },
  {
    id: 's5-practice-reducers',
    unit: 5,
    section: 'Unit 5 Practice',
    isPractice: true,
    topic: 'Authentication reducer and counter reducer',
    mappedResourceIds: ['u5-redux'],
    mappedHint: 'Codevolution #6 Pure Reducers (qdAThMLtF98) + Tekcasts Session 24 + Live Sandbox 3 & Ex. 10',
    bestVideo: {
      title: 'React Redux Tutorials - 6 - Implementing Pure Reducers',
      channel: 'Codevolution',
      language: 'English',
      duration: '5:11',
      url: 'https://www.youtube.com/watch?v=qdAThMLtF98',
      timestampNote: 'Apply pattern to Auth & Counter in Sandbox 3 / Ex. 10'
    },
    gapNote: 'Videos build generic state counters — code both `authReducer` & `counterReducer` explicitly in Exercise 10 and test live in Sandbox 3.'
  }
];
