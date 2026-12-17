import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowUpRight, Check, CheckCheck, Printer, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { UnitNumber } from '../types/course';
import { useProgress } from '../context/ProgressContext';

export function ChecklistPage() {
  const [unitFilter, setUnitFilter] = useState<'all' | UnitNumber>('all');
  const [onlyGaps, setOnlyGaps] = useState(false);
  const [onlyPractice, setOnlyPractice] = useState(false);
  const [onlyReview, setOnlyReview] = useState(false);
  const [search, setSearch] = useState('');
  const { state, toggleItem, toggleReviewFlag, setAllInUnitTheory, stats } = useProgress();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SYLLABUS_ITEMS.filter(item => {
      if (unitFilter !== 'all' && item.unit !== unitFilter) return false;
      if (onlyGaps && !item.gapNote) return false;
      if (onlyPractice && !item.isPractice) return false;
      if (onlyReview && state.confidenceByTopic[item.id] !== 'review') return false;
      if (!q) return true;
      return (
        item.topic.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.bestVideo.title.toLowerCase().includes(q) ||
        item.bestVideo.channel.toLowerCase().includes(q) ||
        (item.gapNote?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [unitFilter, onlyGaps, onlyPractice, onlyReview, search, state.confidenceByTopic]);

  const gapCount = SYLLABUS_ITEMS.filter(s => Boolean(s.gapNote)).length;

  return (
    <div className="stack-md">
      <header className="view-header">
        <div>
          <h1 className="view-title">B. Complete Syllabus Coverage Checklist &amp; Mastery</h1>
          <p className="view-lead">
            All {SYLLABUS_ITEMS.length} syllabus topics mapped to verified YouTube lessons. Track{' '}
            <strong>Theory</strong>, <strong>Lab Coding</strong>, and <strong>Mastery / Revision</strong> independently.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {unitFilter !== 'all' && (
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                const ids = SYLLABUS_ITEMS.filter(i => i.unit === unitFilter).map(i => i.id);
                const allMarked = ids.every(id => state.theoryDone.includes(id));
                setAllInUnitTheory(ids, !allMarked);
              }}
            >
              <CheckCheck size={14} />
              <span>Toggle All Unit {unitFilter} Studied</span>
            </button>
          )}
          <Link to="/full-guide" className="btn btn-sm">
            <Printer size={14} />
            <span>Print PDF</span>
          </Link>
        </div>
      </header>

      <div className="callout callout-ochre" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Honest Gap Transparency ({gapCount} combined-skill items):</strong> Topics requiring combining concepts or college-specific prompts (TS typed arrow functions, utility types in Jest, domain Student Roles list, <code className="mono">withBorder</code> HOC, and Auth/Counter reducers) are paired directly with targeted Lab Exercises and live Sandboxes.
        </div>
      </div>

      <div className="filter-bar">
        <div className="pill-group" aria-label="Filter by Unit">
          <button
            type="button"
            className={`pill-btn ${unitFilter === 'all' ? 'active' : ''}`}
            onClick={() => setUnitFilter('all')}
          >
            All ({SYLLABUS_ITEMS.length})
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
          aria-pressed={onlyReview}
        >
          Needs Revision ({stats.reviewCount})
        </button>

        <button
          type="button"
          className={`btn btn-sm ${onlyGaps ? 'btn-primary' : ''}`}
          onClick={() => setOnlyGaps(v => !v)}
          aria-pressed={onlyGaps}
        >
          Show Gaps Only ({gapCount})
        </button>

        <button
          type="button"
          className={`btn btn-sm ${onlyPractice ? 'btn-primary' : ''}`}
          onClick={() => setOnlyPractice(v => !v)}
          aria-pressed={onlyPractice}
        >
          Practice Prompts Only
        </button>

        <input
          type="search"
          className="input-control"
          placeholder="Filter syllabus topics or channels..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: '1 1 200px' }}
          aria-label="Filter syllabus topics"
        />
      </div>

      <div className="table-wrap desktop-table-only">
        <table className="data-table" style={{ tableLayout: 'fixed' }}>
          <thead>
            <tr>
              <th style={{ width: '70px' }}>Studied</th>
              <th style={{ width: '64px' }}>Coded</th>
              <th style={{ width: '104px' }}>Revise</th>
              <th style={{ width: '13%' }}>Unit / Area</th>
              <th style={{ width: '21%' }}>Verified Syllabus Topic</th>
              <th style={{ width: '30%' }}>Verified YouTube Lessons</th>
              <th style={{ width: '16%' }}>Status / Notes</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(item => {
              const theoryOk = state.theoryDone.includes(item.id);
              const labOk = state.labDone.includes(item.id);
              const conf = state.confidenceByTopic[item.id];
              const linkedResources = ROADMAP_ENTRIES.filter(r => item.mappedResourceIds.includes(r.id));
              return (
                <tr key={item.id} className={theoryOk && labOk ? 'is-done' : ''}>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={{
                        width: 32,
                        padding: 0,
                        ...(theoryOk
                          ? {
                              background: 'var(--status-pine-soft)',
                              borderColor: 'var(--status-pine-border)',
                              color: 'var(--status-pine)'
                            }
                          : {})
                      }}
                      onClick={() => toggleItem('theoryDone', item.id)}
                      aria-pressed={theoryOk}
                      title="Toggle Theory Done"
                    >
                      {theoryOk ? <Check size={14} /> : ''}
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={{
                        width: 32,
                        padding: 0,
                        ...(labOk
                          ? {
                              background: 'var(--accent-cobalt-soft)',
                              borderColor: 'var(--accent-cobalt-border)',
                              color: 'var(--accent-cobalt)'
                            }
                          : {})
                      }}
                      onClick={() => toggleItem('labDone', item.id)}
                      aria-pressed={labOk}
                      title="Toggle Lab Coded"
                    >
                      {labOk ? <Check size={14} /> : ''}
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={{
                        width: '100%',
                        fontSize: '11.5px',
                        padding: '3px 6px',
                        whiteSpace: 'nowrap',
                        ...(conf === 'review'
                          ? {
                              background: 'var(--status-ochre-soft)',
                              borderColor: 'var(--status-ochre-border)',
                              color: 'var(--status-ochre)',
                              fontWeight: 600
                            }
                          : {})
                      }}
                      onClick={() => toggleReviewFlag(item.id)}
                      aria-pressed={conf === 'review'}
                      title="Flag topic for revision before exams"
                    >
                      <RotateCcw size={11} />
                      <span>{conf === 'review' ? 'Revise' : 'Flag'}</span>
                    </button>
                  </td>
                  <td>
                    <div className="mono" style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--accent-cobalt)' }}>
                      Unit {item.unit}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-secondary)', marginTop: '2px' }}>{item.section}</div>
                    {item.isPractice && (
                      <span className="badge badge-english" style={{ marginTop: '4px' }}>
                        Lab Practice
                      </span>
                    )}
                  </td>
                  <td style={{ fontWeight: 600, fontSize: '13px' }}>{item.topic}</td>
                  <td>
                    <div className="stack-sm">
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', alignItems: 'center' }}>
                        <span className={`badge ${item.bestVideo.language === 'Tamil' ? 'badge-tamil' : 'badge-english'}`}>
                          {item.bestVideo.language}
                        </span>
                        <span style={{ fontSize: '12.5px', fontWeight: 600 }}>{item.bestVideo.channel}</span>
                        <span className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-tertiary)' }}>
                          ({item.bestVideo.duration})
                        </span>
                      </div>
                      <a
                        href={item.bestVideo.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-primary"
                        style={{ alignSelf: 'flex-start', textAlign: 'left' }}
                      >
                        <span>{item.bestVideo.title}</span>
                        <ArrowUpRight size={13} style={{ flexShrink: 0 }} />
                      </a>
                      {item.companionVideos && item.companionVideos.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                          {item.companionVideos.map(cv => (
                            <a
                              key={cv.url}
                              href={cv.url}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-sm"
                              style={{ fontSize: '11.5px', padding: '3px 8px', textAlign: 'left' }}
                            >
                              <span>+ {cv.title} ({cv.language === 'Tamil' ? 'TA' : 'EN'} · {cv.duration})</span>
                              <ArrowUpRight size={11} style={{ flexShrink: 0 }} />
                            </a>
                          ))}
                        </div>
                      )}
                      {item.bestVideo.timestampNote && (
                        <div className="mono" style={{ fontSize: '11.5px', color: 'var(--accent-cobalt)' }}>
                          {item.bestVideo.timestampNote}
                        </div>
                      )}
                      {linkedResources.length > 1 && (
                        <div style={{ fontSize: '11.5px', color: 'var(--ink-tertiary)' }}>
                          Playlist resources: {linkedResources.map(r => r.channel.split('+')[0].trim()).join(' + ')}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    {item.gapNote ? (
                      <div style={{ fontSize: '12px', color: 'var(--status-ochre)', background: 'var(--status-ochre-soft)', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--status-ochre-border)' }}>
                        {item.gapNote}
                      </div>
                    ) : (
                      <span className="badge badge-tamil">Direct video match</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Responsive Checklist Cards on Mobile (<960px) */}
      <div className="mobile-cards-only" aria-label="Mobile syllabus checklist">
        {filtered.map(item => {
          const theoryOk = state.theoryDone.includes(item.id);
          const labOk = state.labDone.includes(item.id);
          const conf = state.confidenceByTopic[item.id];
          return (
            <article key={item.id} className="panel stack-sm">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--accent-cobalt)' }}>
                  UNIT {item.unit} · {item.section}
                </span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={
                      theoryOk
                        ? {
                            background: 'var(--status-pine-soft)',
                            borderColor: 'var(--status-pine-border)',
                            color: 'var(--status-pine)',
                            fontWeight: 600
                          }
                        : undefined
                    }
                    onClick={() => toggleItem('theoryDone', item.id)}
                  >
                    {theoryOk ? <Check size={13} /> : null}
                    <span>Studied</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={
                      labOk
                        ? {
                            background: 'var(--accent-cobalt-soft)',
                            borderColor: 'var(--accent-cobalt-border)',
                            color: 'var(--accent-cobalt)',
                            fontWeight: 600
                          }
                        : undefined
                    }
                    onClick={() => toggleItem('labDone', item.id)}
                  >
                    {labOk ? <Check size={13} /> : null}
                    <span>Coded</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={
                      conf === 'review'
                        ? {
                            background: 'var(--status-ochre-soft)',
                            borderColor: 'var(--status-ochre-border)',
                            color: 'var(--status-ochre)',
                            fontWeight: 600
                          }
                        : undefined
                    }
                    onClick={() => toggleReviewFlag(item.id)}
                  >
                    {conf === 'review' ? 'Revise' : 'Flag Revise'}
                  </button>
                </div>
              </div>
              <div style={{ fontWeight: 700, fontSize: '14px' }}>{item.topic}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                <span className={`badge ${item.bestVideo.language === 'Tamil' ? 'badge-tamil' : 'badge-english'}`}>
                  {item.bestVideo.language}
                </span>
                <span style={{ fontSize: '12.5px', fontWeight: 600 }}>{item.bestVideo.channel}</span>
                <span className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-tertiary)' }}>
                  ({item.bestVideo.duration})
                </span>
              </div>
              <a
                href={item.bestVideo.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-primary"
                style={{ alignSelf: 'flex-start', textAlign: 'left' }}
              >
                <span>Watch: {item.bestVideo.title}</span>
                <ArrowUpRight size={13} style={{ flexShrink: 0 }} />
              </a>
              {item.companionVideos && item.companionVideos.map(cv => (
                <a
                  key={cv.url}
                  href={cv.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm"
                  style={{ alignSelf: 'flex-start', textAlign: 'left', fontSize: '12px' }}
                >
                  <span>+ {cv.title} ({cv.language === 'Tamil' ? 'TA' : 'EN'})</span>
                  <ArrowUpRight size={12} style={{ flexShrink: 0 }} />
                </a>
              ))}
              {item.bestVideo.timestampNote && (
                <div className="mono" style={{ fontSize: '11.5px', color: 'var(--accent-cobalt)' }}>
                  {item.bestVideo.timestampNote}
                </div>
              )}
              {item.gapNote && (
                <div style={{ fontSize: '12px', color: 'var(--status-ochre)', background: 'var(--status-ochre-soft)', padding: '8px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--status-ochre-border)' }}>
                  {item.gapNote}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
