import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

type TimerMode = 'watch' | 'code';

const MODE_SECONDS: Record<TimerMode, number> = {
  watch: 45 * 60,
  code: 45 * 60
};

export function StudyTimer() {
  const [mode, setMode] = useState<TimerMode>('watch');
  const [secondsLeft, setSecondsLeft] = useState(MODE_SECONDS.watch);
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

  const switchMode = (nextMode: TimerMode) => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(MODE_SECONDS[nextMode]);
  };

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
        border: '2px solid #111111',
        borderRadius: 'var(--radius-sm)',
        boxShadow: 'var(--shadow-sm)'
      }}
      aria-label="Daily 45+45 study timer and logger"
    >
      <button
        type="button"
        className={`pill-btn ${mode === 'watch' ? 'active' : ''}`}
        onClick={() => switchMode('watch')}
        style={{ padding: '3px 7px', fontSize: '12px' }}
      >
        Watch
      </button>
      <button
        type="button"
        className={`pill-btn ${mode === 'code' ? 'active' : ''}`}
        onClick={() => switchMode('code')}
        style={{ padding: '3px 7px', fontSize: '12px' }}
      >
        Code
      </button>
      <span className="mono" style={{ fontSize: '13px', fontWeight: 700, padding: '0 4px' }}>
        {mins}:{secs}
      </span>
      <button
        type="button"
        className="btn btn-sm"
        style={{ width: 28, minHeight: 28, padding: 0 }}
        onClick={() => setRunning(r => !r)}
        aria-label={running ? 'Pause timer' : 'Start timer'}
        title={running ? 'Pause timer' : 'Start timer'}
      >
        {running ? <Pause size={13} /> : <Play size={13} />}
      </button>
      <button
        type="button"
        className="btn btn-sm"
        style={{ width: 28, minHeight: 28, padding: 0 }}
        onClick={() => {
          setRunning(false);
          setSecondsLeft(MODE_SECONDS[mode]);
        }}
        aria-label="Reset timer"
        title="Reset timer"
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
          background: goalMet ? 'var(--nb-mint)' : 'var(--surface-recessed)'
        }}
        onClick={() => logStudyMinutes(15)}
        title="Log 15 minutes studied toward today's streak & goal"
      >
        <Plus size={11} />
        <span className="mono">15m ({stats.todayMinutes}/{state.dailyGoalMinutes}m)</span>
      </button>
    </div>
  );
}
