import { motion } from 'motion/react';

function IsoBox({ x, y, w, d, tone = 0 }: { x: number; y: number; w: number; d: number; tone?: 0 | 1 }) {
  const top = tone ? '#FFFFFF' : '#FBC27A';
  const left = tone ? '#23775A' : '#F58216';
  const right = tone ? '#1B5E45' : '#F36F0B';
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points={`0,0 ${w},${w / 2} 0,${w} ${-w},${w / 2}`} fill={top} />
      <polygon points={`${-w},${w / 2} 0,${w} 0,${w + d} ${-w},${w / 2 + d}`} fill={left} />
      <polygon points={`0,${w} ${w},${w / 2} ${w},${w / 2 + d} 0,${w + d}`} fill={right} />
      <polygon points={`${-w * 0.18},${w * 0.41} ${w * 0.18},${w * 0.59} ${w * 0.18 + w * 0.5},${w * 0.84 - w * 0.5 + w * 0.5} ${-w * 0.18 + w * 0.5},${w * 0.66}`} fill="#fff" opacity=".35" transform={`translate(${-w * 0.25} ${-w * 0.2})`} />
    </g>
  );
}

export function Boxes({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 365" className={className} role="img" aria-label="Cargo boxes">
      <IsoBox x={120} y={170} w={90} d={90} tone={1} />
      <IsoBox x={250} y={190} w={80} d={80} />
      <IsoBox x={190} y={90} w={70} d={70} />
      <IsoBox x={300} y={110} w={42} d={44} tone={1} />
    </svg>
  );
}

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <path d="M10 190 C 60 150, 100 90, 150 50 L 130 30 L 190 20 L 180 80 L 165 64 C 120 110, 80 160, 30 195 Z" fill="currentColor" />
    </svg>
  );
}

export function RouteMap({ china, tj }: { china: string; tj: string }) {
  const d = 'M110 190 Q 400 -30 690 110';
  return (
    <svg viewBox="0 0 800 280" className="h-auto w-full" role="img" aria-label={`${china} → ${tj}`}>
      <motion.path d={d} fill="none" stroke="#F58216" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: 'easeInOut' }} />
      <g className="motion-reduce:hidden">
        <g>
          <g transform="scale(1.5) translate(-22 -15)">
            <rect x="0" y="0" width="28" height="20" rx="3" fill="#F58216" />
            <path d="M30 6h9l6 7v7H30z" fill="#fff" />
            <path d="M33 9h5l3 4h-8z" fill="#123D2B" />
            <circle cx="10" cy="22" r="4.5" fill="#123D2B" stroke="#fff" strokeWidth="2" />
            <circle cx="36" cy="22" r="4.5" fill="#123D2B" stroke="#fff" strokeWidth="2" />
          </g>
          <animateMotion dur="7s" repeatCount="indefinite" path={d} rotate="auto" /></g>
      </g>
      <circle cx="110" cy="190" r="16" fill="#F58216" /><circle cx="110" cy="190" r="30" fill="none" stroke="#F58216" opacity=".4" />
      <circle cx="690" cy="110" r="16" fill="#fff" /><circle cx="690" cy="110" r="30" fill="none" stroke="#fff" opacity=".4" />
      <text x="110" y="250" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">{china}</text>
      <text x="690" y="170" textAnchor="middle" fill="#fff" fontSize="26" fontWeight="800">{tj}</text>
    </svg>
  );
}

export function Logo({ className = 'h-12 w-12 sm:h-[4.25rem] sm:w-[4.25rem]' }: { className?: string }) {
  return <img src="/logo.png" alt="KAYHON CARGO" width={320} height={320} className={`${className} shrink-0 object-contain`} />;
}
