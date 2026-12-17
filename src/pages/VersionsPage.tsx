import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers, Printer, ShieldAlert } from 'lucide-react';
import { EXTRA_PREREQS, VERSION_MIGRATIONS } from '../data/versions';
import { CodeBlock } from '../components/CodeBlock';

const CLASS_ERROR_BOUNDARY_CODE = `// Only Error Boundaries need a Class Component (works in React 16–19)
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    return this.state.hasError ? <h2>Something went wrong.</h2> : this.props.children;
  }
}`;

export function VersionsPage() {
  const [selectedId, setSelectedId] = useState(VERSION_MIGRATIONS[0].id);
  const activeMigration = VERSION_MIGRATIONS.find(m => m.id === selectedId) ?? VERSION_MIGRATIONS[0];

  return (
    <div className="stack-lg">
      <header className="view-header">
        <div>
          <h1 className="view-title">Version Cheatsheet &amp; What to Skip</h1>
          <p className="view-lead">
            Quick syntax translations between older YouTube tutorials and latest npm packages.
          </p>
        </div>
        <Link to="/full-guide" className="btn btn-primary">
          <Printer size={15} />
          <span>Full Printable Guide</span>
        </Link>
      </header>

      {/* Rule 6 & 7: Version Matrix */}
      <section className="panel stack-md">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
          <h2 style={{ fontSize: '17px' }}>Old Video vs. Current Lab Syntax</h2>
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

        <div className="grid-2">
          {activeMigration.comparisons.map(comp => (
            <div key={comp.versionLabel} className="panel-recessed stack-sm">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h3 style={{ fontSize: '14.5px' }}>{comp.versionLabel}</h3>
                <span className="badge badge-english mono">{comp.packageSpec}</span>
              </div>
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
                    fontSize: '11.5px',
                    overflowX: 'auto',
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {line}
                </pre>
              ))}
              <p style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>{comp.examNote}</p>
            </div>
          ))}
        </div>

        <div className="callout callout-ochre" style={{ fontSize: '13px' }}>
          <strong>Remember:</strong> {activeMigration.watchOut}
        </div>
      </section>

      {/* Rule 8: Minimal Class ErrorBoundary Rule */}
      <section className="panel stack-sm">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldAlert size={18} color="var(--status-crimson)" />
          <h2 style={{ fontSize: '17px' }}>Why Class Components Appear in Unit 4</h2>
        </div>
        <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
          Keep all components functional hooks; only <code className="mono">ErrorBoundary</code> requires a class with{' '}
          <code className="mono">getDerivedStateFromError</code> (watch{' '}
          <a href="https://www.youtube.com/watch?v=EVdh8DCLnA0&t=4311s" target="_blank" rel="noreferrer">
            JVL Class Component (@ 1:11:51)
          </a>{' '}
          &rarr;{' '}
          <a href="https://www.youtube.com/watch?v=hyedI-Q5aLs" target="_blank" rel="noreferrer">
            Tekcasts Error Boundary
          </a>
          ):
        </p>
        <CodeBlock filename="ErrorBoundary.jsx" code={CLASS_ERROR_BOUNDARY_CODE} />
      </section>

      {/* Rule 9: Extra Topics Keep/Skip */}
      <section className="panel stack-sm">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Layers size={18} color="var(--accent-cobalt)" />
          <h2 style={{ fontSize: '17px' }}>Extra Topics Seen in Repos (Setup vs. Skip)</h2>
        </div>
        <div className="grid-2">
          {EXTRA_PREREQS.map(p => (
            <div key={p.title} className="panel-recessed">
              <div style={{ fontWeight: 600, fontSize: '13.5px' }}>{p.title}</div>
              <div style={{ fontSize: '12.5px', color: 'var(--accent-cobalt)', marginTop: '4px' }}>{p.skipNote}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
