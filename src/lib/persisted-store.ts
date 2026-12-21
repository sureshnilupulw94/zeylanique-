'use client';
import { useSyncExternalStore } from 'react';

/** Tiny localStorage-backed store. Non-sensitive preferences only. */
export function createStore<T>(key: string, empty: T) {
  let cache: T | undefined;
  const listeners = new Set<() => void>();
  const read = (): T => {
    if (cache !== undefined) return cache;
    try { const raw = localStorage.getItem(key); cache = raw ? (JSON.parse(raw) as T) : empty; }
    catch { cache = empty; }
    return cache as T;
  };
  const write = (v: T) => {
    cache = v;
    try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage unavailable */ }
    listeners.forEach((l) => l());
  };
  const subscribe = (cb: () => void) => {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => { if (e.key === key) { cache = undefined; cb(); } };
    window.addEventListener('storage', onStorage);
    return () => { listeners.delete(cb); window.removeEventListener('storage', onStorage); };
  };
  return function useStore(): [T, (next: T | ((prev: T) => T)) => void] {
    const value = useSyncExternalStore(subscribe, read, () => empty);
    const set = (next: T | ((prev: T) => T)) =>
      write(typeof next === 'function' ? (next as (p: T) => T)(read()) : next);
    return [value, set];
  };
}
