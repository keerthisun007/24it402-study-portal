import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

const SESSION_SECONDS = 45 * 60;

export function StudyTimer() {
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS);
  const [running, setRunning] = useState(false);
  const activeSecondsRef = useRef(0);
  const { state, stats, logStudyMinutes } = useProgress();

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      activeSecondsRef.current += 1;
      if (activeSecondsRef.current >= 60) {
        activeSecondsRef.current -= 60;
        logStudyMinutes(1);
      }
      setSecondsLeft(prev => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, logStudyMinutes]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const goalMet = stats.todayMinutes >= state.dailyGoalMinutes;

  return (
    <div
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 8px',
        background: 'var(--surface-paper)',
        border: '1px solid var(--border-standard)',
        borderRadius: 'var(--radius-sm)',
        boxShadow: 'var(--shadow-sm)'
      }}
      aria-label="Study timer"
    >
      <span style={{ fontSize: '12px', fontWeight: 700, padding: '0 4px' }}>Timer</span>
      <span className="mono" style={{ fontSize: '13px', fontWeight: 700, padding: '0 2px' }}>
        {mins}:{secs}
      </span>
      <button
        type="button"
        className="btn btn-sm btn-primary"
        style={{ width: 28, minHeight: 28, padding: 0 }}
        onClick={() => setRunning(r => !r)}
        aria-label={running ? 'Pause timer' : 'Start 45m timer'}
        title={running ? 'Pause timer' : 'Start 45m timer'}
      >
        {running ? <Pause size={13} /> : <Play size={13} />}
      </button>
      <button
        type="button"
        className="btn btn-sm"
        style={{ width: 28, minHeight: 28, padding: 0 }}
        onClick={() => {
          setRunning(false);
          setSecondsLeft(SESSION_SECONDS);
        }}
        aria-label="Reset timer"
        title="Reset timer to 45:00"
      >
        <RotateCcw size={13} />
      </button>
      <button
        type="button"
        className="btn btn-sm"
        style={{
          minHeight: 28,
          padding: '2px 8px',
          fontSize: '11.5px',
          ...(goalMet
            ? {
                background: 'var(--status-pine-soft)',
                borderColor: 'var(--status-pine-border)',
                color: 'var(--status-pine)'
              }
            : { background: 'var(--surface-recessed)' })
        }}
        onClick={() => logStudyMinutes(15)}
        title="Add 15 minutes to today's study time"
      >
        <Plus size={11} />
        <span className="mono">15m ({stats.todayMinutes}/{state.dailyGoalMinutes}m)</span>
      </button>
    </div>
  );
}
