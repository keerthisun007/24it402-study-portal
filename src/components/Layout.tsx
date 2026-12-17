import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  CalendarDays,
  Compass,
  FileText,
  FlaskConical,
  GitCompare,
  ListChecks,
  Menu,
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
  '/': '24IT402 · Watch by Unit',
  '/roadmap': '24IT402 · Unit Video Playlists',
  '/checklist': '24IT402 · Full Syllabus Table',
  '/plan': '24IT402 · 6-Week Daily Schedule',
  '/labs': '24IT402 · Interactive Labs & Exercises',
  '/versions': '24IT402 · Version Cheatsheet',
  '/full-guide': '24IT402 · Printable Handbook'
};

export function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const { stats, resetAll } = useProgress();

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
          <div className="brand-sub">Click a unit, watch YT, code the lab.</div>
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
          <div className="rail-progress-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Your Progress</span>
            <span className="mono" style={{ color: 'var(--accent-cobalt)' }}>{stats.overallPercent}%</span>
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
              <span>Labs &amp; plan</span>
              <span className="mono">
                {stats.exercisesCount + stats.planCount}/{stats.totalExercises + stats.totalPlan}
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

          {stats.overallPercent > 0 && (
            <button
              type="button"
              className="btn btn-sm"
              style={{ width: '100%', marginTop: '10px' }}
              onClick={() => {
                if (window.confirm('Clear all saved checkmarks?')) resetAll();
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
