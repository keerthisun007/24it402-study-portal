import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  BookOpen,
  CalendarDays,
  CheckSquare,
  Compass,
  FileText,
  FlaskConical,
  GitCompare,
  Menu,
  X
} from 'lucide-react';
import { ROADMAP_ENTRIES } from '../data/roadmap';
import { SYLLABUS_ITEMS } from '../data/syllabus';
import { PRACTICAL_EXERCISES } from '../data/exercises';
import { useProgress } from '../context/ProgressContext';
import { StudyTimer } from './StudyTimer';

const NAV_ITEMS = [
  { to: '/', label: 'Overview & Start Here', icon: Compass, badge: 'Start' },
  { to: '/roadmap', label: 'A. Video Roadmap', icon: BookOpen, badge: String(ROADMAP_ENTRIES.length) },
  { to: '/checklist', label: 'B. Syllabus & Gaps', icon: CheckSquare, badge: String(SYLLABUS_ITEMS.length) },
  { to: '/plan', label: 'C. 6-Week Study Plan', icon: CalendarDays, badge: '6w' },
  { to: '/labs', label: 'D. Exercises & Live Labs', icon: FlaskConical, badge: `${PRACTICAL_EXERCISES.length}+1` },
  { to: '/versions', label: 'Versions & Prereqs', icon: GitCompare, badge: 'Guide' },
  { to: '/full-guide', label: 'End-to-End Print View', icon: FileText, badge: 'All' }
];

const ROUTE_CONTEXT: Record<string, string> = {
  '/': 'Section E · Course Launchpad & First Week Kickoff',
  '/roadmap': 'Section A · Verified Tamil-First YouTube Roadmap & Chapters',
  '/checklist': 'Section B · Every Syllabus Topic Mapped + Honest Gap Notes',
  '/plan': 'Section C · 1.5–2 Hours Daily 6-Week Study Plan',
  '/labs': 'Section D · Interactive Live Sandboxes, 11 Exercises & Capstone',
  '/versions': 'Tool Versions, Class Component Prereq & Separated Non-Syllabus Topics',
  '/full-guide': 'Printable Complete End-to-End Course Reference'
};

export function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const { stats, state, resetAll } = useProgress();

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '24it402-progress.json';
    a.click();
    URL.revokeObjectURL(url);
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
          <div className="brand-title">Web Development Frameworks</div>
          <div className="brand-sub">Tamil-First Theory &amp; Lab Companion</div>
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
            <span>Course Readiness</span>
            <span className="mono" style={{ color: 'var(--accent-cobalt)' }}>{stats.overallPercent}%</span>
          </div>

          <div className="progress-row">
            <div className="progress-meta">
              <span>Videos watched</span>
              <span className="mono">{stats.watchedCount}/{stats.totalVideos}</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${(stats.watchedCount / stats.totalVideos) * 100}%` }}
              />
            </div>
          </div>

          <div className="progress-row">
            <div className="progress-meta">
              <span>Theory checked</span>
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
              <span>Labs &amp; exercises</span>
              <span className="mono">
                {stats.labCount + stats.exercisesCount}/{stats.totalSyllabus + stats.totalExercises}
              </span>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill pine"
                style={{
                  width: `${((stats.labCount + stats.exercisesCount) / (stats.totalSyllabus + stats.totalExercises)) * 100}%`
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
            <button type="button" className="btn btn-sm" style={{ flex: 1 }} onClick={handleExport}>
              Export JSON
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                if (window.confirm('Clear all saved checkboxes?')) resetAll();
              }}
            >
              Reset
            </button>
          </div>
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
