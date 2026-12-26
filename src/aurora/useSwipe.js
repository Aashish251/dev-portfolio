import { useRef } from 'react';

// Only deliberate horizontal drags change the scene or step. Browsers retain
// their normal vertical scrolling, zoom and edge navigation gestures.
export default function useSwipe(change) {
  const origin = useRef(null);
  function clear() {
    origin.current = null;
  }
  return {
    onTouchStart(event) {
      const touch = event.touches[0];
      const interactive = event.target.closest('a,button,input,summary');
      origin.current =
        event.touches.length === 1 && !interactive && touch.clientX > 18 && touch.clientX < innerWidth - 18
          ? { x: touch.clientX, y: touch.clientY }
          : null;
    },
    onTouchCancel: clear,
    onTouchEnd(event) {
      if (!origin.current) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - origin.current.x;
      const dy = touch.clientY - origin.current.y;
      clear();
      if (Math.abs(dx) > 52 && Math.abs(dy) < Math.abs(dx) * 0.55) change(dx < 0 ? 1 : -1);
    },
  };
}
