import { useEffect, useRef, useState } from 'react';

const sections = [
  ['about', 'About'], ['skills', 'Skills'], ['projects', 'Work'],
  ['experience', 'Experience'], ['achievements', 'Recognition'], ['contact', 'Contact'],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const button = useRef(null);
  const nav = useRef(null);
  const progress = useRef(null);
  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    function update() {
      const marker = window.innerHeight * 0.4;
      const current = targets.filter(node => node.getBoundingClientRect().top <= marker).at(-1);
      setActive(current?.id ?? '');
      nav.current.classList.toggle('scrolled', window.scrollY > 30);
      const range = document.documentElement.scrollHeight - window.innerHeight;
      progress.current.style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`;
    }
    function resize() {
      if (window.innerWidth > 900) setOpen(false);
      update();
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', resize);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (event.key === 'Escape') { setOpen(false); button.current.focus(); }
      if (event.type === 'pointerdown' && !nav.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [open]);
  return <>
    <div id="progress" ref={progress} aria-hidden="true" />
    <nav ref={nav} aria-label="Main navigation" className={open ? 'menu-open' : ''}>
      <a className="brand" href="#hero" onClick={() => setOpen(false)}>AR<b>.</b>DEV</a>
      <button className="menu-button" aria-controls="nav-links" aria-expanded={open}
        ref={button} onClick={() => setOpen(value => !value)}>{open ? 'Close' : 'Menu'}</button>
      <ul id="nav-links">{sections.map(([id, label]) => <li key={id}>
        <a href={'#' + id} className={active === id ? 'active' : ''}
          aria-current={active === id ? 'location' : undefined}
          onClick={() => setOpen(false)}>{label}</a>
      </li>)}</ul>
    </nav>
  </>;
}
