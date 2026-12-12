import { useEffect, useRef } from "react";

interface Star {
  x: number; // 0-1
  y: number; // 0-1
  r: number; // radius in CSS px
  alpha: number;
  speed: number; // twinkle speed
  phase: number;
  depth: number; // 0.2-1, drives slow drift
  warm: boolean;
}

function makeStars(width: number, height: number): Star[] {
  const count = Math.max(60, Math.min(150, Math.round((width * height) / 9500)));
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    const depth = 0.2 + Math.random() * 0.8;
    stars.push({
      x: Math.random(),
      y: Math.random(),
      r: 0.35 + depth * 0.95,
      alpha: 0.35 + Math.random() * 0.6,
      speed: 0.4 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      depth,
      warm: Math.random() < 0.12,
    });
  }
  return stars;
}

/**
 * The one persistent night sky behind every chapter.
 * - Canvas 2D, ~30 fps, pauses when the tab is hidden.
 * - Reduced motion: draws a single still frame.
 */
export function StarField({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return; // fallback: the CSS gradient on .app still gives a night sky

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let raf = 0;
    let last = 0;
    let driftX = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeStars(width, height);
      draw(performance.now());
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = now / 1000;
      for (const s of stars) {
        const twinkle = reducedMotion ? 1 : 0.72 + 0.28 * Math.sin(t * s.speed + s.phase);
        let px = s.x * width + driftX * s.depth;
        px = ((px % width) + width) % width;
        const py = s.y * height;
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.warm ? "#e8c6a7" : "#f5eaf0";
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30 fps is plenty for slow stars
      const dt = last ? (now - last) / 1000 : 0;
      last = now;
      driftX += dt * 3; // 3 px/s at full depth: barely perceptible, never distracting
      draw(now);
    };

    const start = () => {
      if (reducedMotion || raf) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  return <canvas ref={ref} className="starfield" aria-hidden="true" />;
}
