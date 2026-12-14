// Caches a function's results by its arguments.
export function memo(fn) {
  const cache = new Map();
  return (...args) => {
    const key = args[0];
    if (!cache.has(key)) cache.set(key, fn(...args));
    return cache.get(key);
  };
}
