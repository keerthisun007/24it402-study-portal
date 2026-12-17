import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Flame,
  FolderGit2,
  HelpCircle,
  Play,
  Plus,
  RotateCcw
} from 'lucide-react';
import { START_HERE_ITEMS } from '../data/startHere';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { STUDY_PLAN } from '../data/studyPlan';
import { PRACTICAL_EXERCISES } from '../data/exercises';
import { UnitNumber } from '../types/course';
import { useProgress } from '../context/ProgressContext';
import { CodeBlock } from '../components/CodeBlock';

const UNIT_META: Record<UnitNumber, { label: string; sub: string }> = {
  1: { label: 'Unit 1', sub: 'HTML, CSS, Bootstrap, JS & TypeScript' },
  2: { label: 'Unit 2', sub: 'React Core, State, Effects & Lists' },
  3: { label: 'Unit 3', sub: 'Forms, React Router, Axios & RxJS' },
  4: { label: 'Unit 4', sub: 'Error Boundaries, HOCs, Lazy & React Query' },
  5: { label: 'Unit 5', sub: 'Testing, Context API & Redux/Thunk' }
};

const WEEK_TITLES: Record<number, string> = {
  1: 'Week 1 · HTML, CSS, Bootstrap & JS Basics',
  2: 'Week 2 · JS DOM, OOP & TypeScript',
  3: 'Week 3 · React Core, Props, State & Lists',
  4: 'Week 4 · Forms, React Router, Axios & RxJS',
  5: 'Week 5 · Error Boundaries, HOCs, Lazy & React Query',
  6: 'Week 6 · Context, Redux/Thunk, Testing & Capstone'
};

function buildChapterUrl(baseUrl: string, seconds?: number, videoId?: string) {
  if (videoId) {
    return seconds != null
      ? `https://www.youtube.com/watch?v=${videoId}&t=${seconds}s`
      : `https://www.youtube.com/watch?v=${videoId}`;
  }
  if (seconds == null || !baseUrl.includes('watch?v=')) return baseUrl;
  return `${baseUrl}&t=${seconds}s`;
}

export function OverviewPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const unitParam = Number(searchParams.get('unit'));
  const hasExplicitUnit = unitParam >= 1 && unitParam <= 5;
  const activeUnit: UnitNumber = hasExplicitUnit ? (unitParam as UnitNumber) : 1;

  const { state, toggleItem, toggleReviewFlag, logStudyMinutes, setDailyGoalMinutes, stats } = useProgress();

  const [mainMode, setMainMode] = useState<'plan' | 'units'>(() => (hasExplicitUnit ? 'units' : 'plan'));
  const [selectedWeek, setSelectedWeek] = useState<number>(() => stats.nextPlanDay?.week ?? 1);
  const [showInlineCode, setShowInlineCode] = useState(false);
  const [showHabitDrawer, setShowHabitDrawer] = useState(false);

  const [langFilter, setLangFilter] = useState<'All' | 'Tamil' | 'English'>('All');
  const [onlyReview, setOnlyReview] = useState(false);
  const [showStartQueue, setShowStartQueue] = useState(false);
  const [showPlaylists, setShowPlaylists] = useState(false);
  const [openTipId, setOpenTipId] = useState<string | null>(null);

  const nextExercise = useMemo(() => {
    if (!stats.nextPlanDay?.exerciseNumber) return null;
    return PRACTICAL_EXERCISES.find(e => e.number === stats.nextPlanDay?.exerciseNumber) ?? null;
  }, [stats.nextPlanDay]);

  const unitItems = useMemo(() => {
    return SYLLABUS_ITEMS.filter(item => {
      if (onlyReview) {
        if (state.confidenceByTopic[item.id] !== 'review') return false;
      } else if (item.unit !== activeUnit) {
        return false;
      }
      if (langFilter !== 'All' && item.bestVideo.language !== langFilter) return false;
      return true;
    });
  }, [activeUnit, langFilter, onlyReview, state.confidenceByTopic]);

  const sections = useMemo(() => {
    const groups: { name: string; items: typeof unitItems }[] = [];
    for (const item of unitItems) {
      const secName = onlyReview ? `Unit ${item.unit} · ${item.section}` : item.section;
      let g = groups.find(x => x.name === secName);
      if (!g) {
        g = { name: secName, items: [] };
        groups.push(g);
      }
      g.items.push(item);
    }
    return groups;
  }, [unitItems, onlyReview]);

  const unitPlaylists = useMemo(
    () => ROADMAP_ENTRIES.filter(r => r.unit === activeUnit),
    [activeUnit]
  );

  const weekDays = useMemo(
    () => STUDY_PLAN.filter(d => d.week === selectedWeek),
    [selectedWeek]
  );

  const selectUnit = (u: UnitNumber) => {
    setOnlyReview(false);
    setSearchParams({ unit: String(u) });
    setMainMode('units');
    setOpenTipId(null);
  };

  return (
    <div className="stack-md">
      {/* 1. Compact Header + Inline 1-Row Progress Bar */}
      <header className="view-header" style={{ padding: '14px 18px', marginBottom: '0px', gap: '12px' }}>
        <div style={{ flex: '1 1 320px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="brand-code" style={{ marginBottom: 0 }}>24IT402</span>
            <h1 className="view-title" style={{ fontSize: '22px' }}>Daily Study &amp; Video Map</h1>
          </div>
          <p className="view-lead" style={{ marginTop: '4px', fontSize: '13.5px' }}>
            Click a blue <strong>Watch</strong> button &rarr; code the step &rarr; click <strong>Mark Done</strong>. Everything saves automatically.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link to="/labs" className="btn btn-sm">
            <Code2 size={14} />
            <span>Practice Labs</span>
          </Link>
          <Link to="/checklist" className="btn btn-sm">
            <span>All {SYLLABUS_ITEMS.length} Topics</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </header>

      {/* 2. Compact Always-Visible Tracker Bar + Expandable 14-Day Calendar */}
      <section className="panel stack-sm" aria-labelledby="tracker-strip-heading" style={{ padding: '12px 16px' }}>
        <h2 id="tracker-strip-heading" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>
          My Daily Streak &amp; Progress
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <span className="badge badge-mixed mono" style={{ padding: '4px 9px' }}>
              <Flame size={12} /> {stats.currentStreak} day streak
            </span>
            <span className="badge badge-tamil mono" style={{ padding: '4px 9px' }}>
              <Clock size={12} /> {stats.todayMinutes}/{state.dailyGoalMinutes}m today
            </span>
            <button
              type="button"
              className="btn btn-sm btn-primary"
              style={{ minHeight: 26, padding: '2px 9px', fontSize: '12px' }}
              onClick={() => logStudyMinutes(15)}
              title="Add 15 minutes studied today"
            >
              <Plus size={12} />
              <span>15m Studied</span>
            </button>
            <span className="badge badge-english mono" style={{ padding: '4px 9px' }}>
              <Award size={12} /> {stats.planCount}/{stats.totalPlan} days · {stats.theoryCount}/{stats.totalSyllabus} topics
            </span>
            {stats.reviewCount > 0 && (
              <button
                type="button"
                className="badge badge-gap mono"
                style={{ padding: '4px 9px', cursor: 'pointer' }}
                onClick={() => {
                  setMainMode('units');
                  setOnlyReview(true);
                }}
              >
                <RotateCcw size={11} /> Revise ({stats.reviewCount})
              </button>
            )}
          </div>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setShowHabitDrawer(v => !v)}
            aria-expanded={showHabitDrawer}
          >
            <span>{showHabitDrawer ? 'Hide 14-Day Log' : '14-Day Log & Goal'}</span>
            {showHabitDrawer ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
          </button>
        </div>

        {showHabitDrawer && (
          <div className="stack-sm" style={{ paddingTop: '10px', borderTop: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700 }}>
                Last 14 Days ({stats.activeDaysCount} active · {stats.exercisesCount}/{stats.totalExercises} labs coded)
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', fontWeight: 700 }}>Daily Goal:</span>
                <div className="pill-group" style={{ padding: '2px', gap: '4px' }}>
                  {[60, 90, 120].map(mins => (
                    <button
                      key={mins}
                      type="button"
                      className={`pill-btn ${state.dailyGoalMinutes === mins ? 'active' : ''}`}
                      style={{ padding: '3px 8px', fontSize: '11.5px' }}
                      onClick={() => setDailyGoalMinutes(mins)}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="habit-strip" aria-label="14-day study consistency tracker">
              {stats.recent14Days.map(d => {
                const hitGoal = d.minutes >= state.dailyGoalMinutes;
                const isActive = d.minutes > 0 || d.actions > 0;
                const cls = [
                  'habit-cell',
                  hitGoal ? 'is-goal' : isActive ? 'is-active' : '',
                  d.isToday ? 'is-today' : ''
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <div
                    key={d.dateKey}
                    className={cls}
                    title={`${d.dateKey}: ${d.minutes}m studied, ${d.actions} checks`}
                  >
                    <div>{d.shortDay}</div>
                    <div>{d.dayNum}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* 3. Clear 2-Tab Study Mode Switcher */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="pill-group" role="tablist" aria-label="Choose study view">
          <button
            type="button"
            className={`pill-btn ${mainMode === 'plan' ? 'active' : ''}`}
            onClick={() => setMainMode('plan')}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <CalendarDays size={15} /> Today&apos;s Lesson &amp; 6-Week Plan
            </span>
          </button>
          <button
            type="button"
            className={`pill-btn ${mainMode === 'units' ? 'active' : ''}`}
            onClick={() => {
              setMainMode('units');
              setOnlyReview(false);
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <BookOpen size={15} /> Browse Topics by Unit (U1–5)
            </span>
          </button>
        </div>

        <button
          type="button"
          className="btn btn-sm"
          onClick={() => {
            setMainMode('units');
            setOnlyReview(true);
          }}
        >
          <RotateCcw size={13} />
          <span>Show Revision List ({stats.reviewCount})</span>
        </button>
      </div>

      {/* MODE A: DAY-BY-DAY GUIDED LESSON + 6-WEEK PLAN */}
      {mainMode === 'plan' && (
        <div className="stack-lg">
          {/* Active "Today's Lesson" Spotlight Card */}
          {stats.nextPlanDay ? (
            <section
              className="panel-lift stack-md"
              aria-labelledby="todays-lesson-heading"
              style={{
                borderColor: 'var(--accent-cobalt-border)',
                borderLeft: '4px solid var(--accent-primary)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
                    <span className="badge badge-mixed">START HERE TODAY</span>
                    <span className="badge badge-english mono">Week {stats.nextPlanDay.week} · {stats.nextPlanDay.dayRange}</span>
                  </div>
                  <h2 id="todays-lesson-heading" style={{ fontSize: '20px' }}>{stats.nextPlanDay.focus}</h2>
                </div>
                <button
                  type="button"
                  className="btn"
                  style={{
                    background: 'var(--status-pine)',
                    borderColor: 'var(--status-pine)',
                    color: '#ffffff',
                    fontWeight: 600
                  }}
                  onClick={() => {
                    toggleItem('planDone', stats.nextPlanDay!.id);
                    setShowInlineCode(false);
                  }}
                >
                  <Check size={16} />
                  <span>Mark {stats.nextPlanDay.dayRange} Done</span>
                </button>
              </div>

              {/* Step 1: Watch */}
              <div className="panel stack-sm" style={{ padding: '14px' }}>
                <div style={{ fontWeight: 700, fontSize: '14px' }}>
                  Step 1: Watch these YouTube videos (in order)
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {stats.nextPlanDay.watchLinks.map((wl, idx) => (
                    <a
                      key={`${stats.nextPlanDay!.id}-${wl.url}-${idx}`}
                      href={wl.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-primary"
                      style={{ textAlign: 'left' }}
                    >
                      <Play size={12} />
                      <span>{idx + 1}. {wl.label}</span>
                      <span className="mono" style={{ fontSize: '11px', paddingLeft: '5px', borderLeft: '1px solid rgba(255, 255, 255, 0.35)' }}>
                        {wl.language === 'Tamil' ? 'TA' : 'EN'} · {wl.duration}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Step 2: Code */}
              <div className="panel stack-sm" style={{ padding: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>Step 2: Write this code in VS Code</div>
                    <div style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '3px' }}>
                      {stats.nextPlanDay.practiceTask}
                    </div>
                  </div>
                  {nextExercise && (
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => setShowInlineCode(v => !v)}
                      >
                        <Code2 size={13} />
                        <span>{showInlineCode ? 'Hide Code' : `Show Ex. ${nextExercise.number} Code`}</span>
                        {showInlineCode ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm"
                        style={
                          state.exercisesDone.includes(nextExercise.id)
                            ? {
                                background: 'var(--status-pine-soft)',
                                borderColor: 'var(--status-pine-border)',
                                color: 'var(--status-pine)',
                                fontWeight: 600
                              }
                            : undefined
                        }
                        onClick={() => toggleItem('exercisesDone', nextExercise.id)}
                      >
                        <Check size={13} />
                        <span>{state.exercisesDone.includes(nextExercise.id) ? `Ex. ${nextExercise.number} Done` : `Mark Ex. ${nextExercise.number} Done`}</span>
                      </button>
                    </div>
                  )}
                </div>

                {showInlineCode && nextExercise && (
                  <div className="stack-sm" style={{ marginTop: '8px' }}>
                    <CodeBlock filename={nextExercise.filename} code={nextExercise.starterCode} />
                  </div>
                )}
              </div>
            </section>
          ) : (
            <section className="panel callout-pine" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h2 style={{ fontSize: '18px' }}>All 23 Lessons in the 6-Week Plan Completed!</h2>
                <p style={{ fontSize: '13.5px', marginTop: '4px' }}>
                  Jump to <strong>Practice Labs &amp; Code</strong> for the Final Capstone project or drill your Revision list.
                </p>
              </div>
              <Link to="/labs" className="btn btn-primary">
                <span>Open Capstone Project</span>
                <ArrowUpRight size={14} />
              </Link>
            </section>
          )}

          {/* Complete 6-Week Week-by-Week Switcher Right Below */}
          <section className="panel stack-md" aria-labelledby="weekly-schedule-heading">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
              <h2 id="weekly-schedule-heading" style={{ fontSize: '17px' }}>Full 6-Week Schedule (Click Any Week)</h2>
              <div className="pill-group" role="tablist" aria-label="Select Study Week">
                {[1, 2, 3, 4, 5, 6].map(w => {
                  const wDays = STUDY_PLAN.filter(d => d.week === w);
                  const wDone = wDays.filter(d => state.planDone.includes(d.id)).length;
                  return (
                    <button
                      key={w}
                      type="button"
                      className={`pill-btn ${selectedWeek === w ? 'active' : ''}`}
                      onClick={() => setSelectedWeek(w)}
                    >
                      Week {w} ({wDone}/{wDays.length})
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ fontWeight: 600, fontSize: '14.5px', color: 'var(--accent-cobalt)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '6px' }}>
              {WEEK_TITLES[selectedWeek]}
            </div>

            <div className="stack-sm">
              {weekDays.map(day => {
                const done = state.planDone.includes(day.id);
                const isUpNext = stats.nextPlanDay?.id === day.id;
                return (
                  <div
                    key={day.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'auto minmax(0, 1fr)',
                      gap: '12px',
                      padding: '12px',
                      borderRadius: 'var(--radius-sm)',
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
                        width: 32,
                        minHeight: 32,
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
                      title={done ? 'Mark incomplete' : 'Mark lesson complete'}
                    >
                      {done ? <Check size={14} /> : ''}
                    </button>

                    <div className="stack-sm">
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                        <span className="badge badge-english mono">{day.dayRange}</span>
                        {isUpNext && <span className="badge badge-mixed">Current Day</span>}
                        <span style={{ fontWeight: 700, fontSize: '14.5px' }}>{day.focus}</span>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                        {day.watchLinks.map(wl => (
                          <a
                            key={`${day.id}-${wl.url}-${wl.label}`}
                            href={wl.url}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-sm btn-primary"
                            style={{ minHeight: 28, padding: '3px 8px' }}
                          >
                            <Play size={11} />
                            <span>{wl.label}</span>
                            <span className="mono" style={{ fontSize: '10.5px', paddingLeft: '5px', borderLeft: '1px solid rgba(255, 255, 255, 0.35)' }}>
                              {wl.language === 'Tamil' ? 'TA' : 'EN'} · {wl.duration}
                            </span>
                          </a>
                        ))}
                      </div>

                      <div style={{ fontSize: '13px', color: 'var(--ink-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                        <span><strong>Code:</strong> {day.practiceTask}</span>
                        {day.exerciseNumber != null && (
                          <Link to={`/labs?ex=${day.exerciseNumber}`} className="btn btn-sm">
                            <Code2 size={12} />
                            <span>Ex. {day.exerciseNumber} Code</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* MODE B: PICK ANY SYLLABUS UNIT (1-5) + QUICK CHECKMARKS */}
      {mainMode === 'units' && (
        <div className="stack-md">
          {/* Optional Collapsible Day 1 Top 5 Starter Videos */}
          <section className="panel" aria-labelledby="start-here-heading" style={{ padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="badge badge-tamil">Day 1 Quick Start</span>
                <h2 id="start-here-heading" style={{ fontSize: '15px' }}>First 5 Foundation Videos (Start Here if Brand New)</h2>
              </div>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setShowStartQueue(s => !s)}
              >
                {showStartQueue ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                <span>{showStartQueue ? 'Hide' : 'Show 5 Videos'}</span>
              </button>
            </div>

            {showStartQueue && (
              <div className="stack-sm" style={{ marginTop: '12px' }}>
                {START_HERE_ITEMS.map(item => (
                  <div
                    key={item.step}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      padding: '9px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--surface-canvas)',
                      border: '1px solid var(--border-subtle)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: '1 1 260px' }}>
                      <span
                        className="mono"
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: '999px',
                          background: 'var(--accent-primary)',
                          color: '#ffffff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 600,
                          fontSize: '12px',
                          flexShrink: 0
                        }}
                      >
                        {item.step}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '13.5px' }}>{item.title}</div>
                        <div style={{ fontSize: '12px', color: 'var(--ink-tertiary)' }}>
                          {item.channel} · <span className="mono">{item.duration}</span> · {item.watchRange}
                        </div>
                      </div>
                    </div>
                    <a href={item.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">
                      <Play size={12} />
                      <span>Watch</span>
                    </a>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Unit Tabs + Filters */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
            <div className="pill-group" role="tablist" aria-label="Select Unit">
              {([1, 2, 3, 4, 5] as UnitNumber[]).map(u => {
                const allU = SYLLABUS_ITEMS.filter(x => x.unit === u);
                const doneU = allU.filter(x => state.theoryDone.includes(x.id)).length;
                return (
                  <button
                    key={u}
                    type="button"
                    className={`pill-btn ${!onlyReview && activeUnit === u ? 'active' : ''}`}
                    onClick={() => selectUnit(u)}
                  >
                    {UNIT_META[u].label} ({doneU}/{allU.length})
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div className="pill-group" aria-label="Filter Language">
                {(['All', 'Tamil', 'English'] as const).map(lang => (
                  <button
                    key={lang}
                    type="button"
                    className={`pill-btn ${langFilter === lang ? 'active' : ''}`}
                    onClick={() => setLangFilter(lang)}
                  >
                    {lang}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-sm"
                style={
                  onlyReview
                    ? {
                        background: 'var(--status-ochre-soft)',
                        borderColor: 'var(--status-ochre-border)',
                        color: 'var(--status-ochre)',
                        fontWeight: 600
                      }
                    : undefined
                }
                onClick={() => setOnlyReview(v => !v)}
              >
                <RotateCcw size={13} />
                <span>Revise List ({stats.reviewCount})</span>
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setShowPlaylists(p => !p)}
              >
                {showPlaylists ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                <span>Playlists ({unitPlaylists.length})</span>
              </button>
            </div>
          </div>

          <div className="panel-recessed" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <span className="mono" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent-cobalt)' }}>
                {onlyReview ? 'REVISION QUEUE' : UNIT_META[activeUnit].label.toUpperCase()}
              </span>
              <h2 style={{ fontSize: '18px', marginTop: '2px' }}>
                {onlyReview ? `Topics You Flagged "Revise" (${unitItems.length})` : UNIT_META[activeUnit].sub}
              </h2>
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ink-secondary)' }}>
              Click <strong>Done</strong> when understood · Click <strong>Revise</strong> if shaky
            </span>
          </div>

          {showPlaylists && (
            <div className="grid-2">
              {unitPlaylists.map(pl => (
                <div key={pl.id} className="panel stack-sm" style={{ padding: '14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', alignItems: 'flex-start' }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '14px' }}>{pl.title}</div>
                      <div style={{ fontSize: '12px', color: 'var(--ink-tertiary)', marginTop: '2px' }}>
                        {pl.channel} · {pl.language} · <span className="mono">{pl.duration}</span>
                      </div>
                    </div>
                    <a href={pl.directUrl} target="_blank" rel="noreferrer" className="btn btn-sm">
                      <span>Open</span>
                      <ArrowUpRight size={13} />
                    </a>
                  </div>
                  {pl.repoUrl && (
                    <a href={pl.repoUrl} target="_blank" rel="noreferrer" style={{ fontSize: '12px', color: 'var(--status-pine)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <FolderGit2 size={12} /> Code Repo
                    </a>
                  )}
                  {pl.chapters.length > 0 && (
                    <div className="chapter-list">
                      {pl.chapters.map((ch, i) => (
                        <a
                          key={`${pl.id}-${ch.time}-${i}`}
                          href={buildChapterUrl(pl.directUrl, ch.seconds, ch.videoId)}
                          target="_blank"
                          rel="noreferrer"
                          className="chapter-chip"
                        >
                          <span className="chapter-time">{ch.time}</span>
                          <span>{ch.label}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {onlyReview && sections.length === 0 && (
            <div className="panel callout-pine" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <strong>No topics flagged to revise yet!</strong> Click the <code className="mono">Revise</code> button on any hard topic to collect it here before exams.
              </div>
              <button type="button" className="btn btn-sm" onClick={() => setOnlyReview(false)}>
                Show Unit {activeUnit}
              </button>
            </div>
          )}

          <div className="stack-md">
            {sections.map(sec => (
              <div key={sec.name} className="panel stack-sm" style={{ padding: '16px 18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px' }}>
                  <h3 style={{ fontSize: '15px', color: 'var(--accent-cobalt)' }}>{sec.name}</h3>
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    {sec.items.length} topic{sec.items.length === 1 ? '' : 's'}
                  </span>
                </div>

                <div className="stack-sm">
                  {sec.items.map(item => {
                    const isDone = state.theoryDone.includes(item.id);
                    const isRevise = state.confidenceByTopic[item.id] === 'review';
                    const tipOpen = openTipId === item.id;
                    return (
                      <div
                        key={item.id}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 'var(--radius-sm)',
                          background: isRevise
                            ? 'var(--status-ochre-soft)'
                            : isDone
                              ? 'var(--status-pine-soft)'
                              : 'var(--surface-canvas)',
                          border: isRevise
                            ? '1px solid var(--status-ochre-border)'
                            : isDone
                              ? '1px solid var(--status-pine-border)'
                              : '1px solid var(--border-subtle)'
                        }}
                      >
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: '1 1 300px', minWidth: 0, flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              className="btn btn-sm"
                              style={{
                                minHeight: 28,
                                padding: '3px 9px',
                                fontSize: '12px',
                                ...(isDone
                                  ? {
                                      background: 'var(--status-pine)',
                                      borderColor: 'var(--status-pine)',
                                      color: '#ffffff'
                                    }
                                  : {})
                              }}
                              onClick={() => toggleItem('theoryDone', item.id)}
                              aria-pressed={isDone}
                            >
                              {isDone ? <Check size={12} /> : null}
                              <span>Done</span>
                            </button>

                            <button
                              type="button"
                              className="btn btn-sm"
                              style={{
                                minHeight: 28,
                                padding: '3px 8px',
                                fontSize: '11.5px',
                                ...(isRevise
                                  ? {
                                      background: 'var(--status-ochre-soft)',
                                      borderColor: 'var(--status-ochre-border)',
                                      color: 'var(--status-ochre)',
                                      fontWeight: 600
                                    }
                                  : {})
                              }}
                              onClick={() => toggleReviewFlag(item.id)}
                              aria-pressed={isRevise}
                              title="Flag this topic to review later"
                            >
                              <RotateCcw size={11} />
                              <span>Revise</span>
                            </button>

                            <span style={{ fontWeight: 700, fontSize: '13.5px', marginLeft: '2px' }}>{item.topic}</span>
                            {item.isPractice && <span className="badge badge-english">Lab Prompt</span>}
                          </div>

                          <div className="watch-cluster">
                            <span className={`badge ${item.bestVideo.language === 'Tamil' ? 'badge-tamil' : 'badge-english'}`}>
                              {item.bestVideo.language}
                            </span>
                            <span className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-tertiary)' }}>
                              {item.bestVideo.duration}
                            </span>

                            {item.gapNote && (
                              <button
                                type="button"
                                className="badge badge-gap"
                                style={{ border: '1px solid var(--status-ochre-border)', cursor: 'pointer' }}
                                onClick={() => setOpenTipId(tipOpen ? null : item.id)}
                                title="Show exam tip"
                              >
                                <HelpCircle size={11} />
                                <span>Tip</span>
                              </button>
                            )}

                            <a
                              href={item.bestVideo.url}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-sm btn-primary"
                              title={`${item.bestVideo.title} (${item.bestVideo.channel})`}
                            >
                              <Play size={12} />
                              <span>Watch ({item.bestVideo.channel.split('+')[0].trim()})</span>
                            </a>

                            {item.companionVideos &&
                              item.companionVideos.map(cv => (
                                <a
                                  key={cv.url}
                                  href={cv.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="btn btn-sm"
                                  style={{ fontSize: '11.5px', padding: '3px 8px' }}
                                  title={`${cv.title} (${cv.channel} · ${cv.duration})`}
                                >
                                  <Play size={11} />
                                  <span>+ {cv.channel.split('+')[0].trim()}</span>
                                </a>
                              ))}
                          </div>
                        </div>

                        {tipOpen && item.gapNote && (
                          <div style={{ marginTop: '8px', fontSize: '12.5px', color: 'var(--status-ochre)', background: 'var(--status-ochre-soft)', padding: '6px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--status-ochre-border)' }}>
                            {item.gapNote}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
