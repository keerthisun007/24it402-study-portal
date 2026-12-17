import { useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  Download,
  FileText,
  Flame,
  FlaskConical,
  ListChecks,
  Menu,
  Upload,
  X
} from 'lucide-react';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { PRACTICAL_EXERCISES } from '../data/exercises';
import { useProgress } from '../context/ProgressContext';
import { StudyTimer } from './StudyTimer';

const NAV_ITEMS = [
  { to: '/', label: 'Daily Study Tracker', icon: Compass, badge: 'Start' },
  { to: '/labs', label: 'Practice Labs & Code', icon: FlaskConical, badge: `${PRACTICAL_EXERCISES.length}` },
  { to: '/checklist', label: 'Full Syllabus (All 61)', icon: ListChecks, badge: String(SYLLABUS_ITEMS.length) },
  { to: '/versions', label: 'Exam & Version Guide', icon: BookOpen, badge: 'Guide' }
];

const ROUTE_CONTEXT: Record<string, string> = {
  '/': 'Step 1: Watch → Step 2: Code → Step 3: Mark Done',
  '/plan': '6-Week Study Plan (All 23 Lessons)',
  '/roadmap': 'Full YouTube Playlists by Unit',
  '/labs': 'Live Sandboxes & 11 Lab Starter Codes',
  '/checklist': 'Complete 61-Topic Syllabus Matrix',
  '/versions': 'Old Video vs. Modern Lab Syntax',
  '/full-guide': 'Printable Study Handbook (Save as PDF)'
};

export function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [backupMsg, setBackupMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { pathname } = useLocation();
  const { state, stats, exportProgressJson, importProgressJson, resetAll } = useProgress();

  const handleExport = () => {
    const json = exportProgressJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `24it402-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg('Backup saved');
    window.setTimeout(() => setBackupMsg(null), 2500);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = importProgressJson(text);
    setBackupMsg(ok ? 'Progress restored!' : 'Invalid JSON file');
    e.target.value = '';
    window.setTimeout(() => setBackupMsg(null), 2500);
  };

  return (
    <div className="app-shell">
      <div
        className={`drawer-backdrop ${drawerOpen ? 'open' : ''}`}
        onClick={() => setDrawerOpen(false)}
      />

      <aside className={`sidebar-rail ${drawerOpen ? 'open' : ''}`} aria-label="Course navigation">
        <div className="brand-block">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="brand-code">24IT402</span>
            {drawerOpen && (
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="brand-title">Web Dev Frameworks</div>
          <div className="brand-sub">Simple daily YT + lab mastery tracker</div>
        </div>

        <nav className="nav-list">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setDrawerOpen(false)}
              >
                <Icon size={16} />
                <span>{item.label}</span>
                <span className="nav-badge">{item.badge}</span>
              </NavLink>
            );
          })}
          <NavLink
            to="/full-guide"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setDrawerOpen(false)}
          >
            <FileText size={16} />
            <span>Print / Save PDF</span>
            <span className="nav-badge">PDF</span>
          </NavLink>
        </nav>

        <div className="rail-progress">
          <div className="rail-progress-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>My Progress</span>
            <span className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--accent-cobalt)' }}>
              <Flame size={13} /> {stats.currentStreak}d streak
            </span>
          </div>

          <div className="progress-row">
            <div className="progress-meta">
              <span>Today&apos;s goal</span>
              <span className="mono">{stats.todayMinutes}/{state.dailyGoalMinutes}m</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill pine"
                style={{ width: `${Math.min(100, (stats.todayMinutes / state.dailyGoalMinutes) * 100)}%` }}
              />
            </div>
          </div>

          <div className="progress-row">
            <div className="progress-meta">
              <span>Lessons &amp; topics</span>
              <span className="mono">{stats.planCount}/{stats.totalPlan} days · {stats.theoryCount}/{stats.totalSyllabus}</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${(stats.theoryCount / stats.totalSyllabus) * 100}%` }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
            <button
              type="button"
              className="btn btn-sm"
              style={{ flex: 1, fontSize: '11.5px', padding: '4px 6px' }}
              onClick={handleExport}
              title="Download progress backup file"
            >
              <Download size={12} />
              <span>Save</span>
            </button>
            <button
              type="button"
              className="btn btn-sm"
              style={{ flex: 1, fontSize: '11.5px', padding: '4px 6px' }}
              onClick={() => fileInputRef.current?.click()}
              title="Load saved backup file"
            >
              <Upload size={12} />
              <span>Load</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              style={{ display: 'none' }}
              aria-label="Load saved progress backup"
            />
          </div>

          {backupMsg && (
            <div className="mono" style={{ fontSize: '11px', marginTop: '6px', fontWeight: 700, textAlign: 'center' }}>
              {backupMsg}
            </div>
          )}

          {(stats.overallPercent > 0 || stats.totalMinutes > 0 || stats.masteredCount > 0 || stats.reviewCount > 0) && (
            <button
              type="button"
              className="btn btn-sm"
              style={{ width: '100%', marginTop: '8px' }}
              onClick={() => {
                if (window.confirm('Clear all saved progress and start fresh?')) resetAll();
              }}
            >
              Reset All
            </button>
          )}
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={18} />
            </button>
            <span className="topbar-context">{ROUTE_CONTEXT[pathname] ?? '24IT402 Study Portal'}</span>
          </div>
          <div className="topbar-actions">
            <StudyTimer />
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
