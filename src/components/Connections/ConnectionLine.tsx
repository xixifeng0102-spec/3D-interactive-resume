import { useMemo } from 'react';
import { QuadraticBezierLine, Line } from '@react-three/drei';
import * as THREE from 'three';
import { useResumeStore } from '../../store/useResumeStore';
import { CONNECTION_COLORS, CONNECTION_LINE_WIDTHS } from '../../constants/theme';
import type { ConnectionType } from '../../types';

interface ConnectionLineProps {
  fromPosition: [number, number, number];
  toPosition: [number, number, number];
  type: ConnectionType;
  fromId: string;
  toId: string;
  strength: number;
}

export default function ConnectionLine({
  fromPosition,
  toPosition,
  type,
  fromId,
  toId,
  strength,
}: ConnectionLineProps) {
  const hoveredNodeId = useResumeStore((s) => s.hoveredNodeId);

  // Check if this connection should be highlighted
  const isHighlighted = hoveredNodeId === fromId || hoveredNodeId === toId;

  const color = CONNECTION_COLORS[type];
  const baseLineWidth = CONNECTION_LINE_WIDTHS[type];
  const lineWidth = baseLineWidth * strength;

  // Calculate midpoint with curve offset
  const midPoint = useMemo(() => {
    const from = new THREE.Vector3(...fromPosition);
    const to = new THREE.Vector3(...toPosition);
    const mid = from.clone().add(to).multiplyScalar(0.5);

    // Add curve height based on distance
    const distance = from.distanceTo(to);
    mid.y += distance * 0.15;

    return mid.toArray() as [number, number, number];
  }, [fromPosition, toPosition]);

  // Base opacity
  const opacity = isHighlighted ? 0.9 : 0.25;

  // Dashed line for "learned" connections
  if (type === 'learned') {
    return (
      <Line
        points={[fromPosition, midPoint, toPosition]}
        color={color}
        lineWidth={lineWidth}
        dashed
        dashSize={0.3}
        gapSize={0.15}
        transparent
        opacity={opacity}
      />
    );
  }

  // Dotted line for "related" connections
  if (type === 'related') {
    return (
      <Line
        points={[fromPosition, midPoint, toPosition]}
        color={color}
        lineWidth={lineWidth}
        dashed
        dashSize={0.1}
        gapSize={0.1}
        transparent
        opacity={opacity}
      />
    );
  }

  // Curved line for "uses" and "deployed_on"
  return (
    <QuadraticBezierLine
      start={fromPosition}
      end={toPosition}
      mid={midPoint}
      color={color}
      lineWidth={lineWidth}
      transparent
      opacity={opacity}
    />
  );
}
