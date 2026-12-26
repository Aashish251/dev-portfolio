import { useEffect, useRef } from 'react';
import { startSky } from './skyMotion';

export default function Sky({ sky, settings }) {
  const canvas = useRef(null);
  const { scene, layers, source, finishFade, compact } = sky;
  const { perf, speed, motion, rm, light: daylight } = settings;
  const still = rm || !speed;
  const controls = useRef({ speed, motion, daylight });
  useEffect(() => {
    controls.current = { speed, motion, daylight };
  }, [speed, motion, daylight]);
  useEffect(() => {
    if (still) return;
    return startSky(canvas.current, scene, perf, controls, compact);
  }, [scene, perf, still, compact]);

  return (
    <div className={'sky' + (still ? ' still' : '')} aria-hidden="true">
      <div className="horizon">
        {(still ? [scene] : layers).map((index) => (
          <img
            key={index}
            className={index === scene ? 'visible' : ''}
            alt=""
            draggable="false"
            onAnimationEnd={index === scene ? finishFade : undefined}
            width="1672"
            height="941"
            src={source(index)}
            fetchPriority={index === scene ? 'high' : 'low'}
          />
        ))}
        <canvas ref={canvas} hidden={still} />
      </div>
    </div>
  );
}
