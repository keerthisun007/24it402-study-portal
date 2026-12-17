import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check, ExternalLink, FolderGit2 } from 'lucide-react';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { ResourceLanguage, UnitNumber } from '../types/course';
import { useProgress } from '../context/ProgressContext';

function buildTimestampUrl(baseUrl: string, seconds?: number, videoIdOverride?: string) {
  if (videoIdOverride) {
    return seconds != null
      ? `https://www.youtube.com/watch?v=${videoIdOverride}&t=${seconds}s`
      : `https://www.youtube.com/watch?v=${videoIdOverride}`;
  }
  if (seconds == null || !baseUrl.includes('watch?v=')) return baseUrl;
  return `${baseUrl}&t=${seconds}s`;
}

export function RoadmapPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const unitParam = Number(searchParams.get('unit'));
  const selectedUnit: 'all' | UnitNumber =
    unitParam >= 1 && unitParam <= 5 ? (unitParam as UnitNumber) : 'all';
  const [languageFilter, setLanguageFilter] = useState<'all' | ResourceLanguage>('all');
  const [search, setSearch] = useState('');
  const { state, toggleItem } = useProgress();

  const handleUnitChange = (u: 'all' | UnitNumber) => {
    if (u === 'all') setSearchParams({});
    else setSearchParams({ unit: String(u) });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ROADMAP_ENTRIES.filter(entry => {
      if (selectedUnit !== 'all' && entry.unit !== selectedUnit) return false;
      if (languageFilter !== 'all' && entry.language !== languageFilter) return false;
      if (!q) return true;
      return (
        entry.topic.toLowerCase().includes(q) ||
        entry.title.toLowerCase().includes(q) ||
        entry.channel.toLowerCase().includes(q) ||
        entry.whySelected.toLowerCase().includes(q)
      );
    });
  }, [selectedUnit, languageFilter, search]);

  return (
    <div className="stack-md">
      <header className="view-header">
        <div>
          <h1 className="view-title">A. Unit-Wise Resource Roadmap</h1>
          <p className="view-lead">
            Minimal, non-overlapping Tamil-first playlists with verified English supplements only where topics or versions require extra depth. Click any timestamp chip to open that exact YouTube chapter.
          </p>
        </div>
      </header>

      <div className="filter-bar">
        <div className="pill-group" role="tablist" aria-label="Filter by Unit">
          <button
            type="button"
            className={`pill-btn ${selectedUnit === 'all' ? 'active' : ''}`}
            onClick={() => handleUnitChange('all')}
          >
            All Units ({ROADMAP_ENTRIES.length})
          </button>
          {([1, 2, 3, 4, 5] as UnitNumber[]).map(u => (
            <button
              key={u}
              type="button"
              className={`pill-btn ${selectedUnit === u ? 'active' : ''}`}
              onClick={() => handleUnitChange(u)}
            >
              Unit {u}
            </button>
          ))}
        </div>

        <div className="pill-group" aria-label="Filter by Language">
          {(['all', 'Tamil', 'English', 'Tamil + English'] as const).map(lang => (
            <button
              key={lang}
              type="button"
              className={`pill-btn ${languageFilter === lang ? 'active' : ''}`}
              onClick={() => setLanguageFilter(lang)}
            >
              {lang === 'all' ? 'All Languages' : lang}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="input-control"
          placeholder="Search topic, channel, or keyword..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex: '1 1 220px', minWidth: '200px' }}
          aria-label="Search resources"
        />
      </div>

      <div className="table-wrap desktop-table-only">
        <table className="data-table" style={{ tableLayout: 'fixed' }}>
          <thead>
            <tr>
              <th style={{ width: '5%' }}>Done</th>
              <th style={{ width: '15%' }}>Topic</th>
              <th style={{ width: '19%' }}>Recommended Video / Playlist</th>
              <th style={{ width: '12%' }}>Channel &amp; Lang</th>
              <th style={{ width: '16%' }}>Direct URL</th>
              <th style={{ width: '19%' }}>Relevant Chapters</th>
              <th style={{ width: '14%' }}>Why Selected</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(entry => {
              const watched = state.watchedVideos.includes(entry.id);
              const badgeCls =
                entry.language === 'Tamil'
                  ? 'badge-tamil'
                  : entry.language === 'English'
                    ? 'badge-english'
                    : 'badge-mixed';
              return (
                <tr key={entry.id} className={watched ? 'is-done' : ''}>
                  <td>
                    <button
                      type="button"
                      className={`btn btn-sm ${watched ? 'btn-primary' : ''}`}
                      onClick={() => toggleItem('watchedVideos', entry.id)}
                      aria-pressed={watched}
                      title={watched ? 'Mark unwatched' : 'Mark watched'}
                      style={{ width: 32, padding: 0 }}
                    >
                      {watched ? <Check size={14} /> : ''}
                    </button>
                  </td>
                  <td>
                    <span className="mono" style={{ fontSize: '11px', color: 'var(--accent-cobalt)', fontWeight: 600 }}>
                      UNIT {entry.unit}
                    </span>
                    <div style={{ fontWeight: 600, marginTop: '2px', fontSize: '13px' }}>{entry.topic}</div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 500, fontSize: '13px' }}>{entry.title}</div>
                    <div className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-tertiary)', marginTop: '4px' }}>
                      {entry.duration}
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: '12.5px', fontWeight: 500, marginBottom: '5px' }}>{entry.channel}</div>
                    <span className={`badge ${badgeCls}`}>{entry.language}</span>
                  </td>
                  <td>
                    <div className="stack-sm">
                      <a href={entry.directUrl} target="_blank" rel="noreferrer" className="btn btn-sm">
                        <span>Primary Video</span>
                        <ArrowUpRight size={13} />
                      </a>
                      {entry.additionalLinks?.map(link => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          style={{ fontSize: '11.5px', display: 'inline-flex', alignItems: 'flex-start', gap: '4px' }}
                        >
                          <ExternalLink size={11} style={{ flexShrink: 0, marginTop: '3px' }} />
                          <span>
                            {link.label} ({link.duration}, {link.language})
                          </span>
                        </a>
                      ))}
                      {entry.repoUrl && (
                        <a
                          href={entry.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{ fontSize: '11.5px', color: 'var(--status-pine)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                        >
                          <FolderGit2 size={12} style={{ flexShrink: 0 }} />
                          <span>GitHub Repo</span>
                        </a>
                      )}
                    </div>
                  </td>
                  <td>
                    {entry.verifiedVersion && (
                      <div className="mono" style={{ fontSize: '11px', color: 'var(--ink-secondary)', marginBottom: '6px' }}>
                        <strong>Ver:</strong> {entry.verifiedVersion}
                      </div>
                    )}
                    {entry.chaptersNote && (
                      <div style={{ fontSize: '12px', color: 'var(--ink-tertiary)', marginBottom: '4px' }}>
                        {entry.chaptersNote}
                      </div>
                    )}
                    {entry.chapters.length > 0 && (
                      <div className="chapter-list">
                        {entry.chapters.map((ch, idx) => (
                          <a
                            key={`${ch.time}-${idx}`}
                            href={buildTimestampUrl(entry.directUrl, ch.seconds, ch.videoId)}
                            target="_blank"
                            rel="noreferrer"
                            className="chapter-chip"
                            title={`Jump to ${ch.time}: ${ch.label}`}
                          >
                            <span className="chapter-time">{ch.time}</span>
                            <span>{ch.label}</span>
                          </a>
                        ))}
                      </div>
                    )}
                  </td>
                  <td style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>{entry.whySelected}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '28px', color: 'var(--ink-tertiary)' }}>
                  No tutorials match your current filter. Clear search or switch unit tabs.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Responsive Card View on Mobile (<960px) */}
      <div className="mobile-cards-only" aria-label="Mobile roadmap list">
        {filtered.map(entry => {
          const watched = state.watchedVideos.includes(entry.id);
          const badgeCls =
            entry.language === 'Tamil'
              ? 'badge-tamil'
              : entry.language === 'English'
                ? 'badge-english'
                : 'badge-mixed';
          return (
            <article key={entry.id} className="panel stack-sm">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                <span className="mono" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent-cobalt)' }}>
                  UNIT {entry.unit} · {entry.duration}
                </span>
                <button
                  type="button"
                  className={`btn btn-sm ${watched ? 'btn-primary' : ''}`}
                  onClick={() => toggleItem('watchedVideos', entry.id)}
                  aria-pressed={watched}
                >
                  {watched ? <Check size={14} /> : null}
                  <span>{watched ? 'Watched' : 'Mark Watched'}</span>
                </button>
              </div>
              <div style={{ fontWeight: 600, fontSize: '14.5px' }}>{entry.topic}</div>
              <div style={{ fontSize: '13.5px', color: 'var(--ink-secondary)' }}>{entry.title}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                <span style={{ fontSize: '12.5px', fontWeight: 500 }}>{entry.channel}</span>
                <span className={`badge ${badgeCls}`}>{entry.language}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                <a href={entry.directUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">
                  <span>Open Video</span>
                  <ArrowUpRight size={13} />
                </a>
                {entry.repoUrl && (
                  <a href={entry.repoUrl} target="_blank" rel="noreferrer" className="btn btn-sm">
                    <FolderGit2 size={13} />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
              {entry.chapters.length > 0 && (
                <div className="chapter-list">
                  {entry.chapters.map((ch, idx) => (
                    <a
                      key={`${ch.time}-${idx}`}
                      href={buildTimestampUrl(entry.directUrl, ch.seconds, ch.videoId)}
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
              <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>{entry.whySelected}</div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
