import { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';
import { useResumeStore } from '../../store/useResumeStore';
import { COLORS } from '../../constants/theme';

export default function LoadingScreen() {
  const { progress, active } = useProgress();
  const [show, setShow] = useState(true);
  const setLoading = useResumeStore((s) => s.setLoading);

  useEffect(() => {
    if (!active && progress === 100) {
      // Delay hide for smooth transition
      const timer = setTimeout(() => {
        setShow(false);
        setLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [active, progress, setLoading]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500"
      style={{
        background: COLORS.background,
        opacity: active ? 1 : 0,
        pointerEvents: active ? 'auto' : 'none',
      }}
    >
      <div className="text-center">
        {/* Logo / Title */}
        <h1 className="text-3xl font-bold mb-8" style={{ color: COLORS.text }}>
          <span style={{ color: COLORS.experience }}>Jason</span> Guo
        </h1>

        {/* Loading spinner */}
        <div className="relative w-16 h-16 mx-auto mb-4">
          <div
            className="absolute inset-0 border-4 border-t-transparent rounded-full animate-spin"
            style={{ borderColor: `${COLORS.experience} transparent transparent transparent` }}
          />
          <div
            className="absolute inset-2 border-4 border-b-transparent rounded-full animate-spin"
            style={{
              borderColor: `transparent transparent ${COLORS.project} transparent`,
              animationDirection: 'reverse',
              animationDuration: '1.5s',
            }}
          />
        </div>

        {/* Progress text */}
        <p className="font-mono text-sm mb-4" style={{ color: COLORS.textMuted }}>
          Loading 3D Resume... {Math.round(progress)}%
        </p>

        {/* Progress bar */}
        <div className="w-48 h-1 rounded-full mx-auto overflow-hidden" style={{ background: 'rgba(0,0,0,0.1)' }}>
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${COLORS.experience}, ${COLORS.project})`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
