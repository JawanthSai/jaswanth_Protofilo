import { useEffect, useRef } from 'react';

/**
 * Lightweight Canvas particle & neural-link backdrop with cursor-reactive reflections.
 * Particles connect to nearby cursor coordinates and brighten dynamically on mouse movement.
 */
export default function ParticleField({ reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId = null;
    let width = 0;
    let height = 0;
    let particles = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const isMobile = () => window.innerWidth < 768;

    const palette = [
      'rgba(56, 189, 248, 0.78)',  // electric cyan
      'rgba(59, 130, 246, 0.72)',  // electric blue
      'rgba(139, 92, 246, 0.72)',  // violet
      'rgba(226, 232, 240, 0.55)', // starlight
    ];

    const initParticles = () => {
      const count = isMobile() ? 26 : 62;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 1.9 + 0.75,
        color: palette[i % palette.length],
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const maxLinkDist = isMobile() ? 95 : 140;
      const cursorRadius = 190;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let nearCursor = 0;

        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < cursorRadius && dist > 1) {
              nearCursor = 1 - dist / cursorRadius;
              // Gentle gravitational drift & reflection link toward cursor / scroll focus
              p.x += (dx / dist) * 0.24 * nearCursor;
              p.y += (dy / dist) * 0.24 * nearCursor;

              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(56, 189, 248, ${(nearCursor * 0.34).toFixed(3)})`;
              ctx.lineWidth = 0.9;
              ctx.stroke();
            }
          }
        }

        // Particle dot (brightens slightly when reflecting cursor proximity)
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + nearCursor * 1.25, 0, Math.PI * 2);
        ctx.fillStyle = nearCursor > 0.2 ? 'rgba(103, 232, 249, 0.95)' : p.color;
        ctx.fill();

        // Subtle particle-to-particle links
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDist) {
            const alpha = (1 - dist / maxLinkDist) * (0.14 + nearCursor * 0.16);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };

    const loop = () => {
      if (document.visibilityState === 'visible') {
        drawFrame();
      }
      if (!reducedMotion) {
        animId = requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onTouchMove = (e) => {
      const touch = e.touches && e.touches[0];
      if (!touch) return;
      pointer.x = touch.clientX;
      pointer.y = touch.clientY;
      pointer.active = true;
    };

    const onScroll = () => {
      if (!isMobile()) return;
      const sy = window.scrollY || 0;
      pointer.x = width * (0.5 + 0.28 * Math.sin(sy * 0.006));
      pointer.y = height * (0.42 + 0.18 * Math.cos(sy * 0.005));
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    if (reducedMotion) {
      drawFrame();
    } else {
      animId = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', onTouchMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchstart', onTouchMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-90"
    />
  );
}
