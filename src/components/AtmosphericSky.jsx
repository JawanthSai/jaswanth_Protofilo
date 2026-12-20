import { useEffect, useRef } from 'react';

/**
 * Full-screen Living Sky engine inspired directly by thoufik.space:
 * Supports 4 atmospheric skies:
 * - 'night': Deep starry cosmos + soft flowing aurora ribbons
 * - 'dawn': Warm twilight rose-indigo horizon + gentle drifting clouds
 * - 'day': Crisp bright blue sky + sunlit drifting layered clouds
 * - 'rain': Moody storm sky + depth-layered slanted rain streaks + subtle lightning flash
 */
export default function AtmosphericSky({ mode = 'night', reducedMotion }) {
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
    let clouds = [];
    let raindrops = [];
    let flashAlpha = 0;
    let nextFlashAt = performance.now() + 6500;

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

      const cloudCount = isMobile() ? 6 : 11;
      clouds = Array.from({ length: cloudCount }, (_, i) => ({
        x: Math.random() * (width + 400) - 200,
        y: height * (0.08 + (i % 5) * 0.14) + Math.random() * 40,
        rx: (isMobile() ? 130 : 210) + Math.random() * 160,
        ry: (isMobile() ? 42 : 68) + Math.random() * 35,
        speed: (0.14 + Math.random() * 0.22) * (i % 2 === 0 ? 1 : 0.7),
        alpha: 0.18 + Math.random() * 0.18,
      }));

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
      for (let i = 0; i < clouds.length; i++) {
        const c = clouds[i];
        if (!reducedMotion) {
          c.x += c.speed;
          if (c.x - c.rx > width + 80) {
            c.x = -c.rx - 80;
          }
        }
        const grad = ctx.createRadialGradient(c.x, c.y, c.rx * 0.1, c.x, c.y, c.rx);
        grad.addColorStop(0, `rgba(${tintRgb}, ${(c.alpha * alphaScale).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(${tintRgb}, ${(c.alpha * 0.45 * alphaScale).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${tintRgb}, 0)`);

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.scale(1, c.ry / c.rx);
        ctx.beginPath();
        ctx.arc(0, 0, c.rx, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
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

      if (mode === 'night') {
        drawAurora(t);
        drawClouds('125, 165, 225', 0.25);
      } else if (mode === 'dawn') {
        drawClouds('248, 214, 228', 0.72);
      } else if (mode === 'day') {
        drawClouds('255, 255, 255', 1.25);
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
