import type { SceneKey } from '@/types';

const P: Record<SceneKey, { sky: [string, string, string]; far: string; mid: string; near: string; sun: string }> = {
  rock:     { sky: ['#F0D9B5', '#D7A77C', '#6F5444'], far: '#8A7A66', mid: '#4F5B43', near: '#26301F', sun: '#F7E7C4' },
  tea:      { sky: ['#DDE4D3', '#B9C7B0', '#6F7F63'], far: '#7C8D6F', mid: '#4D6240', near: '#2A3A25', sun: '#F4EEDC' },
  wildlife: { sky: ['#F3D8A4', '#D9A05C', '#6A4A33'], far: '#8B6A45', mid: '#5A4631', near: '#2A1F15', sun: '#FBE6B5' },
  bridge:   { sky: ['#D8E1D0', '#A9BB9E', '#566C4E'], far: '#6C8062', mid: '#3F5538', near: '#22301F', sun: '#F2EBD6' },
  coast:    { sky: ['#F6E3C3', '#E5B98A', '#5D7C86'], far: '#6C8F99', mid: '#3F6672', near: '#24444F', sun: '#FDEBC8' },
  wellness: { sky: ['#EFE5D3', '#D6C6A8', '#8C7A5E'], far: '#9C8B6D', mid: '#6B5C45', near: '#3A3024', sun: '#FAF2E0' },
  dusk:     { sky: ['#E9B98C', '#B5694B', '#40251F'], far: '#5B3A31', mid: '#3A2420', near: '#1B100E', sun: '#F8D3A0' },
  trail:    { sky: ['#D5DFE3', '#A9BDC5', '#5F7480'], far: '#71868F', mid: '#475E52', near: '#27382F', sun: '#F4F0E4' },
};

export function ArtScene({ scene }: { scene: SceneKey }) {
  const c = P[scene];
  const id = `sky-${scene}`;
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.sky[0]} /><stop offset=".55" stopColor={c.sky[1]} /><stop offset="1" stopColor={c.sky[2]} />
        </linearGradient>
        <linearGradient id={`mist-${scene}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" stopOpacity=".28" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id})`} />
      <circle cx="1130" cy="330" r="86" fill={c.sun} opacity=".85" />
      <path d="M0 520 C220 440 380 500 600 450 C860 390 1040 470 1250 430 C1400 410 1500 440 1600 460 V900 H0Z" fill={c.far} opacity=".75" />
      {scene === 'rock' && <path d="M560 560 L600 330 C610 290 700 270 740 300 C790 330 800 420 820 560Z" fill={c.mid} />}
      {scene === 'bridge' && (
        <g fill="none" stroke={c.near} strokeWidth="14" opacity=".9">
          <path d="M300 560 H1300" />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <path key={i} d={`M${340 + i * 110} 560 v130 a45 55 0 0 1 90 0 v-130`} />)}
        </g>
      )}
      <rect y="470" width="1600" height="200" fill={`url(#mist-${scene})`} />
      <path d="M0 620 C260 560 520 640 800 600 C1080 560 1340 620 1600 580 V900 H0Z" fill={c.mid} />
      {scene === 'tea' && <g fill="none" stroke={c.far} strokeWidth="2" opacity=".5">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M0 ${660 + i * 34} C400 ${620 + i * 34} 1000 ${700 + i * 34} 1600 ${650 + i * 34}`} />)}</g>}
      {scene === 'coast' && <g fill="none" stroke="#fff" strokeWidth="2" opacity=".5">{[0, 1, 2].map((i) => <path key={i} d={`M0 ${700 + i * 40} q100 -22 200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0 t200 0`} />)}</g>}
      <path d="M0 760 C300 720 600 790 900 750 C1200 710 1420 770 1600 740 V900 H0Z" fill={c.near} />
    </svg>
  );
}
