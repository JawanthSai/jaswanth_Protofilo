import { useEffect, useRef } from 'react';

/**
 * Living midnight atmospheric sky inspired by thoufik.space:
 * Supports three live switchable atmospheres:
 * - 'aurora': Flowing cyan/blue/violet aurora ribbons + twinkling stars
 * - 'rain': Depth-layered slanted night rain streaks + moody atmospheric mist
 * - 'clear': Crisp starry cosmos with subtle drifting nebula haze
 */
export default function AtmosphericSky({ mode = 'aurora', reducedMotion }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars = [];
    let raindrops = [];
    let flashAlpha = 0;
    let nextFlashAt = performance.now() + 7000;

    const isMobile = () => window.innerWidth < 768;

    const initEntities = () => {
      const starCount = isMobile() ? 40 : 85;
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        r: Math.random() * 1.4 + 0.4,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.005,
      }));

      const rainCount = isMobile() ? 48 : 110;
      raindrops = Array.from({ length: rainCount }, (_, i) => {
        const depth = i % 2 === 0 ? 1 : 0.6;
        return {
          x: Math.random() * (width + 160) - 80,
          y: Math.random() * height,
          len: (16 + Math.random() * 20) * depth,
          vy: (10 + Math.random() * 6) * depth,
          vx: (-1.9 - Math.random() * 0.8) * depth,
          alpha: (0.14 + Math.random() * 0.18) * depth,
          width: depth > 0.8 ? 1.15 : 0.75,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initEntities();
    };

    const drawAurora = (t) => {
      const ribbons = [
        { yBase: height * 0.22, amp: 48, freq: 0.0028, speed: 0.38, color1: 'rgba(6, 182, 212, 0.16)', color2: 'rgba(59, 130, 246, 0)' },
        { yBase: height * 0.30, amp: 60, freq: 0.0022, speed: -0.28, color1: 'rgba(139, 92, 246, 0.15)', color2: 'rgba(139, 92, 246, 0)' },
        { yBase: height * 0.16, amp: 36, freq: 0.0035, speed: 0.22, color1: 'rgba(56, 189, 248, 0.11)', color2: 'rgba(6, 182, 212, 0)' },
      ];

      ribbons.forEach((rb, idx) => {
        ctx.save();
        ctx.beginPath();
        const step = isMobile() ? 36 : 24;
        ctx.moveTo(0, rb.yBase);
        for (let x = 0; x <= width + step; x += step) {
          const wave =
            Math.sin(x * rb.freq + t * rb.speed + idx * 1.4) * rb.amp +
            Math.cos(x * rb.freq * 0.6 - t * rb.speed * 0.7) * (rb.amp * 0.45);
          ctx.lineTo(x, rb.yBase + wave);
        }
        ctx.lineTo(width, rb.yBase + 220);
        ctx.lineTo(0, rb.yBase + 220);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, rb.yBase - rb.amp, 0, rb.yBase + 210);
        grad.addColorStop(0, rb.color2);
        grad.addColorStop(0.38, rb.color1);
        grad.addColorStop(1, rb.color2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      });
    };

    const drawRain = (now) => {
      if (!reducedMotion && now > nextFlashAt) {
        flashAlpha = 0.08;
        nextFlashAt = now + 8000 + Math.random() * 7000;
      }

      if (flashAlpha > 0.002) {
        ctx.fillStyle = `rgba(147, 197, 253, ${flashAlpha.toFixed(3)})`;
        ctx.fillRect(0, 0, width, height);
        flashAlpha *= 0.9;
      }

      ctx.lineCap = 'round';
      for (let i = 0; i < raindrops.length; i++) {
        const d = raindrops[i];
        if (!reducedMotion) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y > height + 30) {
            d.y = -30;
            d.x = Math.random() * (width + 160) - 40;
          }
          if (d.x < -80) {
            d.x = width + 40;
          }
        }
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.vx * 1.4, d.y + d.len);
        ctx.strokeStyle = `rgba(186, 230, 253, ${d.alpha})`;
        ctx.lineWidth = d.width;
        ctx.stroke();
      }
    };

    const render = (now) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle twinkling stars (dimmed during rain)
      const starOpacityScale = mode === 'rain' ? 0.25 : 1;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = reducedMotion ? 0.6 : 0.4 + 0.6 * Math.sin(t * (s.speed * 60) + s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${(twinkle * 0.45 * starOpacityScale).toFixed(3)})`;
        ctx.fill();
      }

      if (mode === 'aurora') {
        drawAurora(t);
      } else if (mode === 'rain') {
        drawRain(now);
      }

      if (!reducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    resize();
    if (reducedMotion) {
      render(performance.now());
    } else {
      animId = requestAnimationFrame(render);
    }

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mode, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] opacity-95"
    />
  );
}
