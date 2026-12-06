import { useEffect, useRef, useState } from 'react';

interface Props {
  items: string[];
}

export default function KineticTicker({ items }: Props) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const seqRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    const seq = seqRef.current;
    if (!track || !seq) return;

    let offset = 0;
    let velocity = 68;
    let last: number | null = null;
    let raf = 0;

    const tick = (now: number) => {
      if (last === null) last = now;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;

      const targetVel = hovered ? 10 : 68;
      const ease = 1 - Math.exp(-dt / 0.25);
      velocity += (targetVel - velocity) * ease;

      const seqWidth = seq.getBoundingClientRect().width;
      if (seqWidth > 0) {
        offset = (offset + velocity * dt) % seqWidth;
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hovered, items]);

  const renderGroup = (keyPrefix: string, ariaHidden = false) => (
    <div
      ref={ariaHidden ? undefined : seqRef}
      aria-hidden={ariaHidden}
      className="flex items-center shrink-0"
    >
      {items.map((item, idx) => (
        <span
          key={`${keyPrefix}-${idx}`}
          className="inline-flex items-center gap-6 pr-6 font-mono-code text-xs font-bold tracking-[0.14em] uppercase text-[#0f172a] whitespace-nowrap"
        >
          <span>{item}</span>
          <span className="w-2 h-2 bg-[#ea580c] inline-block skew-x-[-20deg]" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-full overflow-hidden border-y-2 border-[#e2e8f0] bg-white py-3.5 select-none"
      role="region"
      aria-label="Core technical capabilities"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {renderGroup('a', false)}
        {renderGroup('b', true)}
        {renderGroup('c', true)}
      </div>
    </div>
  );
}
