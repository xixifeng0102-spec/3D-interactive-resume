import NodeGroup from './NodeGroup';
import { resumeData } from '../../data/resume-data';

export default function AllNodes() {
  return (
    <group name="nodes">
      {resumeData.nodes.map((node) => (
        <NodeGroup key={node.id} node={node} />
      ))}
    </group>
  );
}
