'use client';

import { useEffect, useRef } from 'react';

type Particle = { x: number; y: number; life: number; bright: boolean };

/** The drifting line field behind the hero. Pauses when off screen or when the tab is hidden. */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = matchMedia('(pointer: coarse)').matches; // phones and tablets: fewer lines, half the frame rate

    // Small seeded value noise, so the field looks the same on every load.
    let seed = 20260;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const vals = new Float32Array(256);
    const perm = new Uint8Array(512);
    for (let i = 0; i < 256; i++) { vals[i] = rand(); perm[i] = i; }
    for (let i = 255; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); const t = perm[i]; perm[i] = perm[j]; perm[j] = t; }
    for (let i = 0; i < 256; i++) perm[i + 256] = perm[i];
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const noise = (x: number, y: number) => {
      const xi = Math.floor(x), yi = Math.floor(y);
      const xf = x - xi, yf = y - yi;
      const X = xi & 255, Y = yi & 255;
      const a = vals[perm[perm[X] + Y]], b = vals[perm[perm[X + 1] + Y]];
      const c = vals[perm[perm[X] + Y + 1]], d = vals[perm[perm[X + 1] + Y + 1]];
      const u = smooth(xf), v = smooth(yf);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };

    let w = 0, h = 0, t = 0, raf = 0, frame = 0, running = false, visible = true;
    let parts: Particle[] = [];
    const SPEED = 1.5;

    const spawn = (p: Particle) => {
      p.x = Math.random() * w;
      p.y = Math.random() * h;
      p.life = 80 + Math.random() * 260;
      p.bright = Math.random() < 0.3;
      return p;
    };

    const step = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, .028)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = 1;
      for (let pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        ctx.strokeStyle = pass ? 'rgba(255, 255, 255, .2)' : 'rgba(255, 255, 255, .07)';
        for (const p of parts) {
          if (p.bright !== !!pass) continue;
          const n = noise(p.x * 0.0017 + t, p.y * 0.0017 - t * 0.6) + 0.35 * noise(p.x * 0.006, p.y * 0.006 + t);
          const a = (n - 0.68) * Math.PI * 2.6;
          const nx = p.x + Math.cos(a) * SPEED;
          const ny = p.y + Math.sin(a) * SPEED;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(nx, ny);
          p.x = nx; p.y = ny;
          if (--p.life < 0 || nx < -20 || nx > w + 20 || ny < -20 || ny > h + 20) spawn(p);
        }
        ctx.stroke();
      }
      t += 0.0009;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(coarse ? 600 : 1700, Math.max(350, (w * h) / 900)));
      parts = Array.from({ length: count }, () => spawn({ x: 0, y: 0, life: 0, bright: false }));
      if (reduced) drawStill(180);
    };

    // With reduced motion there is no animation, so the still image is drawn in small
    // slices that never hold up the main thread.
    let still = 0;
    const drawStill = (left: number) => {
      window.clearTimeout(still);
      if (left <= 0) return;
      for (let i = 0; i < 6; i++) step();
      still = window.setTimeout(() => drawStill(left - 6), 16);
    };

    const loop = () => {
      if (!running) return;
      if (!coarse || frame++ % 2 === 0) step();
      raf = requestAnimationFrame(loop);
    };
    const setRunning = (on: boolean) => {
      const should = on && !reduced && !document.hidden;
      if (should && !running) { running = true; raf = requestAnimationFrame(loop); }
      else if (!should) { running = false; cancelAnimationFrame(raf); }
    };

    // Start once the browser is idle, so the heading and hydration are never held up by the
    // canvas. The lines then draw themselves in over the first second or so.
    let started = false;
    const begin = () => { started = true; resize(); canvas.classList.add('on'); setRunning(visible); };
    const idle = window.requestIdleCallback ? window.requestIdleCallback(begin, { timeout: 1500 }) : window.setTimeout(begin, 300);

    let lastW = window.innerWidth;
    let timer = 0;
    const onResize = () => {
      if (window.innerWidth === lastW) return; // ignore mobile URL-bar height changes
      lastW = window.innerWidth;
      window.clearTimeout(timer);
      timer = window.setTimeout(resize, 200);
    };
    const onVisibility = () => { if (started) setRunning(visible); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (started) setRunning(visible); });
    io.observe(canvas);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle); else window.clearTimeout(idle);
      window.clearTimeout(still);
      window.clearTimeout(timer);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas className="hero-canvas" ref={ref} />;
}
