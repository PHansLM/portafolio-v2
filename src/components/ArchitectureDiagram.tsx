import { useState } from 'react';
import { ArrowRight, Check, Cpu, Database, Globe, ShieldCheck } from 'lucide-react';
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

  return (
    <div className="rounded-2xl border-2 border-[#e2e8f0] bg-white overflow-hidden shadow-xs">
      <div className="px-5 py-3.5 border-b-2 border-[#e2e8f0] bg-[#000000] text-white flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-code text-[11px] font-bold uppercase tracking-widest text-[#f97316]">
          {caption}
        </span>
        <span className="font-mono-code text-[11px] text-slate-300">
          {locale === 'es' ? 'Haz clic en un nodo para inspeccionar' : 'Click any node to inspect'}
        </span>
      </div>

      <div className="p-5 sm:p-6 bg-[#f8fafc]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {nodes.map((node, index) => {
            const isSelected = node.id === selected.id;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                style={{
                  backgroundColor: isSelected ? '#000000' : '#ffffff',
                  borderColor: isSelected ? '#000000' : '#cbd5e1',
                  color: isSelected ? '#ffffff' : '#09090b',
                  boxShadow: isSelected ? '0 14px 30px -10px rgba(0,0,0,0.28)' : 'none',
                }}
                className="arch-node text-left rounded-xl p-4 border-2 hover:border-black transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    style={{ color: isSelected ? '#f97316' : '#475569' }}
                    className="inline-flex items-center gap-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider"
                  >
                    <LayerIcon layer={node.layer} />
                    <span>{LAYER_LABELS[locale][node.layer]}</span>
                  </span>
                  <span
                    style={{ color: isSelected ? '#94a3b8' : '#64748b' }}
                    className="font-mono-code text-[10px] font-bold"
                  >
                    {`0${index + 1}`}
                  </span>
                </div>
                <div className="font-black text-sm tracking-tight">{node.label}</div>
                <div
                  style={{ color: isSelected ? '#cbd5e1' : '#475569' }}
                  className="font-mono-code text-[11px] mt-0.5"
                >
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
                  style={{
                    borderColor: active ? '#ea580c' : '#cbd5e1',
                    backgroundColor: active ? '#fff7ed' : '#ffffff',
                    color: active ? '#09090b' : '#64748b',
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono-code font-semibold transition-colors"
                >
                  <span>{fromNode?.label}</span>
                  <ArrowRight className="w-3 h-3 text-[#ea580c]" />
                  <span>{toNode?.label}</span>
                  <span className="opacity-75">{`(${edge.label})`}</span>
                </span>
              );
            })}
          </div>
        )}

        <div className="mt-5 rounded-xl border-2 border-[#e2e8f0] bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#e2e8f0]">
            <div>
              <div className="font-mono-code text-[10px] font-bold uppercase tracking-widest text-[#ea580c]">
                {LAYER_LABELS[locale][selected.layer]}
              </div>
              <h4 className="text-base font-black text-[#000000] mt-0.5">
                <span>{selected.label}</span>{' '}
                <span className="font-mono-code text-xs font-semibold text-[#475569]">
                  {`· ${selected.sublabel}`}
                </span>
              </h4>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {selected.tech.map((item) => (
                <span
                  key={item}
                  className="font-mono-code text-[10.5px] font-semibold px-2.5 py-0.5 rounded-md bg-[#0f172a] text-white"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-[#1e293b]">{selected.summary}</p>

          <ul className="mt-4 grid gap-2">
            {selected.decisions.map((decision) => (
              <li key={decision} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0f172a] font-medium">
                <Check className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5 stroke-[2.5]" />
                <span>{decision}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
