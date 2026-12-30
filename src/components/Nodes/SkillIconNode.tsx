import { useRef, useState, Suspense } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useResumeStore } from '../../store/useResumeStore';
import { getNodeColor } from '../../constants/theme';
import { getSkillIcon } from '../../constants/skillIcons';
import IconWithFallback from './IconWithFallback';
import type { SkillCategory } from '../../types';

interface SkillIconNodeProps {
  id: string;
  name: string;
  position: [number, number, number];
  category?: SkillCategory;
  importance?: number;
}

export default function SkillIconNode({
  id,
  name,
  position,
  category,
  importance = 0.5
}: SkillIconNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const setHoveredNode = useResumeStore((s) => s.setHoveredNode);
  const setSelectedNode = useResumeStore((s) => s.setSelectedNode);
  const setCameraTarget = useResumeStore((s) => s.setCameraTarget);
  const showTooltip = useResumeStore((s) => s.showTooltip);
  const hideTooltip = useResumeStore((s) => s.hideTooltip);

  const iconUrl = getSkillIcon(name);
  const color = getNodeColor('skill', category);
  const size = 0.6 * (0.8 + importance * 0.4);

  // Animate scale on hover (no rotation)
  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const targetScale = hovered ? 1.2 : 1.0;
    groupRef.current.scale.lerp(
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

  if (iconUrl) {
    // Render 3D icon with glow background
    return (
      <group ref={groupRef} position={position}>
        {/* Glowing background card */}
        <mesh
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onPointerMove={handlePointerMove}
          onClick={handleClick}
        >
          <boxGeometry args={[size * 2.5, size * 2.5, size * 0.2]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 1.2 : 0.6}
            metalness={0.5}
            roughness={0.3}
            transparent
            opacity={0.3}
          />
        </mesh>

        {/* Icon image on top with error boundary */}
        <Suspense fallback={null}>
          <IconWithFallback
            url={iconUrl}
            scale={size * 2}
            position={[0, 0, 0.15]}
          />
        </Suspense>
      </group>
    );
  }

  // Fallback to colored box if no icon
  return (
    <mesh
      ref={groupRef as any}
      position={position}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
    >
      <boxGeometry args={[size * 2, size * 1.2, size * 0.3]} />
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
