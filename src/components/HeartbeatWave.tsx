import React, { useEffect, useState } from 'react';

const HeartbeatWave: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none transition-transform duration-1000 ease-out" 
         style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}>
      <svg className="absolute w-[200vw] h-[100vh] left-[-50vw] top-[30%] opacity-90 drop-shadow-[0_0_15px_rgba(56,189,248,0.8)]" viewBox="0 0 2000 200" preserveAspectRatio="none">
        {/* Intense glowing wave */}
        <path
          d="M0 100 L500 100 L550 50 L600 150 L650 30 L700 170 L750 100 L2000 100"
          stroke="url(#heartbeatGradient)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-pulse"
          style={{
            strokeDasharray: '3000',
            strokeDashoffset: '0',
            animation: 'dash 5s linear infinite, pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite'
          }}
        />
        <defs>
          <linearGradient id="heartbeatGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="25%" stopColor="#38bdf8" stopOpacity="1" />
            <stop offset="50%" stopColor="#34d399" stopOpacity="1" />
            <stop offset="75%" stopColor="#38bdf8" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
          </linearGradient>
        </defs>
      </svg>
      <style>
        {`
          @keyframes dash {
            from { stroke-dashoffset: 3000; }
            to { stroke-dashoffset: 0; }
          }
        `}
      </style>
    </div>
  );
};

export default HeartbeatWave;
