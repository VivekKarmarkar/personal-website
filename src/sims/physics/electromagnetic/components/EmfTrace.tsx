import { useEffect, useRef } from 'react';

const SECONDS = 4;
const RANGES = [0.1, 0.3, 1, 3.2]; // volts, as on an oscilloscope
const BOX = { x: 138, y: -250, width: 124, height: 84 };

// The EMF of the last seconds, as a small oscilloscope: faster water makes the wave higher and quicker.
export function EmfTrace({ emf, isPlaying }: { emf: number; isPlaying: boolean }) {
  const samples = useRef<{ t: number; emf: number }[]>([]);
  const clock = useRef(0);
  const last = useRef(0);

  useEffect(() => {
    if (!isPlaying) return;
    const now = performance.now();
    clock.current += Math.min(0.05, (now - last.current) / 1000);
    last.current = now;
    samples.current.push({ t: clock.current, emf });
    while (clock.current - samples.current[0].t > SECONDS) samples.current.shift();
  });

  const highest = Math.max(0, ...samples.current.map((s) => Math.abs(s.emf)));
  const range = RANGES.find((r) => highest <= r) ?? RANGES[RANGES.length - 1];
  const middle = BOX.y + BOX.height / 2;
  const points = samples.current.map((s) => {
    const x = BOX.x + BOX.width * (1 - (clock.current - s.t) / SECONDS);
    return `${x.toFixed(1)},${(middle - (s.emf / range) * (BOX.height / 2 - 4)).toFixed(1)}`;
  });

  return (
    <g>
      <rect {...BOX} rx={6} fill="#0b1220" stroke="#334155" strokeWidth={1.5} />
      <line x1={BOX.x} x2={BOX.x + BOX.width} y1={middle} y2={middle} stroke="#334155" strokeWidth={1.5} />
      <polyline points={points.join(' ')} fill="none" stroke="#fde047" strokeWidth={3} opacity={isPlaying ? 1 : 0.35} strokeLinejoin="round" />
      <text x={BOX.x + BOX.width / 2} y={BOX.y + BOX.height + 19} textAnchor="middle" fontSize={18} fill="#cbd5e1">EMF ±{range === 3.2 ? 3 : range} V</text>
    </g>
  );
}
