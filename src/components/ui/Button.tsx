import Link from 'next/link';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'premium';
export function Button({ href, variant = 'primary', children, arrow = true }: { href: string; variant?: Variant; children: ReactNode; arrow?: boolean }) {
  return (
    <Link href={href} className={`btn btn--${variant}`}>
      {children}{arrow && <span className="arrow" aria-hidden="true" />}
    </Link>
  );
}

export function EditorialLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="link-arrow">{children}<span aria-hidden="true">→</span></Link>;
}
