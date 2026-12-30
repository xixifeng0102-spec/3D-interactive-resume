import { COLORS } from '../../constants/theme';

export default function SpaceBackground() {
  return (
    <>
      {/* Cyberpunk grid floor */}
      <gridHelper args={[100, 50, '#00f0ff', '#1a1a3e']} position={[0, -10, 0]} />

      {/* Fog for depth */}
      <fog attach="fog" args={[COLORS.background, 20, 80]} />
    </>
  );
}
