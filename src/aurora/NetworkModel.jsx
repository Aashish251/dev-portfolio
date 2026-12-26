import { useEffect, useId, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

const layers = [
  { name: 'API', color: '#087d79', description: 'Services receive and validate requests.' },
  { name: 'Events', color: '#7545cb', description: 'Event streams carry work between services.' },
  { name: 'Data', color: '#a94a80', description: 'Storage keeps application state available.' },
];

export default function NetworkModel() {
  const frame = useRef(null);
  const canvas = useRef(null);
  const controller = useRef(null);
  const preference = useRef(null);
  const drag = useRef(null);
  const titleId = useId();
  const hintId = useId();
  const [layer, setLayer] = useState(0);
  const [status, setStatus] = useState('loading');
  const [overrideMotion, setOverrideMotion] = useState(null);
  const [reduceMotion, setReduceMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const rotating = overrideMotion ?? !reduceMotion;

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const change = event => setReduceMotion(event.matches);
    media.addEventListener('change', change);
    return () => media.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    preference.current = { layer, rotating };
    controller.current?.update(preference.current);
  }, [layer, rotating]);

  useEffect(() => {
    let active = true;
    import('../scenes/networkModelScene').then(({ mountNetworkModel }) => {
      if (!active) return;
      controller.current = mountNetworkModel(canvas.current, frame.current, layers, setStatus);
      controller.current.update(preference.current);
    }).catch(() => {
      if (active) setStatus('static');
    });
    return () => {
      active = false;
      controller.current?.dispose();
      controller.current = null;
    };
  }, []);

  function orbitKey(event) {
    const directions = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] };
    if (!directions[event.key]) return;
    event.preventDefault();
    setOverrideMotion(false);
    controller.current.orbit(...directions[event.key]);
  }

  return <figure className="network-model" aria-labelledby={titleId} style={{ '--layer-color': layers[layer].color }}>
    <span className="visually-hidden" id={titleId}>Distributed systems in 3D</span>
    <div className="model-stage" ref={frame}>
      <div className="model-fallback" aria-hidden="true" hidden={status === 'ready'}>
        <span /><span /><span /><i />
      </div>
      <canvas ref={canvas} className="model-canvas" aria-hidden={status !== 'ready'}
        aria-label="Interactive 3D distributed systems model" aria-describedby={hintId} tabIndex={status === 'ready' ? 0 : -1}
        onKeyDown={orbitKey}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerMove={event => {
          if (!drag.current || !event.isPrimary) return;
          const dx = event.clientX - drag.current.x;
          const dy = event.clientY - drag.current.y;
          if (!dx && !dy) return;
          setOverrideMotion(false);
          controller.current.orbit(dx, dy);
          drag.current = { x: event.clientX, y: event.clientY };
        }}
        onLostPointerCapture={() => { drag.current = null; }} />
    </div>
    <figcaption className="model-caption">
      <div className="model-options">
        <div className="model-layers" role="group" aria-label="Explore model layers">
          {layers.map((item, index) => <button key={item.name} type="button" aria-pressed={index === layer}
            style={{ '--chip-color': item.color }} onClick={() => setLayer(index)}>
            <span aria-hidden="true" />{item.name}
          </button>)}
        </div>
        <div className="model-actions" hidden={status !== 'ready'}>
          <button type="button" aria-label={rotating ? 'Pause 3D rotation' : 'Play 3D rotation'}
            onClick={() => setOverrideMotion(!rotating)}>
            {rotating ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Reset 3D view" onClick={() => controller.current.reset()}>
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      <p className="model-description" aria-live="polite">{layers[layer].description}</p>
      <p className="model-hint" id={hintId}>
        {status === 'ready' ? 'Drag or use arrow keys to rotate' : status === 'loading' ? 'Loading 3D model' : 'Static preview'}
      </p>
    </figcaption>
  </figure>;
}
