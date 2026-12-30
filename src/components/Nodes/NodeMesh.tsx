import { useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useResumeStore } from '../../store/useResumeStore';
import { NODE_SIZES, getNodeColor } from '../../constants/theme';
import type { NodeType, SkillCategory } from '../../types';

interface NodeMeshProps {
  id: string;
  type: NodeType;
  position: [number, number, number];
  category?: SkillCategory;
  importance?: number;
}

export default function NodeMesh({ id, type, position, category, importance = 0.5 }: NodeMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const setHoveredNode = useResumeStore((s) => s.setHoveredNode);
  const setSelectedNode = useResumeStore((s) => s.setSelectedNode);
  const setCameraTarget = useResumeStore((s) => s.setCameraTarget);
  const showTooltip = useResumeStore((s) => s.showTooltip);
  const hideTooltip = useResumeStore((s) => s.hideTooltip);

  // Scale based on type and importance
  const baseSize = NODE_SIZES[type];
  const size = baseSize * (0.8 + importance * 0.4);
  const color = getNodeColor(type, category);

  // Animate scale on hover (no rotation)
  useFrame((_, delta) => {
    if (!meshRef.current) return;

    // Smooth scale transition on hover
    const targetScale = hovered ? 1.2 : 1.0;
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 10
    );
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    setHoveredNode(id);
    document.body.style.cursor = 'pointer';
    showTooltip(id, e.nativeEvent.clientX, e.nativeEvent.clientY);
  };

  const handlePointerOut = () => {
    setHovered(false);
    setHoveredNode(null);
    document.body.style.cursor = 'auto';
    hideTooltip();
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    if (hovered) {
      showTooltip(id, e.nativeEvent.clientX, e.nativeEvent.clientY);
    }
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    setSelectedNode(id);
    setCameraTarget(position);
  };

  return (
    <mesh
      ref={meshRef}
      position={position}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
    >
      {/* Box geometry for 2.5D look */}
      <boxGeometry args={[size * 2, size * 1.2, size * 0.3]} />

      {/* Neon glow material - much brighter for cyberpunk effect */}
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={hovered ? 1.5 : 0.8}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}
