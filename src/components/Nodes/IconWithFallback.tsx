import { Image } from '@react-three/drei';
import { useState } from 'react';

interface IconWithFallbackProps {
  url: string;
  scale: number;
  position: [number, number, number];
}

export default function IconWithFallback({ url, scale, position }: IconWithFallbackProps) {
  const [error, setError] = useState(false);

  if (error) {
    // Fallback: simple white square
    return (
      <mesh position={position}>
        <planeGeometry args={[scale * 0.8, scale * 0.8]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
    );
  }

  return (
    <Image
      url={url}
      scale={scale}
      position={position}
      transparent
      opacity={1}
      toneMapped={false}
      onError={() => setError(true)}
    />
  );
}
