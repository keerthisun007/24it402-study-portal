import { useState } from 'react';
import { Check, Layers } from 'lucide-react';
import { CAPSTONE_BLUEPRINT, PRACTICAL_EXERCISES } from '../data/exercises';
import { UnitNumber } from '../types/course';
import { useProgress } from '../context/ProgressContext';
import { CodeBlock } from '../components/CodeBlock';
import { InteractiveSandboxes } from '../components/InteractiveSandboxes';

export function LabsAndCapstonePage() {
  const [unitFilter, setUnitFilter] = useState<'all' | UnitNumber>('all');
  const { state, toggleItem, stats } = useProgress();

  const visibleExercises =
    unitFilter === 'all' ? PRACTICAL_EXERCISES : PRACTICAL_EXERCISES.filter(e => e.unit === unitFilter);

  return (
    <div className="stack-lg">
      <header className="view-header">
        <div>
          <h1 className="view-title">D. Practical Exercises, Live Labs &amp; Final Capstone</h1>
          <p className="view-lead">
            Run interactive demos right here, then code all 11 lab exercises and assemble the end-to-end{' '}
            <strong>24IT402 Campus Student Portal</strong> capstone.
          </p>
        </div>
        <span className="badge badge-tamil mono" style={{ padding: '6px 12px', fontSize: '13px' }}>
          {stats.exercisesCount}/{stats.totalExercises} exercises coded
        </span>
      </header>

      <InteractiveSandboxes />

      <section className="stack-md">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <h2 style={{ fontSize: '19px' }}>11 Hands-On Lab Exercises</h2>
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

        <div className="stack-md">
          {visibleExercises.map(ex => {
            const done = state.exercisesDone.includes(ex.id);
            return (
              <article
                key={ex.id}
                className="panel stack-sm"
                style={done ? { borderColor: 'var(--status-pine-border)' } : undefined}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span className="badge badge-english mono">Exercise {ex.number}</span>
                    <span className="badge badge-neutral mono">Unit {ex.unit}</span>
                    <h3 style={{ fontSize: '16px' }}>{ex.title}</h3>
                  </div>

                  <button
                    type="button"
                    className={`btn btn-sm ${done ? 'btn-primary' : ''}`}
                    style={done ? { background: 'var(--status-pine)', borderColor: 'var(--status-pine)' } : undefined}
                    onClick={() => toggleItem('exercisesDone', ex.id)}
                    aria-pressed={done}
                  >
                    <Check size={14} />
                    <span>{done ? 'Completed' : 'Mark Coded'}</span>
                  </button>
                </div>

                <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>{ex.objective}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {ex.syllabusFocus.map(tag => (
                    <span key={tag} className="badge badge-neutral">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="panel-recessed" style={{ padding: '10px 14px' }}>
                  <div style={{ fontSize: '12.5px', fontWeight: 600, marginBottom: '4px' }}>Lab Verification Checklist:</div>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: 'var(--ink-secondary)' }}>
                    {ex.acceptanceChecks.map((chk, idx) => (
                      <li key={idx}>{chk}</li>
                    ))}
                  </ul>
                </div>

                <CodeBlock filename={ex.filename} code={ex.starterCode} />
              </article>
            );
          })}
        </div>
      </section>

      {/* Final Capstone Project */}
      <section className="panel-lift stack-md" style={{ border: '1px solid var(--accent-cobalt-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Layers size={20} color="var(--accent-cobalt)" />
          <div>
            <h2 style={{ fontSize: '20px' }}>Final Capstone: {CAPSTONE_BLUEPRINT.title}</h2>
            <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>{CAPSTONE_BLUEPRINT.tagline}</p>
          </div>
        </div>

        <div className="callout callout-cobalt">
          <strong>Setup Note:</strong> Scaffold with Create React App (<code className="mono">npx create-react-app campus-portal</code>) if running syllabus Jest tests out of the box, or Vite + Vitest, and run <code className="mono">npx json-server db.json --port 3500</code> for live REST CRUD &amp; TanStack Query caching.
        </div>

        <div className="stack-sm">
          {CAPSTONE_BLUEPRINT.modules.map(m => (
            <div key={m.unit} className="panel-recessed">
              <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--accent-cobalt)' }}>{m.unit}</div>
              <div style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '3px' }}>{m.items}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
