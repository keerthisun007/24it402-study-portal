export interface StartHereItem {
  step: number;
  title: string;
  channel: string;
  language: 'Tamil' | 'English';
  duration: string;
  url: string;
  watchRange: string;
  covers: string;
}

export const START_HERE_ITEMS: StartHereItem[] = [
  {
    step: 1,
    title: 'HTML Full Course in 2 Hours | Web Development in Tamil | code io',
    channel: 'code io - Tamil',
    language: 'Tamil',
    duration: '1:58:38',
    url: 'https://www.youtube.com/watch?v=3jkub2c0kLA',
    watchRange: '0:00 – 1:57:49 (2 study sessions)',
    covers: 'Document structure, headings, paragraphs, links, images, mark, lists, tables, div, class/id, and forms baseline.'
  },
  {
    step: 2,
    title: 'Character Encoding In HTML Explained + #11 Text Breaking and Spacing',
    channel: 'SimpliCode + Collectiva Knowledge Academy',
    language: 'English',
    duration: '6:04 + 6:20',
    url: 'https://www.youtube.com/watch?v=Zj9iN2xmpOY',
    watchRange: 'Watch Zj9iN2xmpOY (6m) then IEZGKm0RoRg (6m)',
    covers: 'UTF-8 / <meta charset> theory plus white-space collapsing, <br>, and non-breaking spaces (&nbsp;).'
  },
  {
    step: 3,
    title: 'CSS for Beginners in Tamil | 4 Hours Full Course | code io - Tamil',
    channel: 'code io - Tamil',
    language: 'Tamil',
    duration: '3:43:36',
    url: 'https://www.youtube.com/watch?v=l0BTo4VGVVs',
    watchRange: '22:30 – 52:49 and 2:14:26 – 2:46:38',
    covers: 'Inline/internal/external CSS, type/class/ID selectors, text alignment, and font families.'
  },
  {
    step: 4,
    title: '#05 - Bootstrap Containers - (தமிழில்) (Tamil) | CyberDude Networks',
    channel: 'CyberDude Networks Pvt. Ltd.',
    language: 'Tamil',
    duration: '10:00',
    url: 'https://www.youtube.com/watch?v=M-6ey9nK-nc',
    watchRange: '1:12 – 9:46 (Full 10 min)',
    covers: 'Visual comparison of fixed-width .container vs full-width .container-fluid and responsive breakpoints.'
  },
  {
    step: 5,
    title: 'JavaScript Tutorial for beginners in Tamil | Balachandra',
    channel: 'Balachandra',
    language: 'Tamil',
    duration: '10:57:02',
    url: 'https://www.youtube.com/watch?v=toymwoKBtbM',
    watchRange: 'Start Ch 1 (0:00) through Ch 12 (3:45:47)',
    covers: 'Variables, operators, strict equality, if-else, switch, for/while/continue loops with hands-on drills.'
  }
];
