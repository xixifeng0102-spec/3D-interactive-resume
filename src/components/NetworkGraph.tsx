import { useState, useEffect, useCallback, useRef } from 'react';
import { resumeData } from '../data/resume-data';
import NodeGrid from './Nodes/NodeGrid';
import SVGConnections from './Connections/SVGConnections';

export default function NetworkGraph() {
  const [dimensions, setDimensions] = useState({ width: 1600, height: 900 });
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Set initial dimensions
    setDimensions({ width: window.innerWidth, height: window.innerHeight });

    // Update on resize
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle all mouse/touch events with native DOM listeners
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Wheel zoom
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = -e.deltaY * 0.001;
      const newScale = Math.min(Math.max(0.5, scale + delta), 2);
      setScale(newScale);
    };

    // Mouse drag
    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isCard = target.closest('.cursor-pointer');
      if (isCard) return;

      setIsDragging(true);
      dragStart.current = {
        x: e.clientX - offset.x,
        y: e.clientY - offset.y,
      };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const newOffset = {
        x: e.clientX - dragStart.current.x,
        y: e.clientY - dragStart.current.y,
      };
      setOffset(newOffset);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [scale, offset, isDragging]);

  const transform3Dto2D = useCallback((position: { x: number; y: number; z: number }) => {
    // Data range: x from -5 to 5, y from -7 to 5
    // Map to screen with padding
    const padding = 100;
    const dataRangeX = 10; // -5 to 5
    const dataRangeY = 12; // -7 to 5

    const scaleX = (dimensions.width - padding * 2) / dataRangeX;
    const scaleY = (dimensions.height - padding * 2) / dataRangeY;
    const baseScale = Math.min(scaleX, scaleY); // Use uniform scale

    const centerX = dimensions.width / 2;
    const centerY = dimensions.height / 2;

    return {
      left: centerX + position.x * baseScale * scale + offset.x,
      top: centerY - position.y * baseScale * scale + offset.y, // Invert Y axis
      depth: position.z, // Use for z-index or parallax
    };
  }, [dimensions, offset, scale]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-hidden"
      style={{
        cursor: isDragging ? 'grabbing' : 'grab',
        touchAction: 'none', // Prevent default touch behaviors
      }}
    >
      {/* SVG layer behind nodes */}
      <SVGConnections
        connections={resumeData.connections}
        nodes={resumeData.nodes}
        transform={transform3Dto2D}
      />

      {/* Node cards on top */}
      <NodeGrid
        nodes={resumeData.nodes}
        transform={transform3Dto2D}
      />
    </div>
  );
}
