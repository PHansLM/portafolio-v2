import { useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, Database, Globe, ShieldCheck } from 'lucide-react';
import type { ArchitectureEdge, ArchitectureNode, Locale } from '../data/portfolio';

interface Props {
  caption: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  locale: Locale;
}

const LAYER_LABELS: Record<Locale, Record<ArchitectureNode['layer'], string>> = {
  es: {
    client: 'Cliente / UI',
    service: 'Servicio / Motor',
    data: 'Datos / Storage',
    ops: 'Automatización / Auth',
  },
  en: {
    client: 'Client / UI',
    service: 'Service / Engine',
    data: 'Data / Storage',
    ops: 'Automation / Auth',
  },
};

function LayerIcon({ layer }: { layer: ArchitectureNode['layer'] }) {
  switch (layer) {
    case 'client':
      return <Globe className="w-4 h-4" />;
    case 'data':
      return <Database className="w-4 h-4" />;
    case 'ops':
      return <ShieldCheck className="w-4 h-4" />;
    default:
      return <Cpu className="w-4 h-4" />;
  }
}

export default function ArchitectureDiagram({ caption, nodes, edges, locale }: Props) {
  const [selectedId, setSelectedId] = useState<string>(nodes[1]?.id || nodes[0]?.id || '');
  const selected = nodes.find((node) => node.id === selectedId) || nodes[0];

  if (!selected) return null;

  const connectedEdges = edges.filter((edge) => edge.from === selected.id || edge.to === selected.id);

  return (
    <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] overflow-hidden">
      <div className="px-5 py-3.5 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-soft)]">
        <span className="font-mono-code text-[11px] uppercase tracking-widest text-[var(--accent)]">
          {caption}
        </span>
        <span className="text-[11px] text-[var(--subtle)]">
          {locale === 'es' ? 'Selecciona un nodo para inspeccionarlo' : 'Select any node to inspect'}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {nodes.map((node, index) => {
            const isSelected = node.id === selected.id;
            const isConnected = connectedEdges.some((e) => e.from === node.id || e.to === node.id);

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={`arch-node text-left rounded-xl p-4 border transition-all cursor-pointer relative ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_0_0_1px_var(--accent-border)]'
                    : isConnected
                      ? 'border-[var(--line-strong)] bg-[var(--surface-raised)] hover:border-[var(--accent-border)]'
                      : 'border-[var(--line)] bg-[var(--bg-soft)] hover:border-[var(--line-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider ${
                      isSelected ? 'text-[var(--accent)]' : 'text-[var(--subtle)]'
                    }`}
                  >
                    <LayerIcon layer={node.layer} />
                    {LAYER_LABELS[locale][node.layer]}
                  </span>
                  <span className="font-mono-code text-[10px] text-[var(--subtle)]">
                    0{index + 1}
                  </span>
                </div>
                <div className="font-semibold text-sm text-[var(--text)]">{node.label}</div>
                <div className="font-mono-code text-[11px] text-[var(--muted)] mt-0.5">
                  {node.sublabel}
                </div>
              </button>
            );
          })}
        </div>

        {edges.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
            {edges.map((edge) => {
              const fromNode = nodes.find((n) => n.id === edge.from);
              const toNode = nodes.find((n) => n.id === edge.to);
              const active = edge.from === selected.id || edge.to === selected.id;
              return (
                <span
                  key={`${edge.from}-${edge.to}`}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono-code transition-colors ${
                    active
                      ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text)]'
                      : 'border-[var(--line)] text-[var(--subtle)]'
                  }`}
                >
                  <span>{fromNode?.label}</span>
                  <ArrowRight className="w-3 h-3 text-[var(--accent)]" />
                  <span>{toNode?.label}</span>
                  <span className="opacity-70">({edge.label})</span>
                </span>
              );
            })}
          </div>
        )}

        <div className="mt-5 rounded-xl border border-[var(--line)] bg-[var(--code-bg)] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[var(--line)]">
            <div>
              <div className="font-mono-code text-[10px] uppercase tracking-widest text-[var(--accent)]">
                {LAYER_LABELS[locale][selected.layer]}
              </div>
              <h4 className="text-base font-semibold text-[var(--text)] mt-0.5">
                {selected.label}{' '}
                <span className="font-mono-code text-xs font-normal text-[var(--muted)]">
                  · {selected.sublabel}
                </span>
              </h4>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selected.tech.map((item) => (
                <span
                  key={item}
                  className="font-mono-code text-[10px] px-2 py-1 rounded-md border border-[var(--line)] text-[var(--muted)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-[var(--muted)]">{selected.summary}</p>

          <ul className="mt-4 grid gap-2">
            {selected.decisions.map((decision) => (
              <li key={decision} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{decision}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
