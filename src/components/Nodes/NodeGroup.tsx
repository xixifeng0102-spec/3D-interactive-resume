import NodeMesh from './NodeMesh';
import SkillIconNode from './SkillIconNode';
import NodeLabel from './NodeLabel';
import { getNodePosition, getNodeTitle } from '../../data/resume-data';
import type { ResumeNode } from '../../types';

interface NodeGroupProps {
  node: ResumeNode;
}

export default function NodeGroup({ node }: NodeGroupProps) {
  const position = getNodePosition(node);
  const title = getNodeTitle(node);

  return (
    <group>
      {/* Temporarily use regular NodeMesh for all nodes until icons are ready */}
      <NodeMesh
        id={node.id}
        type={node.type}
        position={position}
        category={node.category}
        importance={node.importance}
      />
      <NodeLabel
        title={title}
        type={node.type}
        position={position}
      />
    </group>
  );
}
