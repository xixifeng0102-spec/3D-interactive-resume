import { Environment } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import * as THREE from 'three';
import SpaceBackground from './Background/SpaceBackground';
import AllNodes from './Nodes/AllNodes';
import AllConnections from './Connections/AllConnections';
import CameraController from './Camera/CameraController';
import { COLORS } from '../constants/theme';

export default function Scene() {
  const { scene } = useThree();

  // Set background color
  useEffect(() => {
    scene.background = new THREE.Color(COLORS.background);
  }, [scene]);

  return (
    <>
      {/* Lighting - cyberpunk style */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[0, 0, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[10, 10, 5]} intensity={0.5} color="#00f0ff" />
      <pointLight position={[-10, -10, 5]} intensity={0.5} color="#ff006e" />

      {/* Environment for glass reflections */}
      <Environment preset="night" background={false} />

      {/* Background */}
      <SpaceBackground />

      {/* Main content - connections first (behind nodes) */}
      <AllConnections />
      <AllNodes />

      {/* Camera controls */}
      <CameraController />
    </>
  );
}
