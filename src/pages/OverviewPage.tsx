import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Flame,
  FolderGit2,
  HelpCircle,
  Play,
  Plus,
  RotateCcw,
  Star
} from 'lucide-react';
import { START_HERE_ITEMS } from '../data/startHere';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { UnitNumber } from '../types/course';
import { useProgress } from '../context/ProgressContext';

const UNIT_META: Record<UnitNumber, { label: string; sub: string }> = {
  1: { label: 'Unit 1', sub: 'HTML, CSS, Bootstrap, JS & TypeScript' },
  2: { label: 'Unit 2', sub: 'React Core, State, Effects & Lists' },
  3: { label: 'Unit 3', sub: 'Forms, React Router, Axios & RxJS' },
  4: { label: 'Unit 4', sub: 'Error Boundaries, HOCs, Lazy & React Query' },
  5: { label: 'Unit 5', sub: 'Testing, Context API & Redux/Thunk' }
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
  const activeUnit: UnitNumber =
    unitParam >= 1 && unitParam <= 5 ? (unitParam as UnitNumber) : 1;

  const { state, toggleItem, cycleConfidence, logStudyMinutes, setDailyGoalMinutes, stats } = useProgress();

  const [langFilter, setLangFilter] = useState<'All' | 'Tamil' | 'English'>('All');
  const [onlyReview, setOnlyReview] = useState(false);
  const [showStartQueue, setShowStartQueue] = useState(() => stats.theoryCount < 6);
  const [showPlaylists, setShowPlaylists] = useState(false);
  const [openTipId, setOpenTipId] = useState<string | null>(null);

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

  const selectUnit = (u: UnitNumber) => {
    setOnlyReview(false);
    setSearchParams({ unit: String(u) });
    setOpenTipId(null);
  };

  const todayPct = Math.min(100, Math.round((stats.todayMinutes / state.dailyGoalMinutes) * 100));

  return (
    <div className="stack-lg">
      {/* Compact Header */}
      <header className="view-header" style={{ marginBottom: '0px' }}>
        <div>
          <span className="brand-code">24IT402 · Watch, Code &amp; Track Mastery</span>
          <h1 className="view-title">Step-by-Step YouTube Course Map</h1>
          <p className="view-lead">
            Follow your daily target below, open verified YouTube lessons by unit, and mark <strong>Theory</strong>,{' '}
            <strong>Lab</strong>, and <strong>Mastery</strong>.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Link to="/plan" className="btn btn-primary">
            <CalendarDays size={15} />
            <span>Open 6-Week Plan</span>
          </Link>
          <Link to="/labs" className="btn">
            <span>Practice Labs</span>
          </Link>
        </div>
      </header>

      {/* Daily Regularity & Mastery Tracker */}
      <section className="panel stack-md" aria-labelledby="daily-tracker-heading">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="badge badge-mixed">Daily Process</span>
            <h2 id="daily-tracker-heading" style={{ fontSize: '17px' }}>Your Study Streak &amp; Mastery Tracker</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-secondary)' }}>Daily Target:</span>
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

        {/* Next Up Recommended Launcher */}
        {(stats.nextPlanDay || stats.nextTopic) && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              padding: '12px 14px',
              borderRadius: 'var(--radius-md)',
              border: '2px solid #111111',
              background: 'var(--nb-yellow)',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ minWidth: 0, flex: '1 1 280px' }}>
              <div className="mono" style={{ fontSize: '11px', fontWeight: 700 }}>
                CONTINUE TODAY · {stats.nextPlanDay ? `WEEK ${stats.nextPlanDay.week} · ${stats.nextPlanDay.dayRange.toUpperCase()}` : `UNIT ${stats.nextTopic?.unit}`}
              </div>
              <div style={{ fontWeight: 700, fontSize: '14.5px', marginTop: '2px' }}>
                {stats.nextPlanDay ? stats.nextPlanDay.focus : stats.nextTopic?.topic}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
              {stats.nextPlanDay?.watchLinks[0] && (
                <a
                  href={stats.nextPlanDay.watchLinks[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm"
                >
                  <Play size={12} />
                  <span>Watch: {stats.nextPlanDay.watchLinks[0].label}</span>
                </a>
              )}
              {!stats.nextPlanDay && stats.nextTopic && (
                <a
                  href={stats.nextTopic.bestVideo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm"
                >
                  <Play size={12} />
                  <span>Watch Next Topic</span>
                </a>
              )}
              {stats.nextPlanDay && (
                <Link to="/plan" className="btn btn-sm">
                  <span>Go to Week {stats.nextPlanDay.week}</span>
                  <ArrowUpRight size={13} />
                </Link>
              )}
            </div>
          </div>
        )}

        {/* 4 Metric Tiles */}
        <div className="grid-4">
          <div className="tracker-tile">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-tertiary)' }}>Study Streak</span>
              <Flame size={15} />
            </div>
            <div className="mono" style={{ fontSize: '20px', fontWeight: 700 }}>
              {stats.currentStreak} day{stats.currentStreak === 1 ? '' : 's'}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
              {stats.activeDaysCount} active day{stats.activeDaysCount === 1 ? '' : 's'} logged
            </div>
          </div>

          <div className="tracker-tile" style={{ background: todayPct >= 100 ? 'rgba(158, 240, 200, 0.35)' : undefined }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-tertiary)' }}>Today&apos;s Focus</span>
              <Clock size={15} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '6px' }}>
              <span className="mono" style={{ fontSize: '19px', fontWeight: 700 }}>
                {stats.todayMinutes}/{state.dailyGoalMinutes}m
              </span>
              <button
                type="button"
                className="btn btn-sm btn-primary"
                style={{ minHeight: 24, padding: '2px 7px', fontSize: '11px' }}
                onClick={() => logStudyMinutes(15)}
                title="Log 15 minutes studied today"
              >
                <Plus size={11} />
                <span>15m</span>
              </button>
            </div>
            <div className="progress-track" style={{ height: 8 }}>
              <div className="progress-fill pine" style={{ width: `${todayPct}%` }} />
            </div>
          </div>

          <div className="tracker-tile" style={{ background: 'rgba(158, 240, 200, 0.28)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-tertiary)' }}>Mastery Progress</span>
              <Award size={15} />
            </div>
            <div className="mono" style={{ fontSize: '20px', fontWeight: 700 }}>
              {stats.masteredCount}/{stats.totalSyllabus}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
              {stats.theoryCount} theory · {stats.labCount} coded · {stats.exercisesCount}/{stats.totalExercises} labs
            </div>
          </div>

          <div className="tracker-tile" style={{ background: stats.reviewCount > 0 ? 'rgba(255, 204, 168, 0.45)' : undefined }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--ink-tertiary)' }}>Revision Queue</span>
              <RotateCcw size={14} />
            </div>
            <div className="mono" style={{ fontSize: '20px', fontWeight: 700 }}>
              {stats.reviewCount} topic{stats.reviewCount === 1 ? '' : 's'}
            </div>
            <div>
              <button
                type="button"
                className={`btn btn-sm ${onlyReview ? 'btn-primary' : ''}`}
                style={{ width: '100%', minHeight: 26, fontSize: '11.5px', padding: '2px 8px' }}
                onClick={() => setOnlyReview(v => !v)}
              >
                {onlyReview ? 'Show All Unit Topics' : `Drill Revision (${stats.reviewCount})`}
              </button>
            </div>
          </div>
        </div>

        {/* 14-Day Activity Grid */}
        <div className="stack-sm">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700 }}>Last 14 Days Consistency</span>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', fontSize: '11px', fontWeight: 600 }}>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--surface-paper)', border: '1.5px solid #111111', marginRight: 3 }} />Idle</span>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--nb-sky)', border: '1.5px solid #111111', marginRight: 3 }} />Active</span>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, background: 'var(--nb-mint)', border: '1.5px solid #111111', marginRight: 3 }} />Goal Met</span>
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

        {/* Unit 1-5 Completion Strip */}
        <div className="unit-mini-grid" aria-label="Unit mastery overview">
          {stats.unitStats.map(uStat => (
            <button
              key={uStat.unit}
              type="button"
              className={`unit-mini-btn ${!onlyReview && activeUnit === uStat.unit ? 'active' : ''}`}
              onClick={() => selectUnit(uStat.unit)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', fontWeight: 700 }}>
                <span>Unit {uStat.unit}</span>
                <span className="mono">{uStat.percent}%</span>
              </div>
              <div className="progress-track" style={{ height: 7 }}>
                <div className="progress-fill pine" style={{ width: `${uStat.percent}%` }} />
              </div>
              <div className="mono" style={{ fontSize: '10.5px', color: 'var(--ink-secondary)' }}>
                {uStat.theoryDone}/{uStat.total} T · {uStat.labDone}/{uStat.total} L
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Collapsible Week-1 Start Here Strip */}
      <section className="panel" aria-labelledby="start-here-heading" style={{ padding: '16px 18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span className="badge badge-tamil">Day 1 Start</span>
            <h2 id="start-here-heading" style={{ fontSize: '16px' }}>E. Start With These (First 5 Videos)</h2>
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
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--surface-canvas)',
                  border: '2px solid #111111'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: '1 1 260px' }}>
                  <span
                    className="mono"
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '5px',
                      border: '1.5px solid #111111',
                      background: 'var(--nb-yellow)',
                      color: '#111111',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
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

      {/* Unit Stepper + Language / Revision Toggle */}
      <section className="stack-md">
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
              className={`btn btn-sm ${onlyReview ? 'btn-primary' : ''}`}
              style={onlyReview ? { background: 'var(--nb-peach)' } : undefined}
              onClick={() => setOnlyReview(v => !v)}
            >
              <RotateCcw size={13} />
              <span>Needs Revision ({stats.reviewCount})</span>
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setShowPlaylists(p => !p)}
            >
              {showPlaylists ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              <span>Full Playlists ({unitPlaylists.length})</span>
            </button>
          </div>
        </div>

        {/* Unit Title Banner */}
        <div className="panel-recessed" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <span className="mono" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent-cobalt)' }}>
              {onlyReview ? 'SPACED REVISION FILTER (UNITS 1–5)' : UNIT_META[activeUnit].label.toUpperCase()}
            </span>
            <h2 style={{ fontSize: '18px', marginTop: '2px' }}>
              {onlyReview ? `Topics Marked "Revise" (${unitItems.length})` : UNIT_META[activeUnit].sub}
            </h2>
          </div>
          <Link to="/checklist" className="btn btn-sm">
            <span>All {SYLLABUS_ITEMS.length} Syllabus Topics</span>
            <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Optional Expanded Full Playlists + Timestamp Chips */}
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
                {pl.additionalLinks && pl.additionalLinks.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '4px' }}>
                    {pl.additionalLinks.map(al => (
                      <a key={al.url} href={al.url} target="_blank" rel="noreferrer" className="chapter-chip">
                        <Play size={10} />
                        <span>{al.label}</span>
                        <span className="chapter-time">{al.duration}</span>
                      </a>
                    ))}
                  </div>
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

        {/* Empty State for Revision Filter */}
        {onlyReview && sections.length === 0 && (
          <div className="panel callout-pine" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <strong>Zero topics marked &quot;Revise&quot;!</strong> Use the <code className="mono">Rate</code> button on any topic to cycle between <strong>Mastered</strong> and <strong>Revise</strong>.
            </div>
            <button type="button" className="btn btn-sm" onClick={() => setOnlyReview(false)}>
              Back to Unit {activeUnit}
            </button>
          </div>
        )}

        {/* Grouped Syllabus Topic Watchlist */}
        <div className="stack-md">
          {sections.map(sec => (
            <div key={sec.name} className="panel stack-sm" style={{ padding: '16px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #111111', paddingBottom: '8px' }}>
                <h3 style={{ fontSize: '15px', color: 'var(--accent-cobalt)' }}>{sec.name}</h3>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {sec.items.length} topic{sec.items.length === 1 ? '' : 's'}
                </span>
              </div>

              <div className="stack-sm">
                {sec.items.map(item => {
                  const theoryDone = state.theoryDone.includes(item.id);
                  const labDone = state.labDone.includes(item.id);
                  const conf = state.confidenceByTopic[item.id];
                  const tipOpen = openTipId === item.id;
                  return (
                    <div
                      key={item.id}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: conf === 'review'
                          ? 'rgba(255, 204, 168, 0.35)'
                          : theoryDone && labDone
                            ? 'rgba(158, 240, 200, 0.35)'
                            : 'var(--surface-canvas)',
                        border: '2px solid #111111'
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: '1 1 300px', minWidth: 0, flexWrap: 'wrap' }}>
                          <button
                            type="button"
                            className={`btn btn-sm ${theoryDone ? 'btn-primary' : ''}`}
                            style={{
                              minHeight: 28,
                              padding: '3px 8px',
                              fontSize: '11.5px',
                              ...(theoryDone ? { background: 'var(--nb-mint)', color: '#111111' } : {})
                            }}
                            onClick={() => toggleItem('theoryDone', item.id)}
                            title="Mark Theory Understood"
                          >
                            {theoryDone ? <Check size={12} /> : null}
                            <span>Theory</span>
                          </button>

                          <button
                            type="button"
                            className={`btn btn-sm ${labDone ? 'btn-primary' : ''}`}
                            style={{
                              minHeight: 28,
                              padding: '3px 8px',
                              fontSize: '11.5px',
                              ...(labDone ? { background: 'var(--nb-sky)', color: '#111111' } : {})
                            }}
                            onClick={() => toggleItem('labDone', item.id)}
                            title="Mark Lab Coded"
                          >
                            {labDone ? <Check size={12} /> : null}
                            <span>Lab</span>
                          </button>

                          <button
                            type="button"
                            className="btn btn-sm"
                            style={{
                              minHeight: 28,
                              padding: '3px 8px',
                              fontSize: '11.5px',
                              ...(conf === 'mastered'
                                ? { background: 'var(--nb-mint)', color: '#111111' }
                                : conf === 'review'
                                  ? { background: 'var(--nb-peach)', color: '#111111' }
                                  : {})
                            }}
                            onClick={() => cycleConfidence(item.id)}
                            title="Cycle confidence: Rate -> Mastered -> Revise"
                          >
                            {conf === 'mastered' ? (
                              <>
                                <Star size={11} />
                                <span>Master</span>
                              </>
                            ) : conf === 'review' ? (
                              <>
                                <RotateCcw size={11} />
                                <span>Revise</span>
                              </>
                            ) : (
                              <span>Rate</span>
                            )}
                          </button>

                          <span style={{ fontWeight: 700, fontSize: '13.5px', marginLeft: '2px' }}>{item.topic}</span>
                          {item.isPractice && <span className="badge badge-english">Practice</span>}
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
                              style={{ border: '2px solid #111111', cursor: 'pointer' }}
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
                            <span>{item.bestVideo.channel.split('+')[0].trim()}</span>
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
                        <div style={{ marginTop: '8px', fontSize: '12.5px', color: '#111111', background: 'var(--nb-peach)', padding: '6px 10px', borderRadius: 'var(--radius-sm)', border: '2px solid #111111' }}>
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
      </section>
    </div>
  );
}
