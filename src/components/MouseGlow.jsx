import { useEffect, useRef } from 'react';

/**
 * Desktop-only cursor-reactive system (disabled on mobile / coarse-pointer devices):
 * 1. Illuminated tech-grid reflection & ambient spotlight across the background.
 * 2. Smooth 60fps Canvas glowing cursor trail (fading cyan/blue/violet light motes).
 */
export default function MouseGlow({ reducedMotion }) {
  const spotlightRef = useRef(null);
  const gridReflectRef = useRef(null);
  const trailCanvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768) return;

    const spotlight = spotlightRef.current;
    const gridReflect = gridReflectRef.current;
    const trailCanvas = trailCanvasRef.current;
    if (!spotlight || !gridReflect || !trailCanvas) return;

    const ctx = trailCanvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let targetX = width * 0.55;
    let targetY = height * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let lastTrailX = -999;
    let lastTrailY = -999;
    let rafId = null;
    const trailDrops = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      trailCanvas.width = Math.floor(width * dpr);
      trailCanvas.height = Math.floor(height * dpr);
      trailCanvas.style.width = `${width}px`;
      trailCanvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawnDrop = (x, y) => {
      const huePick = trailDrops.length % 3;
      const color =
        huePick === 0
          ? '56, 189, 248'   // electric cyan
          : huePick === 1
            ? '59, 130, 246' // electric blue
            : '139, 92, 246'; // violet
      trailDrops.push({
        x,
        y,
        born: performance.now(),
        life: 750,
        radius: 11,
        color,
      });
      if (trailDrops.length > 42) {
        trailDrops.shift();
      }
    };

    const onMove = (e) => {
      if (window.innerWidth < 768 || e.pointerType === 'touch') return;
      targetX = e.clientX;
      targetY = e.clientY;
      spotlight.style.opacity = '1';
      gridReflect.style.opacity = '1';

      if (Math.hypot(targetX - lastTrailX, targetY - lastTrailY) >= 8) {
        lastTrailX = targetX;
        lastTrailY = targetY;
        spawnDrop(targetX, targetY);
      }
    };

    const onLeave = () => {
      spotlight.style.opacity = '0.25';
      gridReflect.style.opacity = '0.15';
    };

    const tick = (now) => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      const xPx = `${currentX.toFixed(1)}px`;
      const yPx = `${currentY.toFixed(1)}px`;

      document.documentElement.style.setProperty('--cursor-x', xPx);
      document.documentElement.style.setProperty('--cursor-y', yPx);

      spotlight.style.transform = `translate3d(${(currentX - 340).toFixed(1)}px, ${(currentY - 340).toFixed(1)}px, 0)`;

      const mask = `radial-gradient(320px circle at ${xPx} ${yPx}, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.35) 45%, transparent 78%)`;
      gridReflect.style.maskImage = mask;
      gridReflect.style.webkitMaskImage = mask;

      // Render fading glowing cursor trail orbs
      ctx.clearRect(0, 0, width, height);
      for (let i = trailDrops.length - 1; i >= 0; i--) {
        const drop = trailDrops[i];
        const age = now - drop.born;
        if (age >= drop.life) {
          trailDrops.splice(i, 1);
          continue;
        }
        const progress = age / drop.life;
        const alpha = (1 - progress) * 0.85;
        const r = drop.radius * (1 - progress * 0.85);
        if (r <= 0.4) continue;

        const grad = ctx.createRadialGradient(drop.x, drop.y, 0, drop.x, drop.y, r * 1.9);
        grad.addColorStop(0, `rgba(${drop.color}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(${drop.color}, ${(alpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${drop.color}, 0)`);

        ctx.beginPath();
        ctx.arc(drop.x, drop.y, r * 1.9, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      {/* Illuminated Grid Reflection Layer (Desktop only) */}
      <div
        ref={gridReflectRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 hidden opacity-70 transition-opacity duration-300 md:block"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56, 189, 248, 0.24) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.24) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(320px circle at 55vw 35vh, rgba(255,255,255,0.9) 0%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(320px circle at 55vw 35vh, rgba(255,255,255,0.9) 0%, transparent 78%)',
        }}
      />

      {/* Reflective Cursor Aura (Desktop only) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-10 hidden h-[680px] w-[680px] rounded-full mix-blend-screen transition-opacity duration-300 md:block"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(59, 130, 246, 0.14) 26%, rgba(139, 92, 246, 0.10) 48%, rgba(4, 8, 20, 0) 72%)',
          willChange: 'transform',
        }}
      />

      {/* Glowing Cursor Trail Overlay (Desktop only) */}
      <canvas
        ref={trailCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 hidden md:block"
      />
    </>
  );
}
