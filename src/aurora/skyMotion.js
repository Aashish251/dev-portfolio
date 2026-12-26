export const landscapes = [
  { id: 'eclipse', name: 'Violet eclipse', dayName: 'Lavender rings', tint: '#c5a6ff', light: '#f7caff' },
  { id: 'aurora', name: 'Arctic lights', dayName: 'Glacial sky', tint: '#71f4e4', light: '#addbff' },
  { id: 'ember', name: 'Solar dawn', dayName: 'Sunlit islands', tint: '#ffae83', light: '#ffe4ac' },
];

// Scene coordinates follow the panorama at every viewport size.
const width = 1672,
  height = 941;
const { PI, sin, cos } = Math;
const tau = PI * 2;
const random = Math.random;

function lightSprite(color) {
  const glow = document.createElement('canvas');
  glow.width = glow.height = 128;
  const ctx = glow.getContext('2d');
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [stop, opacity] of [
    [0, 'ff'],
    [0.055, 'd7'],
    [0.18, '78'],
    [0.5, '28'],
    [1, '00'],
  ]) {
    gradient.addColorStop(stop, color + opacity);
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  return glow;
}

export function startSky(canvas, scene, perf, controls, mobile) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const hero = canvas.closest('#hero');
  const panorama = canvas.parentElement;
  let left = 0,
    right = width;
  const lean = mobile || perf;
  // On phones the artwork extends far past the screen. Only allocate and
  // clear the visible strip while keeping the original scene coordinates.
  function fitCanvas() {
    const bounds = panorama.getBoundingClientRect();
    if (!bounds.width) return;
    const visible = canvas.getBoundingClientRect();
    const ratio = width / bounds.width;
    // The sharp landscape is a separate layer. Bound only the translucent effects.
    const raster = Math.min(perf ? 0.55 : mobile ? 0.8 : 0.92, devicePixelRatio, 1.55 / ratio);
    const offset = (visible.left - bounds.left) * ratio;
    left = offset;
    right = left + visible.width * ratio;
    const w = Math.round(visible.width * ratio * raster);
    const h = Math.round(height * raster);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    ctx.setTransform(raster, 0, 0, raster, -offset * raster, 0);
    ctx.globalCompositeOperation = 'lighter';
  }
  const resize = new ResizeObserver(fitCanvas);
  resize.observe(canvas);
  resize.observe(panorama);
  const { tint, light } = landscapes[scene];
  const bloom = lightSprite(tint),
    white = lightSprite('#ffffff');
  function glow(x, y, size, alpha, sprite = bloom) {
    if (x + size < left || x - size > right) return;
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.drawImage(sprite, x - size, y - size, size * 2, size * 2);
  }

  let time = 0,
    frame,
    last,
    inView = false;
  const pointer = { x: 835, y: 440, active: false, dx: 0, dy: 0 };
  const points = Array.from({ length: lean ? 120 : 320 }, () => ({
    x: random() * width,
    y: random() * height,
    phase: random() * tau,
    depth: random(),
    size: random() ** 4 * 1.6 + 0.65,
  }));
  const dust = Array.from({ length: scene === 0 ? (lean ? 170 : 480) : 0 }, () => {
    const r = 438 + random() * 89;
    return {
      r,
      a: random() * tau,
      rate: 0.33 * (480 / r) ** 1.5,
      z: (random() - 0.5) * 12,
      alpha: 0.25 + random() * 0.65,
    };
  });
  const bursts = [];
  let pendingPointer;
  function move(event) {
    pendingPointer = event;
  }
  function locate(event) {
    const bounds = panorama.getBoundingClientRect();
    pointer.x = ((event.clientX - bounds.left) / bounds.width) * width;
    pointer.y = ((event.clientY - bounds.top) / bounds.height) * height;
    pointer.active = !event.target.closest('button, a, input');
  }
  function leave() {
    pendingPointer = null;
    pointer.active = false;
  }
  function burst(event) {
    if (event.target.closest('button, a, input') || event.button !== 0) return;
    locate(event);
    if (pointer.y < 0 || pointer.y > height) return;
    bursts.push({ x: pointer.x, y: pointer.y, born: time });
    if (bursts.length > 4) bursts.shift();
  }

  // Project a tilted, foreshortened dust disk. The far arc disappears
  // behind the planet. The inner particles travel faster than the outer ones.
  // The two painted planets have different centers and apparent radii.
  function eclipse(daylight) {
    const angle = daylight ? -0.333 : -0.312,
      cx = daylight ? 1186 : 1158,
      cy = daylight ? 338 : 380,
      planetX = daylight ? 1227 : 1234,
      planetY = daylight ? 317 : 365,
      radius = daylight ? 282 : 233,
      ca = cos(angle),
      sa = sin(angle);
    for (const p of dust) {
      const a = p.a - time * p.rate;
      const u = cos(a) * p.r,
        v = sin(a) * p.r * 0.122 + p.z;
      const x = cx + u * ca - v * sa,
        y = cy + v * ca + u * sa;
      if (v < 0 && (x - planetX) ** 2 + (y - planetY) ** 2 < radius ** 2) continue;
      if (x < left - 8 || x > right + 8) continue;
      ctx.globalAlpha = p.alpha * (v > 0 ? 1 : 0.55);
      ctx.fillRect(x, y, p.alpha * 2, 1.2);
      if (p.alpha > 0.88) glow(x, y, 8, 0.76);
    }
    // Two bright concentrations of ice leave a short trail along the disk.
    for (let j = 0; j < 2; j++) {
      for (let k = 0; k < 26; k++) {
        const a = 2.6 + j * PI - time * 0.67 + k * 0.009;
        const u = cos(a) * 485,
          v = sin(a) * 59;
        const x = cx + u * ca - v * sa,
          y = cy + v * ca + u * sa;
        if (v < 0 && (x - planetX) ** 2 + (y - planetY) ** 2 < radius ** 2) continue;
        glow(x, y, k === 0 ? 24 : 9, 0.86 * (1 - k / 26) ** 2, white);
        if (!k) glow(x, y, 64, 0.45);
      }
    }
    for (let i = 0; i < 4; i++) {
      const a = time * 0.25 + (i * PI) / 2;
      const x = planetX + cos(a) * (daylight ? 291 : 232),
        y = planetY + sin(a) * (daylight ? 267 : 226);
      glow(x, y, 105, 0.37 + 0.16 * sin(time * 1.5 + i));
      glow(x, y, 16, 0.9, white);
    }
  }

  function skyLights() {
    for (let i = 0; i < 16; i++) {
      const x = 940 + i * 44 + 25 * sin(time * 0.6 + i);
      const y = 455 - 365 * (i / 16) ** 1.9 + 19 * cos(i * 0.88 + time);
      glow(x, y, 147, 0.085 + 0.06 * sin(time * 1.8 + i));
    }
  }

  function streak(x, y, dx, dy, alpha) {
    ctx.globalAlpha = alpha;
    const gradient = ctx.createLinearGradient(x, y, x + dx, y + dy);
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(0.22, tint + 'ac');
    gradient.addColorStop(1, tint + '00');
    ctx.strokeStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
    glow(x, y, 11, alpha, white);
    glow(x, y, 32, 0.35 * alpha);
  }

  function draw(now) {
    frame = requestAnimationFrame(draw);
    const { speed, motion, daylight } = controls.current;
    // Yield canvas work to scrolling. Keep drift on the same time base.
    const interval = perf ? 49 : now < scrollingUntil ? 48 : mobile ? 32 : 16;
    if (last && now - last < interval) return;
    const dt = last ? Math.min(0.08, (now - last) / 1000) : 0;
    last = now;
    time += dt * speed;
    if (pendingPointer) {
      locate(pendingPointer);
      pendingPointer = null;
    }
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = light;
    pointer.dx += ((pointer.active ? (pointer.x - 835) * 0.045 * motion : 0) - pointer.dx) * dt * 4;
    pointer.dy += ((pointer.active ? (pointer.y - 440) * 0.055 * motion : 0) - pointer.dy) * dt * 4;
    for (const p of points) {
      const drift = p.depth * time;
      let x = p.x + pointer.dx * p.depth,
        y = p.y + pointer.dy * p.depth;
      if (scene === 0) {
        if (y > 620 || (x - 1234) ** 2 + (y - 365) ** 2 < 230 ** 2) continue;
        x += 8 * sin(p.phase + time * 0.35);
      } else {
        x = (x + width + 65 * sin(time * 0.42 + p.phase) + drift * 18) % width;
        y = (y + height + ((drift * (scene === 1 ? 64 : -105)) % height)) % height;
      }
      if (x < left - 12 || x > right + 12) continue;
      const alpha = 0.53 + 0.42 * cos(p.phase + time * (1 + p.depth * 2));
      ctx.globalAlpha = alpha;
      ctx.fillRect(x, y, p.size, p.size);
      if (p.size > 1.4) glow(x, y, p.size * 5, alpha * 0.8);
      if (daylight && p.size > 1.72 && x > 720 && alpha > 0.67) {
        // Brief specular glints on sunlit ice and floating dust.
        const ray = 23 * (alpha - 0.67);
        ctx.fillRect(x - ray, y, ray * 2, 1.5);
        ctx.fillRect(x, y - ray * 1.45, 1.5, ray * 2.9);
      }
    }
    if (scene === 0) eclipse(daylight);
    else if (scene === 1) skyLights();
    else glow(daylight ? 1227 : 1254, daylight ? 405 : 484, 375, 0.22 + 0.1 * sin(time * 1.4));
    if (scene !== 2) {
      for (let i = 0; i < 2; i++) {
        const progress = ((time + i * 3.7 + 0.4) % 7.4) / 1.55;
        if (progress >= 1) continue;
        const x = (i ? 1560 : 1000) - progress * 510,
          y = (i ? 36 : 55) + progress * 221;
        if (scene === 0 && (x - 1234) ** 2 + (y - 365) ** 2 < 230 ** 2) continue;
        streak(x, y, 147, -64, sin(progress * PI) * 0.95);
      }
    }
    if (pointer.active && motion && !perf) glow(pointer.x, pointer.y, 126, 0.17);
    for (const b of bursts) {
      const age = time - b.born;
      if (age > 1.7) continue;
      const t = age / 1.7,
        r = 135 * (1 - (1 - t) ** 3);
      glow(b.x, b.y, 110, Math.pow(1 - t, 6));
      for (let i = 0; i < 36; i++) {
        const a = i * 2.4 + t * 0.38,
          radius = r * (0.35 + (0.65 * (i % 11)) / 10);
        glow(b.x + cos(a) * radius, b.y + sin(a) * radius + age * age * 12, 5 + (i % 5), 1 - t);
      }
    }
  }
  let scrollingUntil = 0;
  function onScroll() {
    if (inView) scrollingUntil = performance.now() + 120;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (inView && !document.hidden) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  if (!matchMedia('(pointer: coarse)').matches) hero.addEventListener('pointermove', move);
  hero.addEventListener('pointerleave', leave);
  hero.addEventListener('click', burst);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', sync);
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerleave', leave);
    hero.removeEventListener('click', burst);
  };
}
