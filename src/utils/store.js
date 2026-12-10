import { useSyncExternalStore } from 'react';
const subs = new Set(), cache = {};
function read(key, def) {
  if (!(key in cache)) { try { cache[key] = JSON.parse(localStorage.getItem(key)) ?? def; } catch { cache[key] = def; } }
  return cache[key];
}
export function useStore(key, def) {
  const value = useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => read(key, def));
  const set = (next) => {
    cache[key] = typeof next === 'function' ? next(read(key, def)) : next;
    try { localStorage.setItem(key, JSON.stringify(cache[key])); } catch {}
    subs.forEach((f) => f());
  };
  return [value, set];
}
export const EMPTY = [], CART = {};
export const toggle = (id) => (list) => list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
