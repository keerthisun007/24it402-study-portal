import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CalendarDays, Check, ChevronDown, ChevronUp, FolderGit2, HelpCircle, Play } from 'lucide-react';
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

  const [langFilter, setLangFilter] = useState<'All' | 'Tamil' | 'English'>('All');
  const [showStartQueue, setShowStartQueue] = useState(true);
  const [showPlaylists, setShowPlaylists] = useState(false);
  const [openTipId, setOpenTipId] = useState<string | null>(null);

  const { state, toggleItem } = useProgress();

  const unitItems = useMemo(() => {
    return SYLLABUS_ITEMS.filter(item => {
      if (item.unit !== activeUnit) return false;
      if (langFilter !== 'All' && item.bestVideo.language !== langFilter) return false;
      return true;
    });
  }, [activeUnit, langFilter]);

  const sections = useMemo(() => {
    const groups: { name: string; items: typeof unitItems }[] = [];
    for (const item of unitItems) {
      let g = groups.find(x => x.name === item.section);
      if (!g) {
        g = { name: item.section, items: [] };
        groups.push(g);
      }
      g.items.push(item);
    }
    return groups;
  }, [unitItems]);

  const unitPlaylists = useMemo(
    () => ROADMAP_ENTRIES.filter(r => r.unit === activeUnit),
    [activeUnit]
  );

  const selectUnit = (u: UnitNumber) => {
    setSearchParams({ unit: String(u) });
    setOpenTipId(null);
  };

  return (
    <div className="stack-lg">
      {/* Compact Header */}
      <header className="view-header" style={{ marginBottom: '4px' }}>
        <div>
          <span className="brand-code">24IT402 · Watch &amp; Practice</span>
          <h1 className="view-title">Step-by-Step YouTube Course Map</h1>
          <p className="view-lead">
            Pick a unit below, click any <strong>Watch</strong> button to open that exact YouTube topic, and check it off.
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
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: '1 1 260px' }}>
                  <span
                    className="mono"
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '5px',
                      background: 'var(--accent-cobalt-soft)',
                      color: 'var(--accent-cobalt)',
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
                    <div style={{ fontWeight: 600, fontSize: '13.5px' }}>{item.title}</div>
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

      {/* Unit Stepper + Language Toggle */}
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
                  className={`pill-btn ${activeUnit === u ? 'active' : ''}`}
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
              {UNIT_META[activeUnit].label.toUpperCase()}
            </span>
            <h2 style={{ fontSize: '18px', marginTop: '2px' }}>{UNIT_META[activeUnit].sub}</h2>
          </div>
          <Link to="/checklist" className="btn btn-sm">
            <span>All 61 Syllabus Topics</span>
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
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>{pl.title}</div>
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
                        key={`${ch.time}-${i}`}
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

        {/* Grouped Syllabus Topic Watchlist (Clean, Scannable, Low Text) */}
        <div className="stack-md">
          {sections.map(sec => (
            <div key={sec.name} className="panel stack-sm" style={{ padding: '16px 18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #111111', paddingBottom: '8px' }}>
                <h3 style={{ fontSize: '15px', color: 'var(--accent-cobalt)' }}>{sec.name}</h3>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {sec.items.length} topics
                </span>
              </div>

              <div className="stack-sm">
                {sec.items.map(item => {
                  const theoryDone = state.theoryDone.includes(item.id);
                  const labDone = state.labDone.includes(item.id);
                  const tipOpen = openTipId === item.id;
                  return (
                    <div
                      key={item.id}
                      style={{
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: theoryDone ? 'rgba(158, 240, 200, 0.35)' : 'var(--surface-canvas)',
                        border: '2px solid #111111'
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 280px', minWidth: 0 }}>
                          <button
                            type="button"
                            className={`btn btn-sm ${theoryDone ? 'btn-primary' : ''}`}
                            style={{
                              height: 28,
                              padding: '0 8px',
                              fontSize: '11.5px',
                              ...(theoryDone ? { background: 'var(--nb-mint)', color: '#111111' } : {})
                            }}
                            onClick={() => toggleItem('theoryDone', item.id)}
                            title="Mark Theory Done"
                          >
                            {theoryDone ? <Check size={12} /> : null}
                            <span>Theory</span>
                          </button>

                          <button
                            type="button"
                            className={`btn btn-sm ${labDone ? 'btn-primary' : ''}`}
                            style={{
                              height: 28,
                              padding: '0 8px',
                              fontSize: '11.5px',
                              ...(labDone ? { background: 'var(--nb-sky)', color: '#111111' } : {})
                            }}
                            onClick={() => toggleItem('labDone', item.id)}
                            title="Mark Lab Coded"
                          >
                            {labDone ? <Check size={12} /> : null}
                            <span>Lab</span>
                          </button>

                          <span style={{ fontWeight: 600, fontSize: '13.5px' }}>{item.topic}</span>
                          {item.isPractice && <span className="badge badge-english">Practice</span>}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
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
                        </div>
                      </div>

                      {tipOpen && item.gapNote && (
                        <div style={{ marginTop: '8px', fontSize: '12.5px', color: 'var(--status-ochre)', background: 'var(--status-ochre-soft)', padding: '6px 10px', borderRadius: '5px' }}>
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
