import { useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  CalendarDays,
  Compass,
  Download,
  FileText,
  Flame,
  FlaskConical,
  GitCompare,
  ListChecks,
  Menu,
  Upload,
  X
} from 'lucide-react';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { PRACTICAL_EXERCISES } from '../data/exercises';
import { STUDY_PLAN } from '../data/studyPlan';
import { useProgress } from '../context/ProgressContext';
import { StudyTimer } from './StudyTimer';

const NAV_ITEMS = [
  { to: '/', label: 'Start & Unit Videos', icon: Compass, badge: 'U1–5' },
  { to: '/plan', label: '6-Week Study Plan', icon: CalendarDays, badge: `${STUDY_PLAN.length}` },
  { to: '/labs', label: 'Labs & Exercises', icon: FlaskConical, badge: `${PRACTICAL_EXERCISES.length}+1` },
  { to: '/versions', label: 'Version Cheatsheet', icon: GitCompare, badge: 'Guide' },
  { to: '/checklist', label: 'Full Syllabus Table', icon: ListChecks, badge: String(SYLLABUS_ITEMS.length) },
  { to: '/full-guide', label: 'Print / PDF View', icon: FileText, badge: 'PDF' }
];

const ROUTE_CONTEXT: Record<string, string> = {
  '/': '24IT402 · Regular Study Tracker & Videos',
  '/roadmap': '24IT402 · Unit Video Playlists',
  '/checklist': '24IT402 · Full Syllabus Table',
  '/plan': '24IT402 · 6-Week Daily Schedule',
  '/labs': '24IT402 · Interactive Labs & Exercises',
  '/versions': '24IT402 · Version Cheatsheet',
  '/full-guide': '24IT402 · Printable Handbook'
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
    setBackupMsg('Saved backup JSON');
    window.setTimeout(() => setBackupMsg(null), 2500);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = importProgressJson(text);
    setBackupMsg(ok ? 'Progress restored!' : 'Invalid backup file');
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
          <div className="brand-sub">Watch YT, track daily, master labs.</div>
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
        </nav>

        <div className="rail-progress">
          <div className="rail-progress-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Regular Process</span>
            <span className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--accent-cobalt)' }}>
              <Flame size={13} /> {stats.currentStreak}d streak · {stats.overallPercent}%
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
              <span>Topics checked</span>
              <span className="mono">{stats.theoryCount}/{stats.totalSyllabus}</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill pine"
                style={{ width: `${(stats.theoryCount / stats.totalSyllabus) * 100}%` }}
              />
            </div>
          </div>

          <div className="progress-row">
            <div className="progress-meta">
              <span>Mastered · Labs/Plan</span>
              <span className="mono">
                {stats.masteredCount}/{stats.totalSyllabus} · {stats.exercisesCount + stats.planCount}/{stats.totalExercises + stats.totalPlan}
              </span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${((stats.exercisesCount + stats.planCount) / (stats.totalExercises + stats.totalPlan)) * 100}%`
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
            <button
              type="button"
              className="btn btn-sm"
              style={{ flex: 1, fontSize: '11.5px', padding: '4px 6px' }}
              onClick={handleExport}
              title="Download progress JSON backup"
            >
              <Download size={12} />
              <span>Export</span>
            </button>
            <button
              type="button"
              className="btn btn-sm"
              style={{ flex: 1, fontSize: '11.5px', padding: '4px 6px' }}
              onClick={() => fileInputRef.current?.click()}
              title="Restore progress from JSON backup"
            >
              <Upload size={12} />
              <span>Import</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              style={{ display: 'none' }}
              aria-label="Import progress JSON"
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
                if (window.confirm('Clear all saved checkmarks, streaks, and study logs?')) resetAll();
              }}
            >
              Reset Progress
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
