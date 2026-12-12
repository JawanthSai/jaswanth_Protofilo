import { useEffect, useState } from 'react';

/**
 * Floating 3D geometric elements & orbital technology rings for the Hero backdrop.
 * Includes gentle pointer parallax on desktop and automatic simplification on mobile.
 */
export default function Floating3DGeometry({ reducedMotion }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setOffset({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [reducedMotion]);

  const parallax = (strength) =>
    reducedMotion
      ? undefined
      : {
          transform: `translate3d(${(offset.x * strength).toFixed(1)}px, ${(offset.y * strength).toFixed(1)}px, 0)`,
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 3D Isometric Glass Cube — Top Right */}
      <div
        className="perspective-800 absolute right-[8%] top-[18%] hidden opacity-65 lg:block"
        style={parallax(-18)}
      >
        <div className="cube-3d">
          <div className="cube-face cube-front" />
          <div className="cube-face cube-back" />
          <div className="cube-face cube-right" />
          <div className="cube-face cube-left" />
          <div className="cube-face cube-top" />
          <div className="cube-face cube-bottom" />
        </div>
      </div>

      {/* Smaller 3D Glass Cube — Bottom Left */}
      <div
        className="perspective-800 absolute bottom-[18%] left-[6%] hidden opacity-50 md:block"
        style={parallax(14)}
      >
        <div className="cube-3d cube-3d-sm">
          <div className="cube-face cube-front" />
          <div className="cube-face cube-back" />
          <div className="cube-face cube-right" />
          <div className="cube-face cube-left" />
          <div className="cube-face cube-top" />
          <div className="cube-face cube-bottom" />
        </div>
      </div>

      {/* Abstract Wireframe Polyhedron SVG — Top Left */}
      <div
        className="animate-float-gentle absolute left-[4%] top-[20%] hidden opacity-35 sm:block"
        style={parallax(12)}
      >
        <svg width="110" height="110" viewBox="0 0 120 120" fill="none">
          <polygon
            points="60,8 108,36 108,84 60,112 12,84 12,36"
            stroke="url(#polyGrad)"
            strokeWidth="1.2"
          />
          <polygon
            points="60,24 94,44 94,76 60,96 26,76 26,44"
            stroke="rgba(139, 92, 246, 0.5)"
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />
          <line x1="60" y1="8" x2="60" y2="112" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="0.8" />
          <line x1="12" y1="36" x2="108" y2="84" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="0.8" />
          <line x1="108" y1="36" x2="12" y2="84" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="0.8" />
          <circle cx="60" cy="60" r="4" fill="#38BDF8" opacity="0.7" />
          <defs>
            <linearGradient id="polyGrad" x1="0" y1="0" x2="120" y2="120">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Horizontal & Vertical Subtle Light Trails */}
      <div className="absolute left-0 right-0 top-[28%] h-px overflow-hidden opacity-45">
        <div
          className="animate-trail-x h-full w-48"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.85), rgba(139, 92, 246, 0.65), transparent)',
          }}
        />
      </div>
      <div className="absolute left-0 right-0 bottom-[22%] h-px overflow-hidden opacity-35">
        <div
          className="animate-trail-x h-full w-56"
          style={{
            animationDelay: '4s',
            background:
              'linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.8), rgba(6, 182, 212, 0.65), transparent)',
          }}
        />
      </div>
      <div className="absolute bottom-0 left-[22%] top-0 hidden w-px overflow-hidden opacity-30 lg:block">
        <div
          className="animate-trail-y h-44 w-full"
          style={{
            background:
              'linear-gradient(180deg, transparent, rgba(59, 130, 246, 0.8), transparent)',
          }}
        />
      </div>
    </div>
  );
}
