export function initialSettings() {
  function read(key) {
    try {
      return localStorage.getItem('ar_' + key);
    } catch {
      return null;
    }
  }
  function flag(key, fallback) {
    const value = read(key);
    return value === null ? fallback : value === '1';
  }
  function number(key, max) {
    const value = read(key);
    return value === null || !Number.isFinite(+value) ? 1 : Math.min(max, Math.max(0, +value));
  }
  return {
    rm: flag('rm', matchMedia('(prefers-reduced-motion: reduce)').matches),
    perf: flag(
      'perf',
      Boolean(navigator.connection?.saveData) ||
        navigator.deviceMemory <= 2 ||
        navigator.hardwareConcurrency <= 2,
    ),
    light: flag('light', false),
    speed: number('speed', 2.5),
    motion: number('motion', 1.5),
  };
}
