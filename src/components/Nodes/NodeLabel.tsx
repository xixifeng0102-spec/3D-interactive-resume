import { Billboard, Text } from '@react-three/drei';
import { COLORS, NODE_SIZES } from '../../constants/theme';
import type { NodeType } from '../../types';

interface NodeLabelProps {
  title: string;
  type: NodeType;
  position: [number, number, number];
}

export default function NodeLabel({ title, type, position }: NodeLabelProps) {
  // Offset the label above the node based on node size
  // Increase offset for skills to avoid overlap with icons
  const nodeSize = NODE_SIZES[type];
  const offset = type === 'skill' ? nodeSize * 2 + 0.8 : nodeSize + 0.8;

  // Smaller font for skills
  const fontSize = type === 'skill' ? 0.28 : 0.38;

  return (
    <Billboard
      follow={true}
      lockX={false}
      lockY={false}
      lockZ={false}
      position={[position[0], position[1] + offset, position[2]]}
    >
      {/* Semi-transparent background for better readability */}
      <mesh position={[0, 0, -0.01]}>
        <planeGeometry args={[title.length * fontSize * 0.6 + 0.4, fontSize + 0.3]} />
        <meshBasicMaterial
          color={COLORS.background}
          transparent
          opacity={0.7}
        />
      </mesh>

      <Text
        fontSize={fontSize}
        color={COLORS.text}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.015}
        outlineColor="#000000"
        maxWidth={4}
        textAlign="center"
      >
        {title}
      </Text>
    </Billboard>
  );
}
