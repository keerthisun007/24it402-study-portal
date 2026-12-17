import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock } from 'lucide-react';
import { STUDY_PLAN } from '../data/studyPlan';
import { useProgress } from '../context/ProgressContext';

const WEEK_TITLES: Record<number, string> = {
  1: 'Week 1 — HTML, CSS, Bootstrap & JavaScript Basics',
  2: 'Week 2 — JS DOM, OOP & Complete TypeScript',
  3: 'Week 3 — React Foundations & Class Component Prep',
  4: 'Week 4 — Controlled/RHF Forms, React Router, Axios & RxJS',
  5: 'Week 5 — Error Boundaries, HOCs, Lazy Loading & React Query',
  6: 'Week 6 — Context, Classic Redux/Thunk, Jest/RTL & Capstone'
};

export function StudyPlanPage() {
  const [activeWeek, setActiveWeek] = useState<'all' | number>('all');
  const { state, toggleItem, stats } = useProgress();

  const visibleWeeks = activeWeek === 'all' ? [1, 2, 3, 4, 5, 6] : [activeWeek];

  return (
    <div className="stack-md">
      <header className="view-header">
        <div>
          <h1 className="view-title">C. 6-Week Study Plan (1.5–2 Hours Daily)</h1>
          <p className="view-lead">
            Split each daily study block using the topbar timer: <strong>45 min focused video + notes</strong> followed immediately by <strong>45–60 min hands-on coding</strong> without copy-pasting.
          </p>
        </div>
        <div className="badge badge-tamil mono" style={{ padding: '6px 12px', fontSize: '13px' }}>
          {stats.planCount}/{stats.totalPlan} blocks completed
        </div>
      </header>

      <div className="pill-group" role="tablist" aria-label="Select Week">
        <button
          type="button"
          className={`pill-btn ${activeWeek === 'all' ? 'active' : ''}`}
          onClick={() => setActiveWeek('all')}
        >
          All 6 Weeks
        </button>
        {[1, 2, 3, 4, 5, 6].map(w => (
          <button
            key={w}
            type="button"
            className={`pill-btn ${activeWeek === w ? 'active' : ''}`}
            onClick={() => setActiveWeek(w)}
          >
            Week {w}
          </button>
        ))}
      </div>

      <div className="stack-lg">
        {visibleWeeks.map(weekNum => {
          const days = STUDY_PLAN.filter(d => d.week === weekNum);
          const doneCount = days.filter(d => state.planDone.includes(d.id)).length;
          return (
            <section key={weekNum} className="panel stack-md">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
                <h2 style={{ fontSize: '18px' }}>{WEEK_TITLES[weekNum]}</h2>
                <span className="mono" style={{ fontSize: '12.5px', color: 'var(--ink-tertiary)' }}>
                  {doneCount}/{days.length} complete
                </span>
              </div>

              <div className="stack-sm">
                {days.map(day => {
                  const done = state.planDone.includes(day.id);
                  return (
                    <div
                      key={day.id}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'auto minmax(0, 1fr)',
                        gap: '14px',
                        padding: '14px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-subtle)',
                        background: done ? 'rgba(21, 115, 71, 0.04)' : 'var(--surface-canvas)'
                      }}
                    >
                      <button
                        type="button"
                        className={`btn btn-sm ${done ? 'btn-primary' : ''}`}
                        style={{
                          width: 34,
                          height: 34,
                          padding: 0,
                          marginTop: '2px',
                          ...(done ? { background: 'var(--status-pine)', borderColor: 'var(--status-pine)' } : {})
                        }}
                        onClick={() => toggleItem('planDone', day.id)}
                        aria-pressed={done}
                        title={done ? 'Mark block incomplete' : 'Mark block completed'}
                      >
                        {done ? <Check size={15} /> : ''}
                      </button>

                      <div className="stack-sm">
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                          <span className="badge badge-english mono">{day.dayRange}</span>
                          <span style={{ fontWeight: 600, fontSize: '15px' }}>{day.focus}</span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--ink-tertiary)', marginLeft: 'auto' }}>
                            <Clock size={12} /> 1.5–2h/day
                          </span>
                        </div>

                        <div style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
                          <strong style={{ color: 'var(--ink-primary)' }}>Watch &amp; Notes:</strong>
                          <ul style={{ margin: '4px 0 0', paddingLeft: '18px' }}>
                            {day.watchTasks.map((t, i) => (
                              <li key={i}>{t}</li>
                            ))}
                          </ul>
                        </div>

                        <div style={{ fontSize: '13.5px', background: 'var(--surface-paper)', padding: '9px 12px', borderRadius: '6px', border: '1px solid var(--border-subtle)' }}>
                          <strong style={{ color: 'var(--accent-cobalt)' }}>Hands-on Practice:</strong> {day.practiceTask}
                        </div>

                        <div>
                          <Link to="/labs" style={{ fontSize: '12.5px', fontWeight: 500 }}>
                            Jump to Exercises &amp; Live Sandboxes
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
