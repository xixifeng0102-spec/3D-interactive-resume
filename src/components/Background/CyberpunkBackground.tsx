export default function CyberpunkBackground() {
  const fullScreen = {
    position: 'absolute' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  };

  return (
    <div style={{ ...fullScreen, position: 'fixed', zIndex: -10 }}>
      {/* Dark gradient */}
      <div style={{
        ...fullScreen,
        background: 'linear-gradient(to bottom right, #0a0e27, #1a1a3e, #0a0e27)',
      }} />

      {/* Cyberpunk grid overlay */}
      <div style={{
        ...fullScreen,
        opacity: 0.1,
        backgroundImage: `
          linear-gradient(0deg, transparent 24%, rgba(0,240,255,0.3) 25%, transparent 26%),
          linear-gradient(90deg, transparent 24%, rgba(0,240,255,0.3) 25%, transparent 26%)
        `,
        backgroundSize: '50px 50px',
      }} />

      {/* Radial glow at center */}
      <div style={{
        ...fullScreen,
        background: 'radial-gradient(circle at center, rgba(0,240,255,0.05) 0%, transparent 70%)',
      }} />
    </div>
  );
}
