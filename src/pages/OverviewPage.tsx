import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, CheckSquare, FileText, FlaskConical, GitCompare } from 'lucide-react';
import { START_HERE_ITEMS } from '../data/startHere';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { useProgress } from '../context/ProgressContext';

const UNIT_SUMMARIES = [
  { unit: 1, name: 'Web Foundations & Advanced TypeScript', detail: 'HTML, CSS, Bootstrap, JS DOM & OOP, TypeScript' },
  { unit: 2, name: 'React Foundations', detail: 'JSX, Virtual DOM, Props, useState, useEffect, Lists' },
  { unit: 3, name: 'Forms, Routing & APIs', detail: 'Controlled/useRef, RHF, React Router, Axios, RxJS' },
  { unit: 4, name: 'Advanced React', detail: 'Error Boundaries, HOCs, Render Props, Lazy, React Query' },
  { unit: 5, name: 'Testing, Context & Redux', detail: 'Jest, RTL, Context.Consumer, Classic Redux & Thunk' }
];

export function OverviewPage() {
  const { state, stats } = useProgress();

  return (
    <div className="stack-lg">
      <header className="view-header">
        <div>
          <span className="brand-code">24IT402 Study Portal</span>
          <h1 className="view-title">Web Development Frameworks — End-to-End Study Workbench</h1>
          <p className="view-lead">
            Verified Tamil-first YouTube roadmap, complete syllabus &amp; gap audit, 6-week daily schedule,
            live React labs, and 11 hands-on exercises aligned for university theory exams and practical labs.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Link to="/roadmap" className="btn btn-primary">
            <BookOpen size={15} />
            <span>Open Video Roadmap</span>
          </Link>
          <Link to="/full-guide" className="btn">
            <FileText size={15} />
            <span>Print / Full View</span>
          </Link>
        </div>
      </header>

      {/* Unit Readiness Overview Strip */}
      <section aria-label="Unit mastery overview">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '12px' }}>
          <h2 style={{ fontSize: '17px' }}>Syllabus Coverage by Unit</h2>
          <span className="mono" style={{ fontSize: '12.5px', color: 'var(--ink-tertiary)' }}>
            {stats.theoryCount}/{stats.totalSyllabus} theory · {stats.labCount}/{stats.totalSyllabus} lab · {stats.watchedCount}/{stats.totalVideos} videos
          </span>
        </div>
        <div className="grid-3">
          {UNIT_SUMMARIES.map(u => {
            const unitTopics = SYLLABUS_ITEMS.filter(item => item.unit === u.unit);
            const unitVideos = ROADMAP_ENTRIES.filter(v => v.unit === u.unit);
            const doneTheory = unitTopics.filter(t => state.theoryDone.includes(t.id)).length;
            const doneVideos = unitVideos.filter(v => state.watchedVideos.includes(v.id)).length;
            const pct = Math.round((doneTheory / unitTopics.length) * 100);
            return (
              <Link
                key={u.unit}
                to={`/roadmap?unit=${u.unit}`}
                className="panel"
                style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-cobalt)' }}>
                    Unit {u.unit}
                  </span>
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-tertiary)' }}>
                    {pct}% audited
                  </span>
                </div>
                <div style={{ fontWeight: 600, fontSize: '14.5px', lineHeight: 1.3 }}>{u.name}</div>
                <div style={{ fontSize: '12.5px', color: 'var(--ink-tertiary)' }}>{u.detail}</div>
                <div className="progress-track" style={{ marginTop: 'auto' }}>
                  <div className="progress-fill pine" style={{ width: `${pct}%` }} />
                </div>
                <div className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-muted)' }}>
                  {doneVideos}/{unitVideos.length} playlists · {doneTheory}/{unitTopics.length} topics
                </div>
              </Link>
            );
          })}
          <div className="panel-recessed" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '14.5px' }}>Quick Jump Sections</div>
              <p style={{ fontSize: '12.5px', color: 'var(--ink-tertiary)', marginTop: '4px' }}>
                Verify version changes or run interactive React Error Boundary &amp; Redux labs directly.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              <Link to="/checklist" className="btn btn-sm"><CheckSquare size={13} /> Gaps</Link>
              <Link to="/plan" className="btn btn-sm"><CalendarDays size={13} /> 6-Week Plan</Link>
              <Link to="/labs" className="btn btn-sm"><FlaskConical size={13} /> Live Labs</Link>
              <Link to="/versions" className="btn btn-sm"><GitCompare size={13} /> Versions</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section E: Start With These */}
      <section className="panel-lift" aria-labelledby="start-here-heading">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px', marginBottom: '16px' }}>
          <div>
            <h2 id="start-here-heading" style={{ fontSize: '19px' }}>E. Start With These (Week 1 Priority Queue)</h2>
            <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
              Watch these 5 verified tutorials in order before moving into DOM OOP or TypeScript.
            </p>
          </div>
          <Link to="/plan" className="btn btn-sm">Open Daily Schedule</Link>
        </div>

        <div className="stack-sm">
          {START_HERE_ITEMS.map(item => (
            <div
              key={item.step}
              style={{
                display: 'grid',
                gridTemplateColumns: 'auto minmax(0, 1fr) auto',
                gap: '14px',
                alignItems: 'center',
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--surface-canvas)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              <span
                className="mono"
                style={{
                  width: 30,
                  height: 30,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent-cobalt-soft)',
                  color: 'var(--accent-cobalt)',
                  fontWeight: 700,
                  fontSize: '13px'
                }}
              >
                {item.step}
              </span>
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>{item.title}</span>
                  <span className={`badge ${item.language === 'Tamil' ? 'badge-tamil' : 'badge-english'}`}>
                    {item.language}
                  </span>
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-tertiary)' }}>
                    {item.duration}
                  </span>
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)', marginTop: '3px' }}>
                  <strong>{item.channel}</strong> — Watch: <span className="mono">{item.watchRange}</span>. {item.covers}
                </div>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm"
                style={{ whiteSpace: 'nowrap' }}
              >
                <span>Watch</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="callout callout-cobalt" style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
        <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <strong>Verification Guarantee:</strong> Every YouTube video URL, chapter timestamp, channel name, and companion GitHub <code className="mono">package.json</code> version across this website was verified directly before inclusion — zero invented links or auto-generated timestamps.
        </div>
      </section>
    </div>
  );
}
