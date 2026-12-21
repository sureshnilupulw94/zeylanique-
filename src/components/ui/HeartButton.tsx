'use client';
import { useCollection, type CollectionKind } from '@/lib/collection';
import { useState } from 'react';

export function HeartButton({ kind, id, label }: { kind: CollectionKind; id: string; label: string }) {
  const { has, toggle } = useCollection();
  const [msg, setMsg] = useState('');
  const saved = has(kind, id);
  return (
    <>
      <button type="button" className="icon-btn heart" aria-pressed={saved}
        aria-label={saved ? `Remove ${label} from My Collection` : `Save ${label} to My Collection`}
        onClick={() => { toggle(kind, id); setMsg(saved ? `${label} removed from your collection` : `${label} saved to your collection`); }}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" /></svg>
      </button>
      <span className="sr-only" role="status" aria-live="polite">{msg}</span>
    </>
  );
}
