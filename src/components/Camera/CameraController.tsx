import { useRef, useEffect } from 'react';
import { CameraControls } from '@react-three/drei';
import { useResumeStore } from '../../store/useResumeStore';

export default function CameraController() {
  const controlsRef = useRef<CameraControls>(null);
  const cameraTarget = useResumeStore((s) => s.cameraTarget);
  const selectedNodeId = useResumeStore((s) => s.selectedNodeId);
  const setSelectedNode = useResumeStore((s) => s.setSelectedNode);
  const setCameraTarget = useResumeStore((s) => s.setCameraTarget);

  // Animate camera to target when a node is selected
  useEffect(() => {
    if (cameraTarget && controlsRef.current) {
      const [x, y, z] = cameraTarget;

      // Move camera to look at target from a nice angle
      controlsRef.current.setLookAt(
        x + 3,      // Camera X (offset to the side)
        y + 2,      // Camera Y (slightly above)
        z + 8,      // Camera Z (in front)
        x,          // Target X
        y,          // Target Y
        z,          // Target Z
        true        // Smooth transition
      );
    }
  }, [cameraTarget]);

  // Reset camera when clicking empty space
  const handleMissedClick = () => {
    if (selectedNodeId) {
      setSelectedNode(null);
      setCameraTarget(null);

      // Return to default position
      controlsRef.current?.setLookAt(0, 0, 25, 0, 0, 0, true);
    }
  };

  return (
    <>
      <CameraControls
        ref={controlsRef}
        minDistance={8}
        maxDistance={50}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI - Math.PI / 6}
        makeDefault
      />

      {/* Invisible plane to catch missed clicks */}
      <mesh
        position={[0, 0, -50]}
        onClick={handleMissedClick}
        visible={false}
      >
        <planeGeometry args={[200, 200]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>
    </>
  );
}
