import { fireEvent, render, screen } from '@testing-library/react';
import { counterReducer, authReducer, INITIAL_AUTH_STATE } from '../state/labReducers';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { STUDY_PLAN } from '../data/studyPlan';
import App from '../App';

describe('24IT402 Data Integrity', () => {
  test('all syllabus items map to existing roadmap entries and carry a direct verified YouTube video link', () => {
    const validIds = new Set(ROADMAP_ENTRIES.map(r => r.id));
    const allTopicsText = SYLLABUS_ITEMS.map(i => i.topic.toLowerCase()).join(' | ');
    const requiredKeywords = [
      'character encoding',
      'non-breaking spaces',
      'textarea',
      '.container-fluid',
      'this keyword',
      'polymorphism',
      'generic functions',
      'type narrowing',
      'utility types for unit testing',
      'virtual dom',
      'student lists with status badges',
      'react-hook-form',
      'useparams',
      'private / protected routes',
      'interceptors',
      'observables using rxjs',
      'account summaries using useeffect and axios',
      'getderivedstatefromerror',
      'hoc',
      'render props',
      'lazy loading',
      'query invalidation',
      'adding a border through an hoc',
      'jest',
      'react testing library',
      'context.consumer',
      'redux thunk',
      'authentication reducer and counter reducer'
    ];
    for (const kw of requiredKeywords) {
      expect(allTopicsText).toContain(kw);
    }

    for (const item of SYLLABUS_ITEMS) {
      expect(item.mappedResourceIds.length).toBeGreaterThan(0);
      for (const id of item.mappedResourceIds) {
        expect(validIds.has(id)).toBe(true);
      }
      expect(item.bestVideo.url).toMatch(/^https:\/\/www\.youtube\.com\/(watch\?v=|playlist\?list=)/);
      expect(item.bestVideo.title.length).toBeGreaterThan(5);
      expect(item.bestVideo.channel.length).toBeGreaterThan(1);
      if (item.companionVideos) {
        for (const cv of item.companionVideos) {
          expect(cv.url).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=/);
          expect(cv.title.length).toBeGreaterThan(3);
          expect(cv.channel.length).toBeGreaterThan(1);
        }
      }
    }
  });

  test('every study plan day carries direct YouTube watch links and valid roadmap references', () => {
    const validIds = new Set(ROADMAP_ENTRIES.map(r => r.id));
    for (const block of STUDY_PLAN) {
      expect(block.watchLinks.length).toBeGreaterThan(0);
      for (const wl of block.watchLinks) {
        expect(wl.url).toMatch(/^https:\/\/www\.youtube\.com\/watch\?v=/);
      }
      for (const id of block.resourceIds) {
        expect(validIds.has(id)).toBe(true);
      }
    }
  });
});

describe('Unit 5 Classic Redux Reducers', () => {
  test('counterReducer increments, decrements with floor 0, and resets', () => {
    let state = counterReducer(undefined, { type: 'INCREMENT' });
    expect(state.count).toBe(1);
    state = counterReducer(state, { type: 'DECREMENT' });
    expect(state.count).toBe(0);
    state = counterReducer(state, { type: 'DECREMENT' });
    expect(state.count).toBe(0);
    state = counterReducer({ count: 5 }, { type: 'RESET' });
    expect(state.count).toBe(0);
  });

  test('authReducer transitions cleanly through login lifecycle', () => {
    let state = authReducer(INITIAL_AUTH_STATE, { type: 'LOGIN_REQUEST' });
    expect(state.loading).toBe(true);
    state = authReducer(state, {
      type: 'LOGIN_SUCCESS',
      payload: { user: 'student@college.edu', role: 'STUDENT' }
    });
    expect(state.user).toBe('student@college.edu');
    expect(state.role).toBe('STUDENT');
    expect(state.loading).toBe(false);

    state = authReducer(state, { type: 'LOGIN_FAILURE', payload: 'Bad token' });
    expect(state.user).toBeNull();
    expect(state.error).toBe('Bad token');

    state = authReducer(state, { type: 'LOGOUT' });
    expect(state).toEqual(INITIAL_AUTH_STATE);
  });
});

describe('24IT402 Portal Navigation & Live Sandboxes', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('renders unified Daily Study Home, switches to Units & navigates to Labs cleanly', () => {
    window.location.hash = '#/';
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /Daily Study & Video Map/i })).toBeInTheDocument();
    expect(screen.getByText(/START HERE TODAY/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Browse Topics by Unit/i }));
    expect(screen.getByRole('button', { name: /Unit 1/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /Practice Labs & Code/i }));
    expect(screen.getByRole('heading', { level: 1, name: /Practice Labs & Final Project/i })).toBeInTheDocument();
  });

  test('logs daily study minutes, streak, Done checkmark, and Revise filter cleanly', () => {
    window.location.hash = '#/';
    render(<App />);

    // Log 15 minutes from quick logger button -> increments streak & today's minutes
    fireEvent.click(screen.getByRole('button', { name: /15m Studied/i }));
    expect(screen.getByText(/15\/90m today/i)).toBeInTheDocument();
    expect(screen.getByText(/1 day streak/i)).toBeInTheDocument();

    // Mark Today's lesson complete -> advances to Days 3-4
    fireEvent.click(screen.getByRole('button', { name: /Mark Days 1–2 Done/i }));
    expect(screen.getByRole('button', { name: /Mark Days 3–4 Done/i })).toBeInTheDocument();

    // Switch to Unit browsing, flag first topic Revise, and verify Revision Queue filter
    fireEvent.click(screen.getByRole('button', { name: /Browse Topics by Unit/i }));
    const reviseButtons = screen.getAllByRole('button', { name: /^Revise$/i });
    fireEvent.click(reviseButtons[0]);
    expect(screen.getByRole('button', { name: /Revise List \(1\)/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Show Revision List \(1\)/i }));
    expect(screen.getByText(/Topics You Flagged "Revise" \(1\)/i)).toBeInTheDocument();
  });

  test('live ErrorBoundary catches crash and recovers while keeping sibling alive', () => {
    const origError = console.error;
    console.error = () => {};
    try {
      window.location.hash = '#/labs';
      render(<App />);
      fireEvent.click(screen.getByRole('button', { name: /ErrorBoundary & withBorder/i }));
      expect(screen.getByText(/Score: 92/i)).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: /Trigger Negative Score/i }));
      expect(screen.getByRole('alert')).toHaveTextContent(/ErrorBoundary Fallback UI/i);
      expect(screen.getByText(/Sibling Component Status: Still alive/i)).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: /Reset Boundary & Recover/i }));
      expect(screen.getByText(/Score: 92/i)).toBeInTheDocument();
    } finally {
      console.error = origError;
    }
  });
});
