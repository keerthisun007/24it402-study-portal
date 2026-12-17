import React, { createContext, useContext, useRef, useState } from 'react';
import {
  authReducer,
  AuthState,
  counterReducer,
  CounterState,
  INITIAL_AUTH_STATE
} from '../state/labReducers';

// =========================================================================
// SANDBOX 1: Controlled Single-State Object vs Uncontrolled useRef + Badges
// =========================================================================
interface DemoStudent {
  id: number;
  name: string;
  role: 'Student' | 'TA';
  present: boolean;
}

function FormsAndRosterSandbox() {
  const [formState, setFormState] = useState({ name: 'Arun', course: '24IT402', notes: 'Lab 3 ready' });
  const [keystrokeRenders, setKeystrokeRenders] = useState(0);
  const quickIdRef = useRef<HTMLInputElement>(null);
  const [refOutput, setRefOutput] = useState<string>('');

  const [roleFilter, setRoleFilter] = useState<'All' | 'Student' | 'TA'>('All');
  const [students, setStudents] = useState<DemoStudent[]>([
    { id: 1, name: 'Ananya', role: 'TA', present: true },
    { id: 2, name: 'Karthik', role: 'Student', present: false },
    { id: 3, name: 'Divya', role: 'Student', present: true }
  ]);

  const handleControlled = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    setKeystrokeRenders(c => c + 1);
  };

  const visibleStudents = students.filter(s => (roleFilter === 'All' ? true : s.role === roleFilter));

  return (
    <div className="grid-2">
      <div className="panel-recessed stack-sm">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: '15px' }}>
            Controlled (<code className="mono">useState</code>) vs <code className="mono">useRef</code>
          </h3>
          <span className="badge badge-english mono">Controlled updates: {keystrokeRenders}</span>
        </div>

        <label style={{ fontSize: '12.5px', fontWeight: 500 }}>
          Controlled Student Name (<code className="mono">[e.target.name]</code>):
          <input
            name="name"
            value={formState.name}
            onChange={handleControlled}
            className="input-control"
            style={{ width: '100%', marginTop: '4px', background: 'var(--surface-paper)' }}
          />
        </label>

        <label style={{ fontSize: '12.5px', fontWeight: 500 }}>
          Controlled Notes:
          <input
            name="notes"
            value={formState.notes}
            onChange={handleControlled}
            className="input-control"
            style={{ width: '100%', marginTop: '4px', background: 'var(--surface-paper)' }}
          />
        </label>

        <pre
          className="mono"
          style={{
            margin: 0,
            padding: '8px 10px',
            background: 'var(--surface-code)',
            color: 'var(--ink-on-dark)',
            border: '1px solid var(--surface-code-bar)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '11.5px'
          }}
        >
          {JSON.stringify(formState, null, 2)}
        </pre>

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '10px', marginTop: '4px' }}>
          <label style={{ fontSize: '12.5px', fontWeight: 500 }}>
            Uncontrolled Roll No (<code className="mono">useRef</code> — typing triggers 0 state updates):
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <input
                ref={quickIdRef}
                defaultValue="24IT042"
                className="input-control"
                style={{ flex: 1, background: 'var(--surface-paper)' }}
              />
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ height: 38 }}
                onClick={() => setRefOutput(quickIdRef.current?.value || '(empty)')}
              >
                Read Ref
              </button>
            </div>
          </label>
          {refOutput && (
            <div className="mono" style={{ fontSize: '12px', marginTop: '6px', color: 'var(--status-pine)' }}>
              inputRef.current.value = &quot;{refOutput}&quot;
            </div>
          )}
        </div>
      </div>

      <div className="panel-recessed stack-sm">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
          <h3 style={{ fontSize: '15px' }}>Unit 2 Practice: Student Roles &amp; Badges</h3>
          <div className="pill-group">
            {(['All', 'Student', 'TA'] as const).map(r => (
              <button
                key={r}
                type="button"
                className={`pill-btn ${roleFilter === r ? 'active' : ''}`}
                onClick={() => setRoleFilter(r)}
                style={{ padding: '4px 9px', fontSize: '12px' }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="stack-sm">
          {visibleStudents.map(s => (
            <div
              key={s.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '9px 12px',
                background: 'var(--surface-paper)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)'
              }}
            >
              <div>
                <span style={{ fontWeight: 600, fontSize: '13.5px' }}>{s.name}</span>
                <span className="badge badge-neutral" style={{ marginLeft: '8px' }}>
                  {s.role}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className={`badge ${s.present ? 'badge-tamil' : 'badge-gap'}`}>
                  {s.present ? 'Present' : 'Absent'}
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() =>
                    setStudents(prev => prev.map(x => (x.id === s.id ? { ...x, present: !x.present } : x)))
                  }
                >
                  Toggle
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// SANDBOX 2: Class ErrorBoundary (getDerivedStateFromError) & withBorder HOC
// =========================================================================
class LiveErrorBoundary extends React.Component<
  { children: React.ReactNode; onReset: () => void },
  { hasError: boolean; errorMsg: string }
> {
  constructor(props: { children: React.ReactNode; onReset: () => void }) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMsg: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="callout callout-crimson stack-sm" role="alert">
          <div style={{ fontWeight: 600 }}>ErrorBoundary Fallback UI Caught Render Crash</div>
          <div className="mono" style={{ fontSize: '12px' }}>
            getDerivedStateFromError → {this.state.errorMsg}
          </div>
          <div>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                this.setState({ hasError: false, errorMsg: '' });
                this.props.onReset();
              }}
            >
              Reset Boundary &amp; Recover
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScoreCard({ score, onDrop }: { score: number; onDrop: () => void }) {
  if (score < 0) {
    throw new Error(`Invalid score (${score}) threw during render!`);
  }
  return (
    <div style={{ padding: '12px', background: 'var(--surface-paper)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)' }}>
      <div style={{ fontWeight: 600 }}>Protected Marks Widget</div>
      <div className="mono" style={{ fontSize: '20px', fontWeight: 700, margin: '6px 0' }}>
        Score: {score}
      </div>
      <button type="button" className="btn btn-sm" onClick={onDrop}>
        Trigger Negative Score (-5) Crash
      </button>
    </div>
  );
}

function CoreNoticePanel({ label }: { label: string }) {
  return (
    <div style={{ fontSize: '13.5px' }}>
      <strong>Wrapped Notice Card:</strong> {label}
    </div>
  );
}

function withBorder<P extends object>(Wrapped: React.ComponentType<P>, color: string) {
  return function WithBorderWrapper(props: P) {
    return (
      <div style={{ border: `2px solid ${color}`, borderRadius: 'var(--radius-sm)', padding: '12px', background: 'var(--surface-paper)', boxShadow: 'var(--shadow-sm)' }}>
        <div className="mono" style={{ fontSize: '11px', fontWeight: 700, color, marginBottom: '4px' }}>
          HOC: withBorder(Component, &quot;{color}&quot;)
        </div>
        <Wrapped {...props} />
      </div>
    );
  };
}

function BorderRenderProps({
  color,
  render
}: {
  color: string;
  render: (patternName: string) => React.ReactNode;
}) {
  return (
    <div style={{ border: `2px dashed ${color}`, borderRadius: 'var(--radius-sm)', padding: '12px', background: 'var(--surface-paper)', boxShadow: 'var(--shadow-sm)' }}>
      <div className="mono" style={{ fontSize: '11px', fontWeight: 700, color, marginBottom: '4px' }}>
        Render Prop: &lt;BorderRenderProps render=&#123;...&#125; /&gt;
      </div>
      {render('Same UI shared via render prop function')}
    </div>
  );
}

const CobaltBorderNotice = withBorder(CoreNoticePanel, '#0047ab');

function ErrorAndHocSandbox() {
  const [score, setScore] = useState(92);
  const [pattern, setPattern] = useState<'hoc' | 'renderProps'>('hoc');

  return (
    <div className="grid-2">
      <div className="panel-recessed stack-sm">
        <h3 style={{ fontSize: '15px' }}>Live Class ErrorBoundary Crash Isolation</h3>
        <LiveErrorBoundary onReset={() => setScore(92)}>
          <ScoreCard score={score} onDrop={() => setScore(-5)} />
        </LiveErrorBoundary>
        <div
          style={{
            padding: '10px 12px',
            background: 'var(--status-pine-soft)',
            border: '1px solid var(--status-pine-border)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '12.5px',
            fontWeight: 500,
            color: 'var(--status-pine)'
          }}
        >
          Sibling Component Status: Still alive even while Protected Widget crashes!
        </div>
      </div>

      <div className="panel-recessed stack-sm">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
          <h3 style={{ fontSize: '15px' }}>HOC vs Render Props</h3>
          <div className="pill-group">
            <button
              type="button"
              className={`pill-btn ${pattern === 'hoc' ? 'active' : ''}`}
              onClick={() => setPattern('hoc')}
              style={{ padding: '4px 9px', fontSize: '12px' }}
            >
              withBorder HOC
            </button>
            <button
              type="button"
              className={`pill-btn ${pattern === 'renderProps' ? 'active' : ''}`}
              onClick={() => setPattern('renderProps')}
              style={{ padding: '4px 9px', fontSize: '12px' }}
            >
              Render Props
            </button>
          </div>
        </div>
        {pattern === 'hoc' ? (
          <CobaltBorderNotice label="Exam seating released (wrapped by withBorder HOC)" />
        ) : (
          <BorderRenderProps
            color="#0d6e3f"
            render={msg => <CoreNoticePanel label={`Exam seating released (${msg})`} />}
          />
        )}
      </div>
    </div>
  );
}

// =========================================================================
// SANDBOX 3: Context.Consumer + Classic Redux Auth & Counter Reducers
// =========================================================================
const DemoThemeContext = createContext<{ mode: 'paper' | 'blueprint'; toggle: () => void }>({
  mode: 'paper',
  toggle: () => {}
});

function HookConsumerBadge() {
  const { mode } = useContext(DemoThemeContext);
  return (
    <span className="badge badge-english mono">useContext(): {mode}</span>
  );
}

function ContextAndReduxSandbox() {
  const [ctxMode, setCtxMode] = useState<'paper' | 'blueprint'>('paper');
  const [counterState, setCounterState] = useState<CounterState>({ count: 0 });
  const [authState, setAuthState] = useState<AuthState>(INITIAL_AUTH_STATE);
  const [actionLog, setActionLog] = useState<string[]>([]);

  const dispatchCounter = (action: Parameters<typeof counterReducer>[1]) => {
    setCounterState(prev => counterReducer(prev, action));
    setActionLog(logs => [`dispatch(${JSON.stringify(action)})`, ...logs].slice(0, 6));
  };

  const dispatchAuth = (action: Parameters<typeof authReducer>[1]) => {
    setAuthState(prev => authReducer(prev, action));
    setActionLog(logs => [`dispatch(${JSON.stringify(action)})`, ...logs].slice(0, 6));
  };

  return (
    <div className="grid-2">
      <DemoThemeContext.Provider
        value={{ mode: ctxMode, toggle: () => setCtxMode(m => (m === 'paper' ? 'blueprint' : 'paper')) }}
      >
        <div
          className="panel-recessed stack-sm"
          style={
            ctxMode === 'blueprint'
              ? { background: 'var(--accent-cobalt-soft)', borderColor: 'var(--accent-cobalt-border)' }
              : undefined
          }
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <h3 style={{ fontSize: '15px' }}>Context API: useContext vs Context.Consumer</h3>
            <button
              type="button"
              className="btn btn-sm"
              style={{ whiteSpace: 'nowrap' }}
              onClick={() => setCtxMode(m => (m === 'paper' ? 'blueprint' : 'paper'))}
            >
              Toggle Provider Value
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <HookConsumerBadge />
            <DemoThemeContext.Consumer>
              {ctx => <span className="badge badge-tamil mono">&lt;Context.Consumer&gt;: {ctx.mode}</span>}
            </DemoThemeContext.Consumer>
          </div>
          <p style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>
            Both consumers update synchronously when the Context Provider value changes. Unit 5 tests both modern{' '}
            <code className="mono">useContext</code> and render-prop <code className="mono">Context.Consumer</code>.
          </p>
        </div>
      </DemoThemeContext.Provider>

      <div className="panel-recessed stack-sm">
        <h3 style={{ fontSize: '15px' }}>Unit 5 Practice: Auth &amp; Counter Reducers</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          <button type="button" className="btn btn-sm" onClick={() => dispatchCounter({ type: 'INCREMENT' })}>
            +1 Counter
          </button>
          <button type="button" className="btn btn-sm" onClick={() => dispatchCounter({ type: 'DECREMENT' })}>
            -1 Counter
          </button>
          <button type="button" className="btn btn-sm" onClick={() => dispatchCounter({ type: 'RESET' })}>
            Reset
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => dispatchAuth({ type: 'LOGIN_SUCCESS', payload: { user: '24it_student@uni.edu', role: 'STUDENT' } })}
          >
            Dispatch LOGIN_SUCCESS
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => dispatchAuth({ type: 'LOGIN_FAILURE', payload: 'Invalid credentials' })}
          >
            LOGIN_FAILURE
          </button>
          <button type="button" className="btn btn-sm" onClick={() => dispatchAuth({ type: 'LOGOUT' })}>
            LOGOUT
          </button>
        </div>
        <pre
          className="mono"
          style={{
            margin: 0,
            padding: '10px',
            background: 'var(--surface-code)',
            color: 'var(--ink-on-dark)',
            border: '1px solid var(--surface-code-bar)',
            borderRadius: 'var(--radius-sm)',
            fontSize: '11.5px',
            overflowX: 'auto'
          }}
        >
          {JSON.stringify({ counter: counterState, auth: authState, recentDispatches: actionLog }, null, 2)}
        </pre>
      </div>
    </div>
  );
}

export function InteractiveSandboxes() {
  const [tab, setTab] = useState<'forms' | 'errorHoc' | 'reduxContext'>('forms');

  return (
    <section className="panel stack-md" aria-label="Interactive live React sandboxes">
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
        <div>
          <h2 style={{ fontSize: '18px' }}>Live Interactive Concept Sandboxes</h2>
          <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '2px' }}>
            Test live 24IT402 behaviors directly inside the browser before coding your labs.
          </p>
        </div>
        <div className="pill-group" role="tablist">
          <button
            type="button"
            className={`pill-btn ${tab === 'forms' ? 'active' : ''}`}
            onClick={() => setTab('forms')}
          >
            Forms, useRef &amp; Roster
          </button>
          <button
            type="button"
            className={`pill-btn ${tab === 'errorHoc' ? 'active' : ''}`}
            onClick={() => setTab('errorHoc')}
          >
            ErrorBoundary &amp; withBorder
          </button>
          <button
            type="button"
            className={`pill-btn ${tab === 'reduxContext' ? 'active' : ''}`}
            onClick={() => setTab('reduxContext')}
          >
            Context &amp; Redux Reducers
          </button>
        </div>
      </div>

      {tab === 'forms' && <FormsAndRosterSandbox />}
      {tab === 'errorHoc' && <ErrorAndHocSandbox />}
      {tab === 'reduxContext' && <ContextAndReduxSandbox />}
    </section>
  );
}
