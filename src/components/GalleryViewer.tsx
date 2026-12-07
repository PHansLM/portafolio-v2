import { useState } from 'react';
import type { PreviewAsset } from '../data/portfolio';

interface Props {
  title: string;
  previews: PreviewAsset[];
}

export default function GalleryViewer({ title, previews }: Props) {
  const [active, setActive] = useState(0);
  const current = previews[active] || previews[0];

  if (!current) return null;

  return (
    <div className="rounded-2xl border-2 border-[#e2e8f0] bg-white overflow-hidden shadow-sm">
      <div className="bg-[#f8fafc] border-b-2 border-[#e2e8f0] p-3 sm:p-5">
        <img
          src={current.src}
          alt={`${title} — ${current.label}`}
          className="w-full max-h-[500px] object-contain mx-auto block rounded-xl border border-[#e2e8f0] bg-white shadow-xs"
        />
      </div>
      <div className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
        <p className="text-xs sm:text-sm font-medium text-[#334155]">{current.caption}</p>
        {previews.length > 1 && (
          <div className="flex flex-nowrap sm:flex-wrap gap-1.5 overflow-x-auto no-scrollbar pb-0.5" role="tablist" aria-label={title}>
            {previews.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={idx === active}
                onClick={() => setActive(idx)}
                className="gallery-tab shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg border-2 text-xs font-bold transition-colors cursor-pointer"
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
