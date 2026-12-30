import { useMemo } from 'react';
import ConnectionLine from './ConnectionLine';
import { resumeData, getNodePosition } from '../../data/resume-data';

export default function AllConnections() {
  // Create a lookup map for nodes by ID
  const nodeMap = useMemo(() => {
    const map = new Map<string, (typeof resumeData.nodes)[number]>();
    resumeData.nodes.forEach((node) => map.set(node.id, node));
    return map;
  }, []);

  return (
    <group name="connections">
      {resumeData.connections.map((connection, index) => {
        const fromNode = nodeMap.get(connection.from);
        const toNode = nodeMap.get(connection.to);

        // Skip if either node doesn't exist
        if (!fromNode || !toNode) return null;

        const fromPosition = getNodePosition(fromNode);
        const toPosition = getNodePosition(toNode);

        return (
          <ConnectionLine
            key={`${connection.from}-${connection.to}-${index}`}
            fromPosition={fromPosition}
            toPosition={toPosition}
            type={connection.type}
            fromId={connection.from}
            toId={connection.to}
            strength={connection.strength}
          />
        );
      })}
    </group>
  );
}
