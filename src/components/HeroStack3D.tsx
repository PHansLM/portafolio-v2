import { useEffect, useRef, useState } from 'react';

interface StackLayer {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  metrics: string;
}

interface Props {
  layers: StackLayer[];
  caption: string;
}

export default function HeroStack3D({ layers, caption }: Props) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-cycle active architectural layer while idle so the 3D stack feels alive
  useEffect(() => {
    if (paused || layers.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % layers.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [paused, layers.length]);

  useEffect(() => {
    const stage = stageRef.current;
    const stack = stackRef.current;
    if (!stage || !stack) return;

    const baseRx = 50;
    const baseRz = -34;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let raf = 0;
    let start = performance.now();

    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = (e.clientX - cx) / Math.max(window.innerWidth * 0.45, 260);
      const ny = (e.clientY - cy) / Math.max(window.innerHeight * 0.45, 260);
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = (now: number) => {
      const elapsed = (now - start) / 1000;
      const idleSwayX = Math.sin(elapsed * 1.15) * 2.4;
      const idleSwayZ = Math.cos(elapsed * 0.9) * 3.2;

      curX += (targetX - curX) * 0.085;
      curY += (targetY - curY) * 0.085;
      const rx = baseRx - curY * 10 + idleSwayX;
      const rz = baseRz + curX * 12 + idleSwayZ;
      stack.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const activeLayer = layers[activeIdx] || layers[0];
  // Render bottom-to-top in z-space so index 0 sits at highest translateZ
  const total = layers.length;

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const startX = touchStartX.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        if (startX !== null && endX !== null && Math.abs(endX - startX) > 36) {
          setActiveIdx((prev) =>
            endX < startX ? (prev + 1) % layers.length : (prev - 1 + layers.length) % layers.length
          );
        }
        touchStartX.current = null;
      }}
      className="iso-stage flex flex-col items-center select-none"
    >
      <div ref={stackRef} className="iso-stack">
        {layers.map((layer, idx) => {
          const zIndexFromBottom = total - 1 - idx;
          const isTop = idx === 0;
          const isActive = idx === activeIdx;
          const zOffset = zIndexFromBottom * 38 + (isActive ? 14 : 0);
          const yStep = idx * 32 - (isActive ? 7 : 0);
          const xStep = idx * 6 - (isActive ? 3 : 0);

          return (
            <button
              key={layer.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              style={{
                transform: `translate3d(${xStep}px, ${yStep}px, ${zOffset}px)`,
                zIndex: total - idx,
                ['--layer-idx' as string]: idx,
              }}
              className={`iso-layer text-left p-3.5 sm:p-5 flex flex-col justify-between cursor-pointer ${
                isTop
                  ? 'bg-gradient-to-br from-[#0f172a] via-[#09090b] to-[#000000] text-white border-2 border-[#1e293b] shadow-[0_28px_50px_rgba(0,0,0,0.32)]'
                  : isActive
                    ? 'bg-white/95 backdrop-blur-md text-[#09090b] border-2 border-[#ea580c] shadow-[0_20px_38px_rgba(234,88,12,0.18)]'
                    : 'bg-white/85 backdrop-blur-md text-[#0f172a] border-2 border-[#cbd5e1] shadow-[0_18px_35px_rgba(15,23,42,0.1)]'
              }`}
              aria-label={layer.title}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono-code text-[10px] font-bold tracking-widest uppercase ${
                    isTop ? 'text-[#f97316]' : isActive ? 'text-[#ea580c]' : 'text-[#475569]'
                  }`}
                >
                  {layer.code}
                </span>
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    isTop || isActive ? 'bg-[#ea580c] pulse-dot' : 'bg-[#cbd5e1]'
                  }`}
                />
              </div>

              <div>
                <div className="flex gap-1.5 mb-3">
                  <span
                    className={`h-1.5 w-10 rounded-full ${
                      isTop ? 'bg-[#f97316]' : 'bg-[#0f172a]/20'
                    }`}
                  />
                  <span
                    className={`h-1.5 w-6 rounded-full ${
                      isTop ? 'bg-white/25' : 'bg-[#0f172a]/10'
                    }`}
                  />
                </div>
                <div className="font-extrabold text-sm sm:text-base tracking-tight leading-snug">
                  {layer.title}
                </div>
                <div
                  className={`font-mono-code text-[10.5px] mt-1 ${
                    isTop ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {layer.metrics}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live readout card synced to hovered/selected layer */}
      {activeLayer && (
        <div className="mt-3 w-full max-w-sm rounded-xl border-2 border-[#e2e8f0] bg-white/95 backdrop-blur-sm px-4 py-3 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#ea580c]">
              {activeLayer.code}
            </span>
            <div className="flex items-center gap-0.5">
              {layers.map((l, i) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  aria-label={l.code}
                  className="p-1.5 cursor-pointer grid place-items-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      i === activeIdx ? 'w-5 bg-[#ea580c]' : 'w-1.5 bg-[#cbd5e1]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="mt-1 text-xs font-bold text-[#09090b]">{activeLayer.title}</div>
          <div className="text-[11px] text-[#475569] mt-0.5">{activeLayer.subtitle}</div>
        </div>
      )}

      <p className="mt-3 font-mono-code text-[10px] font-semibold uppercase tracking-[0.16em] text-[#64748b] text-center">
        {caption}
      </p>
    </div>
  );
}
