import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, Code2, Play } from 'lucide-react';
import { STUDY_PLAN } from '../data/studyPlan';
import { useProgress } from '../context/ProgressContext';

const WEEK_TITLES: Record<number, string> = {
  1: 'Week 1 · HTML, CSS, Bootstrap & JS Basics',
  2: 'Week 2 · JS DOM, OOP & TypeScript',
  3: 'Week 3 · React Core, Props, State & Lists',
  4: 'Week 4 · Forms, React Router, Axios & RxJS',
  5: 'Week 5 · Error Boundaries, HOCs, Lazy & React Query',
  6: 'Week 6 · Context, Redux/Thunk, Testing & Capstone'
};

export function StudyPlanPage() {
  const { state, toggleItem, stats } = useProgress();
  const [activeWeek, setActiveWeek] = useState<'all' | number>(() => stats.nextPlanDay?.week ?? 1);

  const visibleWeeks = activeWeek === 'all' ? [1, 2, 3, 4, 5, 6] : [activeWeek];

  return (
    <div className="stack-md">
      <header className="view-header">
        <div>
          <h1 className="view-title">6-Week Study Plan (1.5–2 Hours / Day)</h1>
          <p className="view-lead">
            Follow one week at a time. Each day pairs direct YouTube watch links (45m) + hands-on lab coding (45m).
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="badge badge-english mono" style={{ padding: '6px 10px', fontSize: '12.5px' }}>
            {stats.currentStreak}d streak · Today {stats.todayMinutes}/{state.dailyGoalMinutes}m
          </span>
          <span className="badge badge-tamil mono" style={{ padding: '6px 12px', fontSize: '13px' }}>
            {stats.planCount}/{stats.totalPlan} days done
          </span>
        </div>
      </header>

      <div className="pill-group" role="tablist" aria-label="Select Week">
        {[1, 2, 3, 4, 5, 6].map(w => {
          const wDays = STUDY_PLAN.filter(d => d.week === w);
          const wDone = wDays.filter(d => state.planDone.includes(d.id)).length;
          return (
            <button
              key={w}
              type="button"
              className={`pill-btn ${activeWeek === w ? 'active' : ''}`}
              onClick={() => setActiveWeek(w)}
            >
              Week {w} ({wDone}/{wDays.length})
            </button>
          );
        })}
        <button
          type="button"
          className={`pill-btn ${activeWeek === 'all' ? 'active' : ''}`}
          onClick={() => setActiveWeek('all')}
        >
          All Weeks
        </button>
      </div>

      <div className="stack-lg">
        {visibleWeeks.map(weekNum => {
          const days = STUDY_PLAN.filter(d => d.week === weekNum);
          const doneCount = days.filter(d => state.planDone.includes(d.id)).length;
          return (
            <section key={weekNum} className="panel stack-md">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }}>
                <h2 style={{ fontSize: '17px' }}>{WEEK_TITLES[weekNum]}</h2>
                <span className="mono" style={{ fontSize: '12.5px', color: 'var(--ink-tertiary)', fontWeight: 600 }}>
                  {doneCount}/{days.length} complete
                </span>
              </div>

              <div className="stack-sm">
                {days.map(day => {
                  const done = state.planDone.includes(day.id);
                  const isUpNext = stats.nextPlanDay?.id === day.id;
                  return (
                    <div
                      key={day.id}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'auto minmax(0, 1fr)',
                        gap: '12px',
                        padding: '14px',
                        borderRadius: 'var(--radius-md)',
                        border: isUpNext ? '1px solid var(--accent-cobalt-border)' : '1px solid var(--border-subtle)',
                        background: done
                          ? 'var(--status-pine-soft)'
                          : isUpNext
                            ? 'var(--accent-cobalt-soft)'
                            : 'var(--surface-canvas)'
                      }}
                    >
                      <button
                        type="button"
                        className="btn btn-sm"
                        style={{
                          width: 34,
                          minHeight: 34,
                          padding: 0,
                          marginTop: '2px',
                          ...(done
                            ? {
                                background: 'var(--status-pine)',
                                borderColor: 'var(--status-pine)',
                                color: '#ffffff'
                              }
                            : {})
                        }}
                        onClick={() => toggleItem('planDone', day.id)}
                        aria-pressed={done}
                        title={done ? 'Mark incomplete' : 'Mark complete'}
                      >
                        {done ? <Check size={15} /> : ''}
                      </button>

                      <div className="stack-sm">
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                          <span className="badge badge-english mono">{day.dayRange}</span>
                          {isUpNext && <span className="badge badge-mixed">Up Next</span>}
                          <span style={{ fontWeight: 700, fontSize: '15px' }}>{day.focus}</span>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--ink-tertiary)', marginLeft: 'auto' }}>
                            <Clock size={12} /> 1.5–2h/day
                          </span>
                        </div>

                        {/* Direct Clickable Watch Buttons */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                          <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--ink-secondary)', marginRight: '4px' }}>
                            1. Watch:
                          </span>
                          {day.watchLinks.map(wl => (
                            <a
                              key={`${day.id}-${wl.url}-${wl.label}`}
                              href={wl.url}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-sm btn-primary"
                              style={{ minHeight: 28, padding: '4px 9px' }}
                            >
                              <Play size={11} />
                              <span>{wl.label}</span>
                              <span
                                className="mono"
                                style={{
                                  fontSize: '10.5px',
                                  paddingLeft: '5px',
                                  borderLeft: '1px solid rgba(255, 255, 255, 0.35)'
                                }}
                              >
                                {wl.language === 'Tamil' ? 'TA' : 'EN'} · {wl.duration}
                              </span>
                            </a>
                          ))}
                        </div>

                        {/* Practice Line + Direct Exercise Link */}
                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '8px',
                            fontSize: '13px',
                            background: 'var(--surface-paper)',
                            padding: '8px 12px',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid var(--border-subtle)'
                          }}
                        >
                          <div>
                            <strong style={{ color: 'var(--accent-cobalt)' }}>2. Code:</strong> {day.practiceTask}
                          </div>
                          {day.exerciseNumber != null && (
                            <Link to={`/labs?ex=${day.exerciseNumber}`} className="btn btn-sm" style={{ flexShrink: 0 }}>
                              <Code2 size={13} />
                              <span>Starter Code Ex. {day.exerciseNumber}</span>
                            </Link>
                          )}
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
