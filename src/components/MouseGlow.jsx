import { useEffect, useRef } from 'react';

/**
 * Dual pointer & scroll-reactive glow system (Desktop + Mobile):
 * 1. Illuminated tech-grid reflection & ambient spotlight across the background.
 * 2. Smooth 60fps Canvas glowing trail (follows mouse on desktop, and touch/scroll on phones).
 */
export default function MouseGlow({ reducedMotion }) {
  const spotlightRef = useRef(null);
  const gridReflectRef = useRef(null);
  const trailCanvasRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;
    if (typeof window === 'undefined') return;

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
    let scrollFadeTimer = null;
    const trailDrops = [];

    const isCoarse = () => window.matchMedia('(pointer: coarse)').matches || width < 768;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      trailCanvas.width = Math.floor(width * dpr);
      trailCanvas.height = Math.floor(height * dpr);
      trailCanvas.style.width = `${width}px`;
      trailCanvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spotSize = isCoarse() ? 440 : 680;
      spotlight.style.width = `${spotSize}px`;
      spotlight.style.height = `${spotSize}px`;
    };

    const spawnDrop = (x, y, radius = 11) => {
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
        radius,
        color,
      });
      const maxDrops = isCoarse() ? 24 : 42;
      if (trailDrops.length > maxDrops) {
        trailDrops.shift();
      }
    };

    const activateGlowAt = (x, y, trailMinStep = 8, radius = 11) => {
      targetX = x;
      targetY = y;
      spotlight.style.opacity = '1';
      gridReflect.style.opacity = '1';

      if (Math.hypot(targetX - lastTrailX, targetY - lastTrailY) >= trailMinStep) {
        lastTrailX = targetX;
        lastTrailY = targetY;
        spawnDrop(targetX, targetY, radius);
      }
    };

    const onMove = (e) => {
      if (e.pointerType === 'touch') return;
      activateGlowAt(e.clientX, e.clientY, 8, 11);
    };

    const onTouch = (e) => {
      const touch = e.touches && e.touches[0];
      if (!touch) return;
      activateGlowAt(touch.clientX, touch.clientY, 10, 10);
    };

    const onScroll = () => {
      if (!isCoarse()) return;
      const sy = window.scrollY || 0;
      const scrollX = width * (0.5 + 0.28 * Math.sin(sy * 0.006));
      const scrollYPos = height * (0.42 + 0.18 * Math.cos(sy * 0.005));
      activateGlowAt(scrollX, scrollYPos, 14, 10);

      if (scrollFadeTimer) clearTimeout(scrollFadeTimer);
      scrollFadeTimer = setTimeout(() => {
        spotlight.style.opacity = '0.45';
        gridReflect.style.opacity = '0.35';
      }, 1400);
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

      const halfSpot = isCoarse() ? 220 : 340;
      spotlight.style.transform = `translate3d(${(currentX - halfSpot).toFixed(1)}px, ${(currentY - halfSpot).toFixed(1)}px, 0)`;

      const maskRadius = isCoarse() ? 220 : 320;
      const mask = `radial-gradient(${maskRadius}px circle at ${xPx} ${yPx}, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.35) 45%, transparent 78%)`;
      gridReflect.style.maskImage = mask;
      gridReflect.style.webkitMaskImage = mask;

      // Render fading glowing trail orbs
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
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (scrollFadeTimer) clearTimeout(scrollFadeTimer);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      {/* Illuminated Grid Reflection Layer */}
      <div
        ref={gridReflectRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 opacity-70 transition-opacity duration-300"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56, 189, 248, 0.24) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.24) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage:
            'radial-gradient(280px circle at 55vw 35vh, rgba(255,255,255,0.9) 0%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(280px circle at 55vw 35vh, rgba(255,255,255,0.9) 0%, transparent 78%)',
        }}
      />

      {/* Reflective Cursor & Scroll Aura */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-10 h-[680px] w-[680px] rounded-full mix-blend-screen transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(59, 130, 246, 0.15) 26%, rgba(139, 92, 246, 0.11) 48%, rgba(4, 8, 20, 0) 72%)',
          willChange: 'transform',
        }}
      />

      {/* Glowing Cursor & Touch Trail Overlay */}
      <canvas
        ref={trailCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />
    </>
  );
}
