import { useEffect, useRef } from 'react';

/**
 * Full-screen Living Sky engine modeled on thoufik.space:
 * - 'day': Soft steel-blue sky (#4c82b4 -> #d9e1db) with layered drifting sunlit clouds
 * - 'dawn': Twilight rose-indigo sky with warm sunlit cloud puffs
 * - 'night': Starry night sky with gentle aurora curtains
 * - 'rain': Overcast storm sky with slanted depth-layered rain streaks
 */
export default function AtmosphericSky({ mode = 'day', reducedMotion }) {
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
    let cloudClusters = [];
    let raindrops = [];
    let flashAlpha = 0;
    let nextFlashAt = performance.now() + 7000;

    const isMobile = () => window.innerWidth < 768;

    const initEntities = () => {
      const starCount = isMobile() ? 45 : 95;
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        r: Math.random() * 1.4 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.005,
      }));

      // Multi-lobe organic cloud clusters for realistic soft depth
      const clusterCount = isMobile() ? 7 : 13;
      cloudClusters = Array.from({ length: clusterCount }, (_, i) => {
        const scale = (isMobile() ? 0.65 : 1) * (0.75 + Math.random() * 0.65);
        const lobes = Array.from({ length: 4 }, (_, l) => ({
          ox: (l - 1.5) * 58 * scale + (Math.random() - 0.5) * 28,
          oy: (Math.random() - 0.5) * 26 * scale,
          rx: (85 + Math.random() * 55) * scale,
          ry: (40 + Math.random() * 24) * scale,
          alpha: 0.22 + Math.random() * 0.22,
        }));
        return {
          x: Math.random() * (width + 500) - 250,
          y: height * (0.08 + (i % 5) * 0.14) + (Math.random() - 0.5) * 35,
          speed: (0.12 + Math.random() * 0.18) * (i % 2 === 0 ? 1 : 0.75),
          lobes,
        };
      });

      const rainCount = isMobile() ? 55 : 120;
      raindrops = Array.from({ length: rainCount }, (_, i) => {
        const depth = i % 2 === 0 ? 1 : 0.62;
        return {
          x: Math.random() * (width + 180) - 90,
          y: Math.random() * height,
          len: (16 + Math.random() * 22) * depth,
          vy: (10 + Math.random() * 6) * depth,
          vx: (-1.9 - Math.random() * 0.8) * depth,
          alpha: (0.16 + Math.random() * 0.22) * depth,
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

    const drawClouds = (tintRgb, alphaScale = 1) => {
      for (let i = 0; i < cloudClusters.length; i++) {
        const c = cloudClusters[i];
        if (!reducedMotion) {
          c.x += c.speed;
          if (c.x > width + 320) {
            c.x = -320;
          }
        }
        for (let l = 0; l < c.lobes.length; l++) {
          const lobe = c.lobes[l];
          const cx = c.x + lobe.ox;
          const cy = c.y + lobe.oy;
          const grad = ctx.createRadialGradient(cx, cy, lobe.rx * 0.08, cx, cy, lobe.rx);
          grad.addColorStop(0, `rgba(${tintRgb}, ${Math.min(1, lobe.alpha * alphaScale).toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(${tintRgb}, ${Math.min(1, lobe.alpha * 0.45 * alphaScale).toFixed(3)})`);
          grad.addColorStop(1, `rgba(${tintRgb}, 0)`);

          ctx.save();
          ctx.translate(cx, cy);
          ctx.scale(1, lobe.ry / lobe.rx);
          ctx.beginPath();
          ctx.arc(0, 0, lobe.rx, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.restore();
        }
      }
    };

    const drawAurora = (t) => {
      const ribbons = [
        { yBase: height * 0.22, amp: 48, freq: 0.0028, speed: 0.36, color: 'rgba(101, 216, 205, 0.15)' },
        { yBase: height * 0.31, amp: 58, freq: 0.0021, speed: -0.26, color: 'rgba(167, 139, 250, 0.14)' },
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
        grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(0.38, rb.color);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      });
    };

    const drawRain = (now) => {
      if (!reducedMotion && now > nextFlashAt) {
        flashAlpha = 0.07;
        nextFlashAt = now + 7500 + Math.random() * 7000;
      }

      if (flashAlpha > 0.002) {
        ctx.fillStyle = `rgba(186, 230, 253, ${flashAlpha.toFixed(3)})`;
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
            d.x = Math.random() * (width + 180) - 60;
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

      if (mode === 'night' || mode === 'dawn') {
        const starBoost = mode === 'dawn' ? 0.45 : 0.9;
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const twinkle = reducedMotion ? 0.6 : 0.35 + 0.65 * Math.sin(t * (s.speed * 60) + s.phase);
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(246, 248, 253, ${(twinkle * 0.55 * starBoost).toFixed(3)})`;
          ctx.fill();
        }
      }

      if (mode === 'day') {
        drawClouds('255, 255, 255', 1.35);
      } else if (mode === 'dawn') {
        drawClouds('250, 218, 230', 0.8);
      } else if (mode === 'night') {
        drawAurora(t);
        drawClouds('135, 175, 230', 0.25);
      } else if (mode === 'rain') {
        drawClouds('148, 173, 201', 0.45);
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
    <>
      <div aria-hidden="true" className="living-sky-backdrop" />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[-1]"
      />
    </>
  );
}
