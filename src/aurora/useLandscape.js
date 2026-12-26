import { useEffect, useRef, useState } from 'react';
import { landscapes } from './skyMotion';

export default function useLandscape(artwork) {
  const [media] = useState(() => matchMedia('(max-width: 920px)'));
  const [compact, setCompact] = useState(media.matches);
  useEffect(() => {
    const onWidthChange = () => setCompact(media.matches);
    media.addEventListener('change', onWidthChange);
    return () => media.removeEventListener('change', onWidthChange);
  }, [media]);
  const [layers, setLayers] = useState([0]);
  const scene = layers.at(-1);
  const pending = useRef(null);
  useEffect(
    () => () => {
      pending.current = null;
    },
    [artwork, compact],
  );

  function source(index) {
    return artwork + (compact ? 'mobile/' : '') + landscapes[index].id + '.webp';
  }

  async function cycle(direction) {
    const start = pending.current?.index ?? scene;
    const index = (start + direction + landscapes.length) % landscapes.length;
    pending.current = null;
    if (index === scene) return;

    // Commit the meter, accent colors and sky together. A later swipe wins
    // even if an earlier image finishes decoding out of order.
    const image = new Image();
    const request = { index, image };
    pending.current = request;
    image.src = source(index);
    try {
      await image.decode();
      if (pending.current === request) setLayers([scene, index]);
    } catch {
      // Leave the current landscape intact. The next gesture will retry.
    } finally {
      if (pending.current === request) pending.current = null;
    }
  }

  // Release the outgoing panorama once the new one fully covers it.
  function finishFade() {
    setLayers((current) => (current.length > 1 && current.at(-1) === scene ? [scene] : current));
  }
  return { layers, scene, source, cycle, finishFade, compact };
}
