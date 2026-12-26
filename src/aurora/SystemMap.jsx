import { useEffect, useState } from 'react';
import { Activity, Database, HeartPulse, Network, Pause, Play, Server } from 'lucide-react';
import useSwipe from './useSwipe';
import { systems } from './architecture';

const systemIcons = {
  activity: Activity,
  data: Database,
  heart: HeartPulse,
  events: Network,
  api: Server,
};

export default function SystemMap({ initialView = 0 }) {
  const [view, setView] = useState(initialView);
  const [trace, setTrace] = useState({ index: 0, playing: false });
  const system = systems[view];
  const step = system.steps[trace.index];
  const swipe = useSwipe((direction) => {
    setTrace(({ index }) => ({
      index: Math.max(0, Math.min(system.steps.length - 1, index + direction)),
      playing: false,
    }));
  });
  const atEnd = trace.index === system.steps.length - 1;
  const PlaybackIcon = trace.playing ? Pause : Play;
  useEffect(() => {
    if (!trace.playing) return;
    const timer = setTimeout(() => {
      const index = trace.index + 1;
      setTrace({ index, playing: index < system.steps.length - 1 });
    }, 3200);
    return () => clearTimeout(timer);
  }, [trace, system.steps.length]);

  function selectSystem(index) {
    setView(index);
    setTrace({ index: 0, playing: false });
  }

  return (
    <div className={'system-walkthrough ' + system.icon} {...swipe}>
      <header className="flow-head">
        <h3>How each system works</h3>
        <div className="system-switch" role="group" aria-label="Select a system">
          {systems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={view === index}
              onClick={() => selectSystem(index)}
            >
              {index === 0 ? 'Order matching' : 'Medical platform'}
            </button>
          ))}
        </div>
      </header>
      <div
        className="system-flow"
        data-playing={trace.playing}
        role="group"
        aria-label={system.name + ' flow'}
      >
        {system.steps.map((item, index) => {
          const Icon = systemIcons[item.icon];
          return (
            <button
              className={index < trace.index ? 'system-node complete' : 'system-node'}
              type="button"
              key={item.name}
              aria-pressed={trace.index === index}
              onClick={() => setTrace({ index, playing: false })}
            >
              <span className="system-node-icon">
                <Icon size={24} aria-hidden="true" />
              </span>
              <strong>
                <span className="visually-hidden">{'Step ' + (index + 1) + ': '}</span>
                {item.name}
              </strong>
            </button>
          );
        })}
      </div>
      <div className="step-detail">
        <div className="step-progress" aria-hidden="true">
          <i style={{ transform: 'scaleX(' + (trace.index + 1) / system.steps.length + ')' }} />
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div key={step.name} className="step-info">
            <p className="step-technology">
              0{trace.index + 1} / 04 · {step.tech}
            </p>
            <h3>{step.name}</h3>
            <p>{step.detail}</p>
          </div>
        </div>
        <button
          className="trace-button"
          type="button"
          onClick={() => setTrace({ index: atEnd ? 0 : trace.index, playing: !trace.playing })}
        >
          <PlaybackIcon size={15} aria-hidden="true" />{' '}
          {trace.playing ? 'Pause walkthrough' : atEnd ? 'Replay walkthrough' : 'Play walkthrough'}
        </button>
      </div>
    </div>
  );
}
