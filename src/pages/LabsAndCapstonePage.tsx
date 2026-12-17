import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, ChevronDown, ChevronUp, Code2, Layers } from 'lucide-react';
import { CAPSTONE_BLUEPRINT, PRACTICAL_EXERCISES } from '../data/exercises';
import { UnitNumber } from '../types/course';
import { useProgress } from '../context/ProgressContext';
import { CodeBlock } from '../components/CodeBlock';
import { InteractiveSandboxes } from '../components/InteractiveSandboxes';

export function LabsAndCapstonePage() {
  const [searchParams] = useSearchParams();
  const requestedEx = Number(searchParams.get('ex'));
  const [unitFilter, setUnitFilter] = useState<'all' | UnitNumber>('all');
  const [expandedExId, setExpandedExId] = useState<string | null>(
    requestedEx >= 1 && requestedEx <= 11 ? `ex-${requestedEx}` : 'ex-1'
  );
  const { state, toggleItem, stats } = useProgress();

  useEffect(() => {
    if (requestedEx >= 1 && requestedEx <= 11) {
      setExpandedExId(`ex-${requestedEx}`);
      setUnitFilter('all');
    }
  }, [requestedEx]);

  const visibleExercises =
    unitFilter === 'all' ? PRACTICAL_EXERCISES : PRACTICAL_EXERCISES.filter(e => e.unit === unitFilter);

  return (
    <div className="stack-lg">
      <header className="view-header">
        <div>
          <h1 className="view-title">Practice Labs &amp; Final Project</h1>
          <p className="view-lead">
            Try the interactive demos below, then open each Exercise one by one to view its starter code.
          </p>
        </div>
        <span className="badge badge-tamil mono" style={{ padding: '6px 12px', fontSize: '13px' }}>
          {stats.exercisesCount}/{stats.totalExercises} exercises done
        </span>
      </header>

      <InteractiveSandboxes />

      <section className="stack-md">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <h2 style={{ fontSize: '18px' }}>11 Lab Exercises (Click any exercise for Starter Code)</h2>
          <div className="pill-group">
            <button
              type="button"
              className={`pill-btn ${unitFilter === 'all' ? 'active' : ''}`}
              onClick={() => setUnitFilter('all')}
            >
              All ({PRACTICAL_EXERCISES.length})
            </button>
            {([1, 2, 3, 4, 5] as UnitNumber[]).map(u => (
              <button
                key={u}
                type="button"
                className={`pill-btn ${unitFilter === u ? 'active' : ''}`}
                onClick={() => setUnitFilter(u)}
              >
                Unit {u}
              </button>
            ))}
          </div>
        </div>

        <div className="stack-sm">
          {visibleExercises.map(ex => {
            const done = state.exercisesDone.includes(ex.id);
            const isOpen = expandedExId === ex.id;
            return (
              <article
                key={ex.id}
                className="panel stack-sm"
                style={{
                  padding: '14px 16px',
                  ...(done ? { borderColor: 'var(--status-pine-border)' } : undefined)
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', flex: '1 1 280px' }}>
                    <span className="badge badge-english mono">Ex {ex.number}</span>
                    <span className="badge badge-neutral mono">U{ex.unit}</span>
                    <h3 style={{ fontSize: '15px' }}>{ex.title}</h3>
                  </div>

                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => setExpandedExId(isOpen ? null : ex.id)}
                      aria-expanded={isOpen}
                    >
                      <Code2 size={13} />
                      <span>{isOpen ? 'Hide Code' : 'Code & Steps'}</span>
                      {isOpen ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={
                        done
                          ? {
                              background: 'var(--status-pine-soft)',
                              borderColor: 'var(--status-pine-border)',
                              color: 'var(--status-pine)',
                              fontWeight: 600
                            }
                          : undefined
                      }
                      onClick={() => toggleItem('exercisesDone', ex.id)}
                      aria-pressed={done}
                    >
                      <Check size={13} />
                      <span>{done ? 'Done' : 'Mark Done'}</span>
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="stack-sm" style={{ marginTop: '8px', paddingTop: '10px', borderTop: '1px solid var(--border-subtle)' }}>
                    <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>{ex.objective}</p>
                    <div className="panel-recessed" style={{ padding: '10px 14px' }}>
                      <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--ink-secondary)' }}>
                        {ex.acceptanceChecks.map((chk, idx) => (
                          <li key={idx}>{chk}</li>
                        ))}
                      </ul>
                    </div>
                    <CodeBlock filename={ex.filename} code={ex.starterCode} />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Compact Capstone Summary */}
      <section className="panel-lift stack-md" style={{ border: '1px solid var(--accent-cobalt-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Layers size={20} color="var(--accent-cobalt)" />
          <div>
            <h2 style={{ fontSize: '18px' }}>Final Capstone: {CAPSTONE_BLUEPRINT.title}</h2>
            <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>{CAPSTONE_BLUEPRINT.tagline}</p>
          </div>
        </div>

        <div className="grid-2">
          {CAPSTONE_BLUEPRINT.modules.map(m => (
            <div key={m.unit} className="panel-recessed" style={{ padding: '12px' }}>
              <div style={{ fontWeight: 600, fontSize: '13.5px', color: 'var(--accent-cobalt)' }}>{m.unit}</div>
              <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)', marginTop: '4px' }}>{m.items}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
