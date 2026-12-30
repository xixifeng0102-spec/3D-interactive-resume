import { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';
import { useResumeStore } from '../../store/useResumeStore';
import { getNodeColor } from '../../constants/theme';
import type { ResumeNode } from '../../types';

interface NodeCardProps {
  node: ResumeNode;
  position: { left: number; top: number; depth: number };
}

export default function NodeCard({ node, position }: NodeCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const setHoveredNode = useResumeStore((s) => s.setHoveredNode);
  const setSelectedNode = useResumeStore((s) => s.setSelectedNode);
  const showTooltip = useResumeStore((s) => s.showTooltip);
  const hideTooltip = useResumeStore((s) => s.hideTooltip);

  // 3D tilt effect
  useEffect(() => {
    if (cardRef.current) {
      VanillaTilt.init(cardRef.current, {
        max: 15,
        speed: 400,
        glare: true,
        'max-glare': 0.3,
      });
    }
    return () => {
      if (cardRef.current && (cardRef.current as any).vanillaTilt) {
        (cardRef.current as any).vanillaTilt.destroy();
      }
    };
  }, []);

  const color = getNodeColor(node.type, node.category);
  const displayName = node.school || node.company || node.name || 'Unknown';

  return (
    <div
      style={{
        position: 'absolute',
        left: position.left,
        top: position.top,
        transform: 'translate(-50%, -50%)',
        zIndex: Math.floor(position.depth * 10) + 100,
        width: 'fit-content',
      }}
    >
      <div
        ref={cardRef}
        className="cursor-pointer transition-all duration-300 hover:scale-110"
        onMouseEnter={(e) => {
          setHoveredNode(node.id);
          showTooltip(node.id, e.clientX, e.clientY);
        }}
        onMouseLeave={() => {
          setHoveredNode(null);
          hideTooltip();
        }}
        onMouseMove={(e) => {
          showTooltip(node.id, e.clientX, e.clientY);
        }}
        onClick={() => setSelectedNode(node.id)}
      >
        <div
          className="backdrop-blur-xl bg-white/10 rounded-xl border-2 shadow-2xl transition-all duration-300 px-4 py-3 min-w-[120px]"
          style={{
            borderColor: `${color}80`,
            boxShadow: `0 0 20px ${color}40, 0 20px 40px rgba(0,0,0,0.5)`,
          }}
        >
          <div
            className="text-xs uppercase font-bold mb-1"
            style={{ color }}
          >
            {node.type}
          </div>
          <div className="text-white font-semibold text-sm">
            {displayName}
          </div>
        </div>
      </div>
    </div>
  );
}
