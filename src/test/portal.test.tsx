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
    }
  });

  test('every study plan resource id exists in roadmap', () => {
    const validIds = new Set(ROADMAP_ENTRIES.map(r => r.id));
    for (const block of STUDY_PLAN) {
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
  test('renders Start Here section on Overview and navigates across sections', () => {
    window.location.hash = '#/';
    render(<App />);
    expect(screen.getByText(/E\. Start With These/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /A\. Video Roadmap/i }));
    expect(screen.getByText(/A\. Unit-Wise Resource Roadmap/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /D\. Exercises & Live Labs/i }));
    expect(screen.getByText(/D\. Practical Exercises, Live Labs & Final Capstone/i)).toBeInTheDocument();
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
