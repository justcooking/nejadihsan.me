import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

interface IdeaNode {
  id: string;
  label: string;
  x: number;
  y: number;
  confidence: string;
  related: readonly string[];
}

const IDEA_NODES: readonly IdeaNode[] = [
  {
    id: 'vault',
    label: 'Local Vault',
    x: 68,
    y: 40,
    confidence: '0.96',
    related: ['rls', 'fuzzy'],
  },
  {
    id: 'rls',
    label: 'RLS Policy',
    x: 232,
    y: 36,
    confidence: '0.93',
    related: ['vault', 'agent'],
  },
  {
    id: 'fuzzy',
    label: 'Fuzzy Recall',
    x: 78,
    y: 118,
    confidence: '0.91',
    related: ['vault', 'agent'],
  },
  {
    id: 'agent',
    label: 'Gemini Edge',
    x: 226,
    y: 114,
    confidence: '0.95',
    related: ['rls', 'fuzzy'],
  },
] as const;

const EDGES: readonly [string, string][] = [
  ['vault', 'rls'],
  ['vault', 'fuzzy'],
  ['rls', 'agent'],
  ['fuzzy', 'agent'],
  ['vault', 'agent'],
] as const;

export function IdeaMineSandbox() {
  const { calmMode } = usePreferences();
  const [activeId, setActiveId] = useState<string>('vault');

  const activeNode =
    IDEA_NODES.find((node) => node.id === activeId) ?? IDEA_NODES[0];

  return (
    <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-hairline bg-canvas/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          Semantic Idea Graph
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">
          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
          <span>{activeNode.confidence} match</span>
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-surface p-2">
        <svg
          viewBox="0 0 300 156"
          role="img"
          aria-label="Interactive 4-node semantic idea graph"
          className="h-36 w-full select-none"
        >
          {EDGES.map(([fromId, toId]) => {
            const from = IDEA_NODES.find((n) => n.id === fromId);
            const to = IDEA_NODES.find((n) => n.id === toId);
            if (!from || !to) return null;

            const isIlluminated =
              activeId === fromId || activeId === toId;

            return (
              <line
                key={`${fromId}-${toId}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={
                  isIlluminated
                    ? 'var(--accent-safety)'
                    : 'var(--border-strong)'
                }
                strokeWidth={isIlluminated ? 1.8 : 1}
                strokeOpacity={isIlluminated ? 0.9 : 0.45}
                className={
                  calmMode ? undefined : 'transition-opacity duration-150'
                }
              />
            );
          })}

          {IDEA_NODES.map((node) => {
            const isSelected = node.id === activeId;
            const isConnected = activeNode.related.includes(node.id);

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label} node`}
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => {
                  if (!calmMode) setActiveId(node.id);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActiveId(node.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={node.x - 46}
                  y={node.y - 14}
                  width={92}
                  height={28}
                  rx={14}
                  fill={
                    isSelected
                      ? 'var(--accent-safety-soft)'
                      : 'var(--bg-canvas)'
                  }
                  stroke={
                    isSelected || isConnected
                      ? 'var(--accent-safety)'
                      : 'var(--border-strong)'
                  }
                  strokeWidth={isSelected ? 1.5 : 1}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className={cn(
                    'font-mono text-[10px]',
                    isSelected ? 'fill-accent font-medium' : 'fill-ink'
                  )}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-hairline pt-2.5 font-mono text-[10px]">
        <span className="truncate text-muted">
          Edge Function + Local Fuzzy Recall
        </span>
        <span className="shrink-0 text-accent">{activeNode.label}</span>
      </div>
    </div>
  );
}
