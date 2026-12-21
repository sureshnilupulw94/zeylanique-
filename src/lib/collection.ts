'use client';
import { createStore } from './persisted-store';

export type CollectionKind = 'journey' | 'destination';
export interface CollectionItem { kind: CollectionKind; id: string }

const useStore = createStore<CollectionItem[]>('zq:collection:v1', []);

export function useCollection() {
  const [items, setItems] = useStore();
  const has = (kind: CollectionKind, id: string) => items.some((i) => i.kind === kind && i.id === id);
  const toggle = (kind: CollectionKind, id: string) =>
    setItems((prev) => (prev.some((i) => i.kind === kind && i.id === id)
      ? prev.filter((i) => !(i.kind === kind && i.id === id))
      : [...prev, { kind, id }]));
  const remove = (kind: CollectionKind, id: string) =>
    setItems((prev) => prev.filter((i) => !(i.kind === kind && i.id === id)));
  const clear = () => setItems([]);
  return { items, count: items.length, has, toggle, remove, clear };
}
