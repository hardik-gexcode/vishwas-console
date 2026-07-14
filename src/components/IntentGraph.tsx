import type { IntentEdge, IntentNode } from "../types";

interface IntentGraphProps {
  nodes: IntentNode[];
  edges: IntentEdge[];
  matchPct: number;
}

export default function IntentGraph({ nodes, edges, matchPct }: IntentGraphProps) {
  const width = 340;
  const height = 120;
  const padding = 40;
  const step = nodes.length > 1 ? (width - padding * 2) / (nodes.length - 1) : 0;
  const positions = nodes.map((_, i) => ({
    x: padding + i * step,
    y: 46 + (i % 2 === 0 ? 0 : 0),
  }));

  return (
    <div>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {edges.map((e, i) => {
          const fromIdx = nodes.findIndex((n) => n.id === e.from);
          const toIdx = nodes.findIndex((n) => n.id === e.to);
          if (fromIdx < 0 || toIdx < 0) return null;
          const p1 = positions[fromIdx];
          const p2 = positions[toIdx];
          return (
            <line
              key={i}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={e.risky ? "#D64545" : "#4A8A96"}
              strokeWidth={2}
              markerEnd="url(#arrow)"
            />
          );
        })}
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0,0 L8,4 L0,8 Z" fill="#4A8A96" />
          </marker>
        </defs>
        {nodes.map((n, i) => (
          <g key={n.id}>
            <circle
              cx={positions[i].x}
              cy={positions[i].y}
              r={16}
              fill="#0F2E36"
              stroke={n.risky ? "#D64545" : "#215868"}
              strokeWidth={2.2}
            />
            <text
              x={positions[i].x}
              y={positions[i].y + 32}
              textAnchor="middle"
              fontSize="9"
              fill={n.risky ? "#D64545" : "#B7D6DC"}
              fontWeight={n.risky ? 700 : 400}
            >
              {n.label.length > 10 ? n.label.slice(0, 9) + "\u2026" : n.label}
            </text>
          </g>
        ))}
      </svg>
      <p className={`text-xs font-semibold ${matchPct >= 70 ? "text-red-400" : "text-white/50"}`}>
        Match: {matchPct}% vs. known escalation templates {matchPct >= 70 ? "\u2014 flagged" : ""}
      </p>
    </div>
  );
}
