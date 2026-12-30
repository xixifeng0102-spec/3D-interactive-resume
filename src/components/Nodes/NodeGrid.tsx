import NodeCard from './NodeCard';
import { getNodePosition } from '../../data/resume-data';
import type { ResumeNode } from '../../types';

interface NodeGridProps {
  nodes: ResumeNode[];
  transform: (position: { x: number; y: number; z: number }) => {
    left: number;
    top: number;
    depth: number;
  };
}

export default function NodeGrid({ nodes, transform }: NodeGridProps) {
  return (
    <div className="absolute inset-0 z-20">
      {nodes.map((node) => {
        const position3D = getNodePosition(node);
        const position2D = transform(position3D);

        return (
          <NodeCard
            key={node.id}
            node={node}
            position={position2D}
          />
        );
      })}
    </div>
  );
}
