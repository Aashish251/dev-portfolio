import { useEffect, useRef, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';

export default function Settings({ values, change }) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef(null);
  const button = useRef(null);
  useEffect(() => {
    if (!open) return;
    const dismiss = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current.focus();
      }
      if (event.type === 'pointerdown' && !wrapper.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', dismiss);
    };
  }, [open]);
  return (
    <div
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      id="settings"
      ref={wrapper}
      className={open ? 'open' : ''}
    >
      <button
        ref={button}
        id="set-btn"
        aria-label="Display settings"
        aria-expanded={open}
        aria-controls="set-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <SlidersHorizontal />
      </button>
      <div id="set-panel" hidden={!open} aria-label="Display settings" role="group">
        {[
          ['rm', 'Reduced motion'],
          ['perf', 'Low power'],
          ['light', 'Light mode'],
        ].map(([key, label]) => (
          <div className="set-row" key={key}>
            <span className="lbl">{label}</span>
            <button
              className={'switch ' + (values[key] ? 'on' : '')}
              role="switch"
              aria-label={label}
              aria-checked={values[key]}
              onClick={() => change(key, !values[key])}
            >
              <i />
            </button>
          </div>
        ))}
        {[
          ['speed', 'Animation speed', 2.5],
          ['motion', 'Parallax intensity', 1.5],
        ].map(([key, label, max]) => (
          <label className="set-row slider" key={key}>
            <span className="lbl">
              {label}
              <output>
                {key === 'speed' ? values.speed.toFixed(1) + '×' : Math.round(values.motion * 100) + '%'}
              </output>
            </span>
            <input
              type="range"
              aria-label={label}
              min="0"
              max={max}
              step="0.1"
              value={values[key]}
              onChange={(event) => change(key, +event.target.value)}
            />
          </label>
        ))}
      </div>
    </div>
  );
}
