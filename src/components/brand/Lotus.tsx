export function Lotus({ size = 38 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} fill="none" stroke="url(#zq-gold)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 8C24 20 24 34 32 46C40 34 40 20 32 8Z" />
      <path d="M32 46C20 44 10 36 8 24C20 24 28 32 32 46Z" />
      <path d="M32 46C44 44 54 36 56 24C44 24 36 32 32 46Z" />
      <path d="M32 48C18 52 8 48 3 40" opacity=".7" />
      <path d="M32 48C46 52 56 48 61 40" opacity=".7" />
      <path d="M18 56H46" />
    </svg>
  );
}

export function GoldDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="zq-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#87643D" /><stop offset=".3" stopColor="#B89668" />
          <stop offset=".5" stopColor="#E9D6B1" /><stop offset=".7" stopColor="#C3A173" /><stop offset="1" stopColor="#987346" />
        </linearGradient>
      </defs>
    </svg>
  );
}
