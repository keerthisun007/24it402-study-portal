import { Printer } from 'lucide-react';
import { START_HERE_ITEMS } from '../data/startHere';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { STUDY_PLAN } from '../data/studyPlan';
import { EXTRA_PREREQS, VERSION_MIGRATIONS } from '../data/versions';
import { CAPSTONE_BLUEPRINT, PRACTICAL_EXERCISES } from '../data/exercises';

export function FullPrintGuidePage() {
  return (
    <div className="stack-lg">
      <header className="view-header">
        <div>
          <span className="brand-code">24IT402 Complete Handbook</span>
          <h1 className="view-title">End-to-End Course Reference &amp; Printable Guide</h1>
          <p className="view-lead">
            All sections E, A, B, C, Version Decoder, Extra Prerequisites, and D assembled on a single printable page.
          </p>
        </div>
        <button type="button" className="btn btn-primary no-print" onClick={() => window.print()}>
          <Printer size={15} />
          <span>Print / Save PDF</span>
        </button>
      </header>

      {/* Section E */}
      <section className="panel stack-sm">
        <h2 style={{ fontSize: '18px' }}>E. Start With These (First 5 Resources)</h2>
        <ol style={{ margin: 0, paddingLeft: '20px', fontSize: '13.5px' }}>
          {START_HERE_ITEMS.map(item => (
            <li key={item.step} style={{ marginBottom: '6px' }}>
              <strong>{item.title}</strong> ({item.channel}, {item.language}, {item.duration}) — Watch{' '}
              <code className="mono">{item.watchRange}</code> — <a href={item.url} target="_blank" rel="noreferrer">{item.url}</a>
            </li>
          ))}
        </ol>
      </section>

      {/* Section A */}
      <section className="stack-sm">
        <h2 style={{ fontSize: '18px' }}>A. Unit-Wise Verified Video Table</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Unit &amp; Topic</th>
                <th>Recommended Video / Playlist</th>
                <th>Channel (Language)</th>
                <th>Direct URL</th>
                <th>Relevant Chapters</th>
              </tr>
            </thead>
            <tbody>
              {ROADMAP_ENTRIES.map(r => (
                <tr key={r.id}>
                  <td><strong>U{r.unit}:</strong> {r.topic}</td>
                  <td>{r.title} ({r.duration})</td>
                  <td>{r.channel} ({r.language})</td>
                  <td style={{ wordBreak: 'break-all', fontSize: '12px' }}>
                    <a href={r.directUrl} target="_blank" rel="noreferrer">{r.directUrl}</a>
                  </td>
                  <td style={{ fontSize: '12px' }}>
                    {r.chapters.length > 0
                      ? r.chapters.map(c => `${c.time} ${c.label}`).join(' · ')
                      : r.chaptersNote}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section B */}
      <section className="stack-sm">
        <h2 style={{ fontSize: '18px' }}>B. Syllabus Mapping &amp; Honest Gaps</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Unit / Section</th>
                <th>Syllabus Topic</th>
                <th>Best YouTube Video to Watch</th>
                <th>Gap Notes</th>
              </tr>
            </thead>
            <tbody>
              {SYLLABUS_ITEMS.map(s => (
                <tr key={s.id}>
                  <td>Unit {s.unit} · {s.section}</td>
                  <td>{s.topic}</td>
                  <td style={{ fontSize: '12px' }}>
                    <strong>{s.bestVideo.title}</strong> ({s.bestVideo.channel}, {s.bestVideo.language}) —{' '}
                    <a href={s.bestVideo.url} target="_blank" rel="noreferrer">{s.bestVideo.url}</a>
                  </td>
                  <td>{s.gapNote ?? 'Direct video match'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section C */}
      <section className="panel stack-sm">
        <h2 style={{ fontSize: '18px' }}>C. 6-Week Daily Plan (1.5–2 Hours/Day)</h2>
        {STUDY_PLAN.map(d => (
          <div key={d.id} style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px', fontSize: '13.5px' }}>
            <strong>Week {d.week} ({d.dayRange}) — {d.focus}:</strong> {d.watchTasks.join(' ')} | <em>Practice:</em> {d.practiceTask}
          </div>
        ))}
      </section>

      {/* Versions & Extra Prereqs */}
      <section className="panel stack-sm">
        <h2 style={{ fontSize: '18px' }}>Tool Versions, Class Component Rule &amp; Separated Prerequisites</h2>
        {VERSION_MIGRATIONS.map(v => (
          <div key={v.id} style={{ fontSize: '13px', marginBottom: '6px' }}>
            <strong>{v.area}:</strong> {v.verifiedInCourses} — <em>Watch out:</em> {v.watchOut}
          </div>
        ))}
        <hr style={{ border: 'none', borderTop: '1px solid var(--border-subtle)', margin: '8px 0' }} />
        {EXTRA_PREREQS.map(p => (
          <div key={p.title} style={{ fontSize: '13px' }}>
            <strong>{p.title}:</strong> {p.skipNote}
          </div>
        ))}
      </section>

      {/* Section D */}
      <section className="panel stack-sm">
        <h2 style={{ fontSize: '18px' }}>D. 11 Lab Exercises &amp; Capstone</h2>
        {PRACTICAL_EXERCISES.map(ex => (
          <div key={ex.id} style={{ fontSize: '13.5px', marginBottom: '6px' }}>
            <strong>Exercise {ex.number} (Unit {ex.unit}) — {ex.title}:</strong> {ex.objective}
          </div>
        ))}
        <div style={{ marginTop: '8px', fontSize: '13.5px' }}>
          <strong>Capstone — {CAPSTONE_BLUEPRINT.title}:</strong>{' '}
          {CAPSTONE_BLUEPRINT.modules.map(m => `${m.unit}: ${m.items}`).join(' | ')}
        </div>
      </section>
    </div>
  );
}
