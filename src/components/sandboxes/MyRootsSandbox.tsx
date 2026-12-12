import { GitBranch } from 'lucide-react';
import { useMemo, useState } from 'react';
import { usePreferences } from '../../context/PreferencesContext';
import { cn } from '../../lib/utils';

type TreeNodeId = 'G0' | 'P1' | 'P2' | 'C1' | 'C2';

interface TreeNode {
  id: TreeNodeId;
  label: string;
  parent: TreeNodeId | null;
  x: number;
  y: number;
}

const TREE_NODES: readonly TreeNode[] = [
  { id: 'G0', label: 'A. Root', parent: null, x: 150, y: 26 },
  { id: 'P1', label: 'Nadia', parent: 'G0', x: 82, y: 78 },
  { id: 'P2', label: 'Tariq', parent: 'G0', x: 218, y: 78 },
  { id: 'C1', label: 'Zayd', parent: 'P1', x: 54, y: 132 },
  { id: 'C2', label: 'Hana', parent: 'P2', x: 246, y: 132 },
] as const;

const NODE_MAP: Record<TreeNodeId, TreeNode> = {
  G0: TREE_NODES[0],
  P1: TREE_NODES[1],
  P2: TREE_NODES[2],
  C1: TREE_NODES[3],
  C2: TREE_NODES[4],
};

function getAncestors(id: TreeNodeId): TreeNodeId[] {
  const path: TreeNodeId[] = [];
  let current: TreeNodeId | null = id;
  while (current !== null) {
    path.push(current);
    current = NODE_MAP[current].parent;
  }
  return path;
}

interface KinshipResult {
  lca: TreeNodeId;
  degree: number;
  label: string;
  highlightedEdges: Set<string>;
}

function computeKinship(a: TreeNodeId, b: TreeNodeId): KinshipResult {
  const pathA = getAncestors(a);
  const pathB = getAncestors(b);
  const setB = new Set(pathB);

  const lca = pathA.find((nodeId) => setB.has(nodeId)) ?? 'G0';
  const distA = pathA.indexOf(lca);
  const distB = pathB.indexOf(lca);
  const degree = distA + distB;

  const highlightedEdges = new Set<string>();
  for (let i = 0; i < distA; i++) {
    highlightedEdges.add(`${pathA[i + 1]}->${pathA[i]}`);
  }
  for (let i = 0; i < distB; i++) {
    highlightedEdges.add(`${pathB[i + 1]}->${pathB[i]}`);
  }

  let label = 'Lineal Kin';
  if (distA === 0 && distB === 0) {
    label = 'Self · Degree 0';
  } else if (distA === 0 || distB === 0) {
    label =
      degree === 1
        ? 'Parent–Child · Degree 1'
        : 'Grandparent–Grandchild · Degree 2';
  } else if (distA === 1 && distB === 1) {
    label = 'Siblings · Degree 2';
  } else if (distA === 2 && distB === 2) {
    label = 'First Cousins · Degree 4';
  } else {
    label = `Avuncular (Uncle/Aunt) · Degree ${degree}`;
  }

  return { lca, degree, label, highlightedEdges };
}

export function MyRootsSandbox() {
  const { calmMode } = usePreferences();
  const [selectedPair, setSelectedPair] = useState<[TreeNodeId, TreeNodeId]>([
    'C1',
    'C2',
  ]);

  const kinship = useMemo(
    () => computeKinship(selectedPair[0], selectedPair[1]),
    [selectedPair]
  );

  const handleSelectNode = (id: TreeNodeId) => {
    setSelectedPair((prev) => {
      if (prev[0] === id || prev[1] === id) return prev;
      return [prev[1], id];
    });
  };

  return (
    <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-hairline bg-canvas/75 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          <GitBranch className="h-3 w-3 text-accent" aria-hidden="true" />
          <span>Click any 2 nodes · LCA</span>
        </span>
        <span className="font-mono text-[10px] text-accent">
          LCA: {NODE_MAP[kinship.lca].label}
        </span>
      </div>

      <div className="rounded-xl border border-hairline bg-surface p-2">
        <svg
          viewBox="0 0 300 156"
          role="img"
          aria-label="Interactive 5-node directed genealogy multigraph"
          className="h-36 w-full select-none"
        >
          {TREE_NODES.map((node) => {
            if (!node.parent) return null;
            const parent = NODE_MAP[node.parent];
            const edgeKey = `${parent.id}->${node.id}`;
            const isHighlighted = kinship.highlightedEdges.has(edgeKey);

            return (
              <line
                key={edgeKey}
                x1={parent.x}
                y1={parent.y}
                x2={node.x}
                y2={node.y}
                stroke={
                  isHighlighted
                    ? 'var(--accent-safety)'
                    : 'var(--border-strong)'
                }
                strokeWidth={isHighlighted ? 2 : 1.1}
                strokeOpacity={isHighlighted ? 1 : 0.45}
                className={
                  calmMode ? undefined : 'transition-opacity duration-150'
                }
              />
            );
          })}

          {TREE_NODES.map((node) => {
            const isEndpoint =
              selectedPair[0] === node.id || selectedPair[1] === node.id;
            const isLca = kinship.lca === node.id;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Select ${node.label} for kinship calculation`}
                onClick={() => handleSelectNode(node.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleSelectNode(node.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={node.x - 34}
                  y={node.y - 13}
                  width={68}
                  height={26}
                  rx={13}
                  fill={
                    isEndpoint
                      ? 'var(--accent-safety-soft)'
                      : 'var(--bg-canvas)'
                  }
                  stroke={
                    isEndpoint || isLca
                      ? 'var(--accent-safety)'
                      : 'var(--border-strong)'
                  }
                  strokeWidth={isEndpoint || isLca ? 1.6 : 1}
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className={cn(
                    'font-mono text-[10px]',
                    isEndpoint || isLca
                      ? 'fill-accent font-medium'
                      : 'fill-ink'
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
        <span className="truncate text-ink/90">{kinship.label}</span>
        <span className="shrink-0 text-muted">
          {NODE_MAP[selectedPair[0]].label} ↔ {NODE_MAP[selectedPair[1]].label}
        </span>
      </div>
    </div>
  );
}
