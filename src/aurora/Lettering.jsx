// Letter motion is decorative. The heading supplies its full accessible name.
function ripple(event) {
  const word = event.currentTarget;
  if (
    event.button !== 0 ||
    word.closest('.paused, [data-low-power="true"]') ||
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !window.getSelection()?.isCollapsed
  )
    return;

  const letters = Array.from(word.children);
  const origin = Math.max(0, letters.indexOf(event.target));
  const pace = Math.min(1.4, parseFloat(getComputedStyle(word).getPropertyValue('--pace')) || 1);
  for (const [index, letter] of letters.entries()) {
    for (const animation of letter.getAnimations()) {
      if (animation.id === 'letter-wave') animation.cancel();
    }
    letter.animate(
      [
        { transform: 'none' },
        { transform: 'translateY(-0.105em) rotate(-4deg)', offset: 0.35 },
        { transform: 'translateY(0.018em)', offset: 0.76 },
        { transform: 'none' },
      ],
      {
        id: 'letter-wave',
        duration: 430 * pace,
        delay: Math.abs(index - origin) * 33 * pace,
        easing: 'ease-in-out',
      },
    );
  }
}

export default function Lettering({ children, signature = false }) {
  const letters = Array.from(children);
  return (
    <span className="lettering" aria-hidden="true" onPointerUp={ripple}>
      {letters.map((char, index) => (
        <span
          key={index}
          className={signature && char === '.' ? 'glyph signature' : 'glyph'}
          style={{ '--index': index, '--blend': (100 * index) / Math.max(letters.length - 1, 1) + '%' }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
