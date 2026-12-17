import { useState } from 'react';
import { Layers, ShieldAlert } from 'lucide-react';
import { EXTRA_PREREQS, VERSION_MIGRATIONS } from '../data/versions';
import { CodeBlock } from '../components/CodeBlock';

const CLASS_ERROR_BOUNDARY_CODE = `// Only Class Components can declare Error Boundary lifecycle methods in React 16–19.
// All regular UI components can stay functional hooks!
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render shows the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Logged boundary crash:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong in this widget.</h2>;
    }
    return this.props.children;
  }
}`;

export function VersionsPage() {
  const [selectedId, setSelectedId] = useState(VERSION_MIGRATIONS[0].id);
  const activeMigration = VERSION_MIGRATIONS.find(m => m.id === selectedId) ?? VERSION_MIGRATIONS[0];

  return (
    <div className="stack-lg">
      <header className="view-header">
        <div>
          <h1 className="view-title">Version Differences, Class Prerequisite &amp; Extra Topics</h1>
          <p className="view-lead">
            Verified <code className="mono">package.json</code> versions from recommended GitHub companion repos — so older video syntax never trips up modern labs or university theory papers.
          </p>
        </div>
      </header>

      {/* Rule 8: Class Component & Error Boundary Note */}
      <section className="panel stack-md">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldAlert size={19} color="var(--status-crimson)" />
          <h2 style={{ fontSize: '18px' }}>Class-Component Rule for Error Boundaries</h2>
        </div>
        <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
          While Units 2–5 use functional components and hooks everywhere, React&apos;s built-in{' '}
          <code className="mono">getDerivedStateFromError</code> and <code className="mono">componentDidCatch</code>{' '}
          lifecycle methods are still only supported on class components. Learn just enough class syntax from{' '}
          <strong>
            JVL code (<code className="mono">EVdh8DCLnA0</code> <code className="mono">1:11:51</code>)
          </strong>{' '}
          before implementing Unit 4 Error Boundaries (<code className="mono">hyedI-Q5aLs</code>):
        </p>
        <CodeBlock filename="ErrorBoundary.jsx (Minimal Class Pattern)" code={CLASS_ERROR_BOUNDARY_CODE} />
      </section>

      {/* Rule 6 & 7: Version Matrix */}
      <section className="panel stack-md">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <h2 style={{ fontSize: '18px' }}>Interactive Framework Version Decoder</h2>
          <div className="pill-group" role="tablist" aria-label="Choose library">
            {VERSION_MIGRATIONS.map(item => (
              <button
                key={item.id}
                type="button"
                className={`pill-btn ${item.id === activeMigration.id ? 'active' : ''}`}
                onClick={() => setSelectedId(item.id)}
              >
                {item.area.split('(')[0].trim()}
              </button>
            ))}
          </div>
        </div>

        <div className="panel-recessed">
          <div style={{ fontWeight: 600, fontSize: '16px' }}>{activeMigration.area}</div>
          <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-tertiary)', marginTop: '4px' }}>
            Verified in: {activeMigration.verifiedInCourses}
          </div>
        </div>

        <div className="grid-2">
          {activeMigration.comparisons.map(comp => (
            <div key={comp.versionLabel} className="panel" style={{ borderColor: 'var(--border-standard)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <h3 style={{ fontSize: '15px' }}>{comp.versionLabel}</h3>
                <span className="badge badge-english mono">{comp.packageSpec}</span>
              </div>
              <div className="stack-sm">
                {comp.keySyntax.map((line, i) => (
                  <pre
                    key={i}
                    className="mono"
                    style={{
                      margin: 0,
                      padding: '8px 10px',
                      background: 'var(--surface-code)',
                      color: 'var(--ink-on-dark)',
                      borderRadius: '6px',
                      fontSize: '12px',
                      overflowX: 'auto',
                      whiteSpace: 'pre-wrap'
                    }}
                  >
                    {line}
                  </pre>
                ))}
              </div>
              <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '10px' }}>
                <strong>Exam / Lab Note:</strong> {comp.examNote}
              </p>
            </div>
          ))}
        </div>

        <div className="callout callout-ochre">
          <strong>Key Watch-Out:</strong> {activeMigration.watchOut}
        </div>
      </section>

      {/* Rule 9: Extra Prerequisites vs Syllabus */}
      <section className="panel stack-md">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Layers size={19} color="var(--accent-cobalt)" />
          <h2 style={{ fontSize: '18px' }}>Extra Prerequisites &amp; Non-Syllabus Topics (Kept Separate)</h2>
        </div>
        <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
          These tools or concepts appear inside recommended videos/repositories, so know what is merely environment setup vs. what you can skip for 24IT402 exams:
        </p>
        <div className="grid-2">
          {EXTRA_PREREQS.map(p => (
            <div key={p.title} className="panel-recessed">
              <div style={{ fontWeight: 600, fontSize: '14.5px' }}>{p.title}</div>
              <div style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '4px' }}>{p.role}</div>
              <div style={{ fontSize: '12.5px', color: 'var(--accent-cobalt)', marginTop: '8px', fontWeight: 500 }}>
                {p.skipNote}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
