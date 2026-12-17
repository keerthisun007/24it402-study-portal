import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

type TimerMode = 'watch' | 'code';

const MODE_SECONDS: Record<TimerMode, number> = {
  watch: 45 * 60,
  code: 45 * 60
};

export function StudyTimer() {
  const [mode, setMode] = useState<TimerMode>('watch');
  const [secondsLeft, setSecondsLeft] = useState(MODE_SECONDS.watch);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const switchMode = (nextMode: TimerMode) => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(MODE_SECONDS[nextMode]);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 8px',
        background: 'var(--surface-paper)',
        border: '1px solid var(--border-standard)',
        borderRadius: 'var(--radius-sm)'
      }}
      aria-label="Daily 45+45 study timer"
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
      <span className="mono" style={{ fontSize: '13px', fontWeight: 600, padding: '0 4px' }}>
        {mins}:{secs}
      </span>
      <button
        type="button"
        className="btn btn-sm"
        style={{ width: 28, height: 28, padding: 0 }}
        onClick={() => setRunning(r => !r)}
        aria-label={running ? 'Pause timer' : 'Start timer'}
        title={running ? 'Pause timer' : 'Start timer'}
      >
        {running ? <Pause size={13} /> : <Play size={13} />}
      </button>
      <button
        type="button"
        className="btn btn-sm"
        style={{ width: 28, height: 28, padding: 0 }}
        onClick={() => {
          setRunning(false);
          setSecondsLeft(MODE_SECONDS[mode]);
        }}
        aria-label="Reset timer"
        title="Reset timer"
      >
        <RotateCcw size={13} />
      </button>
    </div>
  );
}
