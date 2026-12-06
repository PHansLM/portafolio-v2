import { useEffect, useRef } from 'react';

export default function KineticRings() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.closest('section') ?? canvas?.parentElement?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const SLATE = '15, 23, 42';
    const ORANGE = '234, 88, 12';

    const rings = [
      { r: 0.22, seg: 2, arc: 1.8, speed: 0.0065, dir: 1, accent: true, width: 1.9, alpha: 0.26, angle: 0 },
      { r: 0.36, seg: 3, arc: 1.1, speed: 0.0046, dir: -1, accent: false, width: 1.5, alpha: 0.12, angle: 0.4 },
      { r: 0.52, seg: 2, arc: 2.1, speed: 0.0036, dir: 1, accent: false, width: 1.5, alpha: 0.1, angle: 1.1 },
      { r: 0.7, seg: 4, arc: 0.85, speed: 0.0028, dir: -1, accent: true, width: 1.8, alpha: 0.2, angle: 0.7 },
      { r: 0.92, seg: 3, arc: 1.4, speed: 0.002, dir: 1, accent: false, width: 1.3, alpha: 0.08, angle: 1.9 },
    ];

    let width = 0;
    let height = 0;
    let base = 0;
    let raf = 0;
    let t = 0;
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let visible = true;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      base = Math.hypot(width, height) / 2;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.78;
      const cy = height * 0.48;
      const breathe = 1 + Math.sin(t * 0.6) * 0.025;
      const speedMul = 1 + scrollBoost * 24;

      for (const ring of rings) {
        ring.angle += ring.speed * ring.dir * speedMul;
        const radius = ring.r * base * breathe;
        const col = ring.accent ? ORANGE : SLATE;
        ctx.lineWidth = ring.width;
        ctx.lineCap = 'round';
        ctx.strokeStyle = `rgba(${col}, ${ring.alpha})`;
        const step = (Math.PI * 2) / ring.seg;
        for (let s = 0; s < ring.seg; s++) {
          const start = ring.angle + s * step;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, start, start + ring.arc);
          ctx.stroke();
        }
      }
    };

    const tick = () => {
      if (!visible) {
        raf = 0;
        return;
      }
      t += 0.016;
      scrollBoost *= 0.9;
      draw();
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const y = window.scrollY;
      scrollBoost = Math.min(scrollBoost + Math.abs(y - lastScrollY) * 0.01, 1.5);
      lastScrollY = y;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf) {
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 }
    );

    resize();
    io.observe(parent);
    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />;
}
