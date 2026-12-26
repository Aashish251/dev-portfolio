import { useEffect, useRef, useState } from 'react';
import { buildCodeDeck } from './codeDeck';
import { paintSpace } from './space';

export function Backdrop({ settings }) {
  const canvas = useRef(null);
  useEffect(() => paintSpace(canvas.current, settings), [settings]);
  return <canvas id="bg-space" ref={canvas} aria-hidden="true" />;
}

export function CodeDeck({ settings }) {
  const deck = useRef(null);
  useEffect(() => { buildCodeDeck(deck.current); }, []);
  useEffect(() => {
    const node = deck.current;
    if (settings.rm || settings.perf || !settings.motion) return;
    const hero = node.parentElement;
    function tilt(event) {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.transform = `rotateX(${-7*y*settings.motion}deg) rotateY(${7*x*settings.motion}deg)`;
    }
    function reset() { node.style.transform = ''; }
    hero.addEventListener('pointermove', tilt);
    hero.addEventListener('pointerleave', reset);
    return () => {
      hero.removeEventListener('pointermove', tilt);
      hero.removeEventListener('pointerleave', reset);
      reset();
    };
  }, [settings.rm, settings.perf, settings.motion]);
  return <div id="skill-hub" aria-hidden="true" ref={deck}
    className={settings.speed === 0 ? 'paused' : ''} style={{ '--spd': settings.speed || 1 }} />;
}

const phrases = ['system design → production', 'distributed systems, made reliable', 'low-latency backends at scale'];
export function TypedLine({ reduced }) {
  const [text, setText] = useState(phrases[0]);
  useEffect(() => {
    if (reduced) return;
    let index = 0, length = phrases[0].length, deleting = true, timer;
    function step() {
      length += deleting ? -1 : 1;
      setText(phrases[index].slice(0, length));
      if (length === 0) {
        index = (index + 1) % phrases.length;
        deleting = false;
      } else if (length === phrases[index].length) {
        deleting = true;
        timer = setTimeout(step, 1900);
        return;
      }
      timer = setTimeout(step, deleting ? 32 : 65);
    }
    timer = setTimeout(step, 1900);
    return () => clearTimeout(timer);
  }, [reduced]);
  return <span id="typed">{reduced ? phrases[0] : text}</span>;
}
