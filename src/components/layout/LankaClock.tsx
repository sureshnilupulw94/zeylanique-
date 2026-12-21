'use client';
import { useEffect, useState } from 'react';

export function LankaClock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () => setT(new Intl.DateTimeFormat('en-GB', { timeStyle: 'short', timeZone: 'Asia/Colombo' }).format(new Date()));
    f(); const id = setInterval(f, 30000); return () => clearInterval(id);
  }, []);
  return <p className="note" style={{ color: 'var(--ivory-400)', marginTop: '1rem' }}>{t && `Sri Lanka time ${t}`}</p>;
}
