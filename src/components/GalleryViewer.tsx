import { useEffect, useState } from 'react';
import type { PreviewAsset } from '../data/portfolio';

interface Props {
  title: string;
  previews: PreviewAsset[];
}

export default function GalleryViewer({ title, previews }: Props) {
  const [active, setActive] = useState(0);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const readTheme = () =>
      document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    setTheme(readTheme());

    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const current = previews[active] || previews[0];
  if (!current) return null;

  const src = typeof current.src === 'string' ? current.src : current.src[theme];

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
      <div className="bg-[var(--bg)] border-b border-[var(--line)]">
        <img
          src={src}
          alt={`${title} — ${current.label}`}
          className="w-full max-h-[520px] object-contain mx-auto block"
        />
      </div>
      <div className="p-4 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[var(--muted)]">{current.caption}</p>
        {previews.length > 1 && (
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={title}>
            {previews.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={idx === active}
                onClick={() => setActive(idx)}
                className={`gallery-tab px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  idx === active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--line)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--line-strong)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
