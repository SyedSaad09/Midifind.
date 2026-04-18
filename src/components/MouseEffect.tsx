import { useEffect, useState } from 'react';

export default function MouseEffect() {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Intense Ambient Glow Following Cursor */}
      <div 
        className="pointer-events-none fixed inset-0 z-[100] mix-blend-screen transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at ${position.x}px ${position.y}px, rgba(34, 211, 238, 0.12), transparent 40%)`
        }}
      />
    </>
  );
}
