import { useState } from 'react';
import { Check, Copy, Lock, Terminal, Unlock } from 'lucide-react';
import type { ApiEndpointSpec, Locale } from '../data/portfolio';

interface Props {
  endpoints: ApiEndpointSpec[];
  locale: Locale;
}

export default function OpenApiInspector({ endpoints, locale }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const current = endpoints[activeIndex] || endpoints[0];
  if (!current) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(current.curlExample);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-2xl border-2 border-[#e2e8f0] bg-white overflow-hidden shadow-xs">
      <div className="px-5 py-3.5 border-b-2 border-[#e2e8f0] bg-[#000000] text-white flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#f97316]">
          <Terminal className="w-3.5 h-3.5" />
          <span>OpenAPI / Swagger · AtrevidaBack</span>
        </div>
        <span className="font-mono-code text-[11px] text-slate-300">Go + Gin · PostgreSQL</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className="lg:col-span-5 border-b-2 lg:border-b-0 lg:border-r-2 border-[#e2e8f0] bg-[#f8fafc] divide-y divide-[#e2e8f0]"
          role="tablist"
          aria-label="API Endpoints"
        >
          {endpoints.map((ep, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={`${ep.method}-${ep.path}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveIndex(idx);
                  setCopied(false);
                }}
                className="openapi-tab w-full text-left px-4 py-3.5 hover:bg-white transition-colors cursor-pointer flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      data-method={ep.method}
                      className="http-badge font-mono-code text-[10px] font-bold px-2 py-0.5 rounded border"
                    >
                      {ep.method}
                    </span>
                    <span className="font-mono-code text-xs font-bold text-[#09090b] truncate">
                      {ep.path}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-mono-code text-[10px] font-bold shrink-0 ${
                      ep.auth === 'admin_sys' ? 'text-[#ea580c]' : 'text-[#64748b]'
                    }`}
                  >
                    {ep.auth === 'admin_sys' ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    {ep.auth}
                  </span>
                </div>
                <p className="text-xs text-[#475569] line-clamp-2">{ep.summary}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col gap-4 bg-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                key={current.method}
                data-method={current.method}
                className="http-badge font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded border"
              >
                {current.method}
              </span>
              <code className="font-mono-code text-xs sm:text-sm font-bold text-[#000000]">
                {current.path}
              </code>
            </div>
            <span className="font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#0f172a] text-white">
              {`HTTP ${current.responseStatus}`}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#1e293b] leading-relaxed">{current.summary}</p>

          {current.queryOrBody && (
            <div>
              <div className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#64748b] mb-1.5">
                {current.method === 'GET' ? 'Query params' : 'Request payload'}
              </div>
              <pre className="rounded-xl border border-[#1e293b] bg-[#09090b] p-3.5 text-[11.5px] font-mono-code text-slate-100 overflow-x-auto leading-relaxed">
                <code>{current.queryOrBody}</code>
              </pre>
            </div>
          )}

          <div>
            <div className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#64748b] mb-1.5">
              {locale === 'es' ? 'Respuesta ejemplo (JSON)' : 'Sample response (JSON)'}
            </div>
            <pre className="rounded-xl border border-[#1e293b] bg-[#09090b] p-3.5 text-[11.5px] font-mono-code text-slate-100 overflow-x-auto leading-relaxed">
              <code>{current.responseExample}</code>
            </pre>
          </div>

          <div className="rounded-xl border-2 border-[#fed7aa] bg-[#fff7ed] px-4 py-3 text-xs text-[#0f172a]">
            <strong className="text-[#c2410c]">
              {locale === 'es' ? 'Nota de ingeniería: ' : 'Engineering note: '}
            </strong>
            {current.engineeringNote}
          </div>

          <div className="pt-3 border-t border-[#e2e8f0] flex items-center justify-between gap-3">
            <code className="font-mono-code text-[11px] text-[#475569] truncate">
              {current.curlExample}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#000000] text-white text-[11px] font-bold hover:bg-[#ea580c] transition-colors shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (locale === 'es' ? 'Copiado' : 'Copied') : 'Copiar curl'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
