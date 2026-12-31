import { useEffect, useRef } from 'react';
import { type Theme } from '../hooks/useTheme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  phase: number;
  alpha: number;
  isSpark: boolean;
}

interface AmbientSnowProps {
  theme: Theme;
}

export function AmbientSnow({ theme }: AmbientSnowProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId: number | null = null;
    let lastTimestamp = 0;

    const createParticles = (w: number, h: number): Particle[] => {
      const count = Math.min(48, Math.max(18, Math.floor((w * h) / 28000)));
      return Array.from({ length: count }, (_, idx) => {
        const isSpark = idx % 5 === 0;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          radius: isSpark ? 1.1 + Math.random() * 1.4 : 1 + Math.random() * 2.1,
          speedY: isSpark ? 8 + Math.random() * 12 : 12 + Math.random() * 18,
          driftX: (Math.random() - 0.5) * 10,
          phase: Math.random() * Math.PI * 2,
          alpha: isSpark ? 0.25 + Math.random() * 0.35 : 0.16 + Math.random() * 0.28,
          isSpark,
        };
      });
    };

    let particles = createParticles(width, height);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
      drawFrame();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.isSpark) {
          ctx.fillStyle =
            theme === 'dark'
              ? `rgba(251, 191, 36, ${p.alpha})`
              : `rgba(217, 119, 6, ${p.alpha * 0.85})`;
        } else {
          ctx.fillStyle =
            theme === 'dark'
              ? `rgba(241, 245, 249, ${p.alpha})`
              : `rgba(120, 113, 108, ${p.alpha * 0.7})`;
        }

        ctx.fill();
      }
    };

    const step = (timestamp: number) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const dt = lastTimestamp ? Math.min((timestamp - lastTimestamp) / 1000, 0.05) : 0.016;
      lastTimestamp = timestamp;

      for (const p of particles) {
        p.phase += dt * 0.9;
        p.y += p.speedY * dt;
        p.x += (p.driftX + Math.sin(p.phase) * 8) * dt;

        if (p.y > height + 8) {
          p.y = -8;
          p.x = Math.random() * width;
        }
        if (p.x > width + 8) {
          p.x = -8;
        } else if (p.x < -8) {
          p.x = width + 8;
        }
      }

      drawFrame();
      rafId = window.requestAnimationFrame(step);
    };

    const start = () => {
      if (reducedMotion || document.hidden || rafId !== null) {
        return;
      }
      lastTimestamp = 0;
      rafId = window.requestAnimationFrame(step);
    };

    const stop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else if (!reducedMotion) {
        start();
      }
    };

    resize();

    if (!reducedMotion && !document.hidden) {
      start();
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [theme, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
