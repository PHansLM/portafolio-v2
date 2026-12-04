import { useState } from 'react';
import { Check, Copy, Lock, Terminal, Unlock } from 'lucide-react';
import type { ApiEndpointSpec, Locale } from '../data/portfolio';

interface Props {
  endpoints: ApiEndpointSpec[];
  locale: Locale;
}

const METHOD_STYLES: Record<ApiEndpointSpec['method'], string> = {
  GET: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  POST: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  PUT: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  PATCH: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
  DELETE: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
};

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
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
      <div className="px-5 py-3.5 border-b border-[var(--line)] bg-[var(--bg-soft)] flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-widest text-[var(--accent)]">
          <Terminal className="w-3.5 h-3.5" />
          <span>OpenAPI / Swagger · AtrevidaBack</span>
        </div>
        <span className="font-mono-code text-[11px] text-[var(--subtle)]">
          Go + Gin · PostgreSQL
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--line)] divide-y divide-[var(--line)]"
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
                className={`openapi-tab w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex flex-col gap-1.5 ${
                  active ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--soft-fill)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      data-method={ep.method}
                      className={`http-badge font-mono-code text-[10px] font-bold px-2 py-0.5 rounded border ${METHOD_STYLES[ep.method]}`}
                    >
                      {ep.method}
                    </span>
                    <span className="font-mono-code text-xs text-[var(--text)] truncate">
                      {ep.path}
                    </span>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 font-mono-code text-[10px] shrink-0 ${
                      ep.auth === 'admin_sys' ? 'text-[var(--accent)]' : 'text-[var(--subtle)]'
                    }`}
                  >
                    {ep.auth === 'admin_sys' ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    {ep.auth}
                  </span>
                </div>
                <p className="text-xs text-[var(--muted)] line-clamp-2">{ep.summary}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 p-5 flex flex-col gap-4 bg-[var(--code-bg)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                key={current.method}
                data-method={current.method}
                className={`http-badge font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded border ${METHOD_STYLES[current.method]}`}
              >
                {current.method}
              </span>
              <code className="font-mono-code text-xs sm:text-sm text-[var(--text)]">
                {current.path}
              </code>
            </div>
            <span className="font-mono-code text-[11px] px-2 py-0.5 rounded border border-[var(--line)] text-[var(--muted)]">
              HTTP {current.responseStatus}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed">{current.summary}</p>

          {current.queryOrBody && (
            <div>
              <div className="font-mono-code text-[10px] uppercase tracking-widest text-[var(--subtle)] mb-1.5">
                {current.method === 'GET'
                  ? locale === 'es'
                    ? 'Query params'
                    : 'Query params'
                  : 'Request payload'}
              </div>
              <pre className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5 text-[11.5px] font-mono-code text-[var(--text)] overflow-x-auto leading-relaxed">
                <code>{current.queryOrBody}</code>
              </pre>
            </div>
          )}

          <div>
            <div className="font-mono-code text-[10px] uppercase tracking-widest text-[var(--subtle)] mb-1.5">
              {locale === 'es' ? 'Respuesta ejemplo (JSON)' : 'Sample response (JSON)'}
            </div>
            <pre className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5 text-[11.5px] font-mono-code text-[var(--text)] overflow-x-auto leading-relaxed">
              <code>{current.responseExample}</code>
            </pre>
          </div>

          <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs text-[var(--text)]">
            <strong className="text-[var(--accent)]">
              {locale === 'es' ? 'Nota de ingeniería: ' : 'Engineering note: '}
            </strong>
            {current.engineeringNote}
          </div>

          <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between gap-3">
            <code className="font-mono-code text-[11px] text-[var(--subtle)] truncate">
              {current.curlExample}
            </code>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line-strong)] bg-[var(--surface)] text-[11px] font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (locale === 'es' ? 'Copiado' : 'Copied') : 'curl'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
