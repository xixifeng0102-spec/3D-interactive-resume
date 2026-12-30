import { useResumeStore } from '../../store/useResumeStore';
import { getNodePosition } from '../../data/resume-data';
import { CONNECTION_COLORS } from '../../constants/theme';
import type { Connection, ResumeNode } from '../../types';

interface SVGConnectionsProps {
  connections: Connection[];
  nodes: ResumeNode[];
  transform: (position: { x: number; y: number; z: number }) => {
    left: number;
    top: number;
  };
}

export default function SVGConnections({ connections, nodes, transform }: SVGConnectionsProps) {
  const hoveredNodeId = useResumeStore((s) => s.hoveredNodeId);

  const nodePositionMap = new Map(
    nodes.map(node => [node.id, transform(getNodePosition(node))])
  );

  return (
    <svg className="absolute inset-0 pointer-events-none z-10">
      {connections.map((conn, i) => {
        const from = nodePositionMap.get(conn.from);
        const to = nodePositionMap.get(conn.to);
        if (!from || !to) return null;

        const isHighlighted = hoveredNodeId === conn.from || hoveredNodeId === conn.to;

        // Quadratic bezier curve
        const midX = (from.left + to.left) / 2;
        const midY = (from.top + to.top) / 2 - 50;
        const pathData = `M ${from.left} ${from.top} Q ${midX} ${midY} ${to.left} ${to.top}`;

        return (
          <path
            key={i}
            d={pathData}
            stroke={CONNECTION_COLORS[conn.type]}
            strokeWidth={conn.strength * 2}
            strokeDasharray={conn.type === 'learned' ? '5,5' : 'none'}
            opacity={isHighlighted ? 0.9 : 0.25}
            fill="none"
            className="transition-opacity duration-300"
          />
        );
      })}
    </svg>
  );
}
