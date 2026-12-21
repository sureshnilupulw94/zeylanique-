import { ImageResponse } from 'next/og';

export const alt = 'Zeylanique: private, tailor-made travel in Sri Lanka';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(180deg,#2B1D16,#4A3426)', color: '#F8F4EC' }}>
        <div style={{ fontSize: 28, letterSpacing: 14, color: '#C8A96B' }}>ZEYLANIQUE</div>
        <div style={{ width: 240, height: 2, margin: '36px 0', background: 'linear-gradient(90deg,#7A5A33,#E6D3A8,#C8A96B)' }} />
        <div style={{ fontSize: 60 }}>Sri Lanka, Beyond the Ordinary.</div>
      </div>
    ),
    size,
  );
}
