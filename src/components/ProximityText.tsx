import { useEffect, useRef, type CSSProperties } from 'react';

interface Props {
  text: string;
  fromWeight?: number;
  toWeight?: number;
  reach?: number;
  className?: string;
}

export default function ProximityText({
  text,
  fromWeight = 400,
  toWeight = 880,
  reach = 210,
  className = '',
}: Props) {
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const factorsRef = useRef<number[]>([]);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  const words = text.split(' ');

  useEffect(() => {
    const baseSetting = `'wght' ${fromWeight}`;

    const onMove = (e: PointerEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const onLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);

    let raf = 0;
    let last = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0.016;
      last = now;
      const alpha = 1 - Math.exp(-dt / 0.16);
      const { x: mx, y: my } = mouseRef.current;

      letterRefs.current.forEach((el, i) => {
        if (!el) return;
        let target = 0;
        if (mx > -9000) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(mx - cx, my - cy);
          target = Math.min(Math.max(1 - dist / reach, 0), 1);
        }
        const prev = factorsRef.current[i] ?? 0;
        const next = prev + (target - prev) * alpha;
        factorsRef.current[i] = next;

        if (next < 0.005) {
          el.style.fontVariationSettings = baseSetting;
          el.style.transform = '';
          el.style.color = '';
        } else {
          const w = Math.round(fromWeight + (toWeight - fromWeight) * next);
          el.style.fontVariationSettings = `'wght' ${w}`;
          el.style.transform = `translateY(${(-2.4 * next).toFixed(2)}px)`;
          el.style.color = next > 0.55 ? '#000000' : '';
        }
      });
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [fromWeight, toWeight, reach, text]);

  const charStyle: CSSProperties = {
    display: 'inline-block',
    fontVariationSettings: `'wght' ${fromWeight}`,
  };

  let charIndex = 0;
  letterRefs.current = [];

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={`${word}-${wi}`}>
            {wi > 0 && ' '}
            <span className="inline-block whitespace-nowrap">
              {[...word].map((ch, ci) => {
                const idx = charIndex++;
                return (
                  <span
                    key={ci}
                    ref={(el) => {
                      letterRefs.current[idx] = el;
                    }}
                    style={charStyle}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
