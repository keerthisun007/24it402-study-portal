import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowUpRight, Check, CheckCheck } from 'lucide-react';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { UnitNumber } from '../types/course';
import { useProgress } from '../context/ProgressContext';

export function ChecklistPage() {
  const [unitFilter, setUnitFilter] = useState<'all' | UnitNumber>('all');
  const [onlyGaps, setOnlyGaps] = useState(false);
  const [onlyPractice, setOnlyPractice] = useState(false);
  const [search, setSearch] = useState('');
  const { state, toggleItem, setAllInUnitTheory } = useProgress();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SYLLABUS_ITEMS.filter(item => {
      if (unitFilter !== 'all' && item.unit !== unitFilter) return false;
      if (onlyGaps && !item.gapNote) return false;
      if (onlyPractice && !item.isPractice) return false;
      if (!q) return true;
      return (
        item.topic.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q) ||
        item.mappedHint.toLowerCase().includes(q) ||
        (item.gapNote?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [unitFilter, onlyGaps, onlyPractice, search]);

  const gapCount = SYLLABUS_ITEMS.filter(s => Boolean(s.gapNote)).length;

  return (
    <div className="stack-md">
      <header className="view-header">
        <div>
          <h1 className="view-title">B. Complete Syllabus Coverage Checklist &amp; Gaps</h1>
          <p className="view-lead">
            Every verified syllabus topic and unit Practice prompt mapped to curated resources. Track both{' '}
            <strong>Theory Exam Readiness</strong> and <strong>Hands-on Lab Coding</strong> independently.
          </p>
        </div>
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
            <span>Toggle All Unit {unitFilter} Theory</span>
          </button>
        )}
      </header>

      <div className="callout callout-ochre" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
        <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Honest Gap Transparency ({gapCount} flagged items):</strong> Rather than pretending every single video shows every sub-question word-for-word (such as TypeScript utility types for unit testing, <code className="mono">withBorder</code> HOCs, or HTML <code className="mono">textarea</code>/<code className="mono">action</code> attributes), every subtle gap is marked directly below with the exact Exercise or study drill that closes it.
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
          placeholder="Filter syllabus topics..."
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
              <th style={{ width: '54px' }}>Theory</th>
              <th style={{ width: '52px' }}>Lab</th>
              <th style={{ width: '13%' }}>Unit / Area</th>
              <th style={{ width: '24%' }}>Verified Syllabus Topic</th>
              <th style={{ width: '32%' }}>Best YT Video to Watch</th>
              <th style={{ width: '20%' }}>Gaps / Notes</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(item => {
              const theoryOk = state.theoryDone.includes(item.id);
              const labOk = state.labDone.includes(item.id);
              const linkedResources = ROADMAP_ENTRIES.filter(r => item.mappedResourceIds.includes(r.id));
              return (
                <tr key={item.id} className={theoryOk && labOk ? 'is-done' : ''}>
                  <td>
                    <button
                      type="button"
                      className={`btn btn-sm ${theoryOk ? 'btn-primary' : ''}`}
                      style={{
                        width: 32,
                        padding: 0,
                        ...(theoryOk ? { background: 'var(--nb-mint)', borderColor: '#111111', color: '#111111' } : {})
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
                      className={`btn btn-sm ${labOk ? 'btn-primary' : ''}`}
                      style={{
                        width: 32,
                        padding: 0,
                        ...(labOk ? { background: 'var(--nb-sky)', borderColor: '#111111', color: '#111111' } : {})
                      }}
                      onClick={() => toggleItem('labDone', item.id)}
                      aria-pressed={labOk}
                      title="Toggle Lab Coded"
                    >
                      {labOk ? <Check size={14} /> : ''}
                    </button>
                  </td>
                  <td>
                    <div className="mono" style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--accent-cobalt)' }}>
                      Unit {item.unit}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-secondary)', marginTop: '2px' }}>{item.section}</div>
                    {item.isPractice && (
                      <span className="badge badge-english" style={{ marginTop: '4px' }}>
                        Lab Practice
                      </span>
                    )}
                  </td>
                  <td style={{ fontWeight: 500, fontSize: '13px' }}>{item.topic}</td>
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
                        style={{ alignSelf: 'flex-start', height: 'auto', minHeight: 28, padding: '4px 10px', textAlign: 'left' }}
                      >
                        <span>{item.bestVideo.title}</span>
                        <ArrowUpRight size={13} style={{ flexShrink: 0 }} />
                      </a>
                      {item.bestVideo.timestampNote && (
                        <div className="mono" style={{ fontSize: '11.5px', color: 'var(--accent-cobalt)' }}>
                          {item.bestVideo.timestampNote}
                        </div>
                      )}
                      {linkedResources.length > 1 && (
                        <div style={{ fontSize: '11.5px', color: 'var(--ink-tertiary)' }}>
                          Also in: {item.mappedHint}
                        </div>
                      )}
                    </div>
                  </td>
                  <td>
                    {item.gapNote ? (
                      <div style={{ fontSize: '12px', color: '#111111', background: 'var(--nb-peach)', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '2px solid #111111' }}>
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
          return (
            <article key={item.id} className="panel stack-sm">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-cobalt)' }}>
                  UNIT {item.unit} · {item.section}
                </span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${theoryOk ? 'btn-primary' : ''}`}
                    style={theoryOk ? { background: 'var(--nb-mint)', borderColor: '#111111', color: '#111111' } : undefined}
                    onClick={() => toggleItem('theoryDone', item.id)}
                  >
                    {theoryOk ? <Check size={13} /> : null}
                    <span>Theory</span>
                  </button>
                  <button
                    type="button"
                    className={`btn btn-sm ${labOk ? 'btn-primary' : ''}`}
                    style={labOk ? { background: 'var(--nb-sky)', borderColor: '#111111', color: '#111111' } : undefined}
                    onClick={() => toggleItem('labDone', item.id)}
                  >
                    {labOk ? <Check size={13} /> : null}
                    <span>Lab</span>
                  </button>
                </div>
              </div>
              <div style={{ fontWeight: 600, fontSize: '14px' }}>{item.topic}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                <span className={`badge ${item.bestVideo.language === 'Tamil' ? 'badge-tamil' : 'badge-english'}`}>
                  {item.bestVideo.language}
                </span>
                <span style={{ fontSize: '12.5px', fontWeight: 500 }}>{item.bestVideo.channel}</span>
                <span className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-tertiary)' }}>
                  ({item.bestVideo.duration})
                </span>
              </div>
              <a
                href={item.bestVideo.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-primary"
                style={{ alignSelf: 'flex-start', height: 'auto', minHeight: 32, padding: '6px 10px' }}
              >
                <span>Watch: {item.bestVideo.title}</span>
                <ArrowUpRight size={13} style={{ flexShrink: 0 }} />
              </a>
              {item.bestVideo.timestampNote && (
                <div className="mono" style={{ fontSize: '11.5px', color: 'var(--accent-cobalt)' }}>
                  {item.bestVideo.timestampNote}
                </div>
              )}
              {item.gapNote && (
                <div style={{ fontSize: '12px', color: '#111111', background: 'var(--nb-peach)', padding: '8px', borderRadius: 'var(--radius-sm)', border: '2px solid #111111' }}>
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
