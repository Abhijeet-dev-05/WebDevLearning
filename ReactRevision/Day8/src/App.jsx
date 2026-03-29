import { useRef, useState } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(0);
  const intrervalIdRef = useRef(null);

  const playSound = (type) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      if (type === 'start') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime); // High pitched beep
        gain.gain.setValueAtTime(0.5, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'stop') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, ctx.currentTime); // Medium pitched beep
        gain.gain.setValueAtTime(0.5, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
      } else if (type === 'reset') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(330, ctx.currentTime); // Lower descending beep
        osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.5, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start();
        osc.stop(ctx.currentTime + 0.2);
      } else if (type === 'tick') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(150, ctx.currentTime); // Low sharp tick
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
        osc.start();
        osc.stop(ctx.currentTime + 0.05);
      }
    } catch (e) {
      console.warn('Audio not supported or failed', e);
    }
  };

  function handleStart() {
    if (intrervalIdRef.current != null) {
      return;
    }
    playSound('start');

    intrervalIdRef.current = setInterval(() => {
      setTime(time => time + 1);
      playSound('tick');
    }, 1000);
  }

  function handleStop() {
    if (intrervalIdRef.current != null) {
      playSound('stop');
      clearInterval(intrervalIdRef.current);
      intrervalIdRef.current = null;
    }
  }

  function handleReset() {
    playSound('reset');
    clearInterval(intrervalIdRef.current);
    intrervalIdRef.current = null;
    setTime(0);
  }

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="watch-wrapper">
      <div className="watch-band top-band"></div>
      <div className="watch-body">
        <div className="watch-crown"></div>
        <div className="watch-screen">
          <div className="watch-header">STOPWATCH</div>
          <div className="time-display">{formatTime(time)}</div>
          <div className="controls">
            <button className="btn btn-start" onClick={handleStart} title="Start">▶</button>
            <button className="btn btn-stop" onClick={handleStop} title="Stop">⏸</button>
            <button className="btn btn-reset" onClick={handleReset} title="Reset">↺</button>
          </div>
        </div>
      </div>
      <div className="watch-band bottom-band"></div>
    </div>
  )
}

export default App