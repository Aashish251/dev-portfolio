import { useEffect } from 'react';
import 'lenis/dist/lenis.css';

function focusDestination(target) {
  if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) {
    target.tabIndex = -1;
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  }
  target.focus({ preventScroll: true });
}

// Leave touch, keyboard, browser history and nested scroll areas native.
export default function usePageMotion(quiet, lowPower) {
  useEffect(() => {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (quiet || lowPower || matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches)
      return;
    let scroll;
    let disposed = false;
    import('lenis')
      .then(({ default: Lenis }) => {
        if (disposed) return;
        scroll = new Lenis({ autoRaf: true, lerp: 0.16, allowNestedScroll: true });
        document.addEventListener('click', navigate);
        window.addEventListener('popstate', interrupt);
        window.addEventListener('keydown', interrupt);
      })
      .catch(() => {
        // Native smooth scrolling remains available if the optional chunk fails.
      });
    function interrupt(event) {
      if (
        event.type === 'popstate' ||
        ['Tab', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown', ' '].includes(event.key)
      )
        scroll.reset();
    }
    function navigate(event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const target = document.getElementById(anchor.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (anchor.hash !== location.hash) history.pushState(null, '', anchor.hash);
      // Keyboard focus or a native jump may have scrolled the page since the last frame.
      scroll.reset();
      target
        .closest('[data-reveal]')
        ?.getAnimations()
        .find((animation) => animation.id === 'section-entry')
        ?.finish();
      const distance = Math.abs(target.getBoundingClientRect().top);
      const finish = () => focusDestination(target);
      scroll.scrollTo(target, {
        // Ease long jumps without racing past the middle sections.
        duration: Math.min(1.12, 0.3 + Math.sqrt(distance) * 0.011),
        easing: (t) => (1 - Math.cos(Math.PI * t)) / 2,
        onComplete: finish,
      });
    }
    return () => {
      disposed = true;
      document.removeEventListener('click', navigate);
      window.removeEventListener('popstate', interrupt);
      window.removeEventListener('keydown', interrupt);
      scroll?.destroy();
    };
  }, [quiet, lowPower]);

  // Keep continuous artwork animations local to the visible part of the page.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const visibility = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries)
          target.classList.toggle('offscreen', !isIntersecting);
      },
      { rootMargin: '48px 0px' },
    );
    for (const item of document.querySelectorAll(
      '#hero,.observatory,.project-art,.factory-scene,.orrery,.beacon,.tool-strip',
    ))
      visibility.observe(item);
    return () => visibility.disconnect();
  }, []);

  useEffect(() => {
    if (quiet || lowPower) {
      // Scripted waves outlive CSS motion rules if the preference changes mid-tap.
      for (const animation of document.getAnimations()) {
        if (animation.id === 'letter-wave') animation.cancel();
      }
      return;
    }
    if (
      CSS.supports('(animation-timeline: view()) and (animation-range: entry-crossing 22%)') ||
      !('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const compact = matchMedia('(max-width: 920px), (pointer: coarse)');
    const running = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          // Never hide content already on screen after a fast jump or history restore.
          if (target.matches(':focus-within') || boundingClientRect.top < innerHeight * 0.68) continue;
          const direction = compact.matches ? 0 : Number(target.dataset.reveal) || 0;
          // Keep anchor boxes stable during native scroll-to-fragment navigation.
          const y = compact.matches ? 16 : 20;
          const entrance = target.id
            ? [{ opacity: 0 }, { opacity: 1 }]
            : [
                { opacity: 0, transform: `translate3d(${direction * 26}px,${y}px,0)` },
                { opacity: 1, transform: 'translate3d(0,0,0)' },
              ];
          const animation = target.animate(entrance, {
            id: 'section-entry',
            duration: compact.matches ? 360 : 480,
            delay: target.closest('.honors')
              ? Array.from(target.parentElement.children).indexOf(target) * 65
              : 0,
            fill: 'backwards',
            easing: 'cubic-bezier(.16,.7,.22,1)',
          });
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
        }
      },
      { rootMargin: '0px 0px 3% 0px' },
    );
    for (const item of document.querySelectorAll('[data-reveal]')) {
      if (item.getBoundingClientRect().top > innerHeight) observer.observe(item);
    }
    return () => {
      observer.disconnect();
      for (const animation of running) animation.cancel();
    };
  }, [quiet, lowPower]);
}
