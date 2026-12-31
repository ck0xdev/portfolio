"use client";

import { useEffect, useRef } from "react";

type Particle = {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
};

export function ParticlePortrait({
  src = "/images/hero-portrait-sm.webp",
}: {
  src?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let isVisible = true;
    let resizeTimer = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let isDisposed = false;
    const pointer = { x: -9999, y: -9999, active: false };

    const img = new window.Image();
    img.src = src;

    function buildParticles() {
      if (isDisposed || !container || !canvas || !ctx || !img.complete || !img.naturalWidth) {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fit portrait cleanly inside the right-side frame
      const fitScale = Math.min(
        (width * 0.88) / img.naturalWidth,
        (height * 0.92) / img.naturalHeight
      );
      const drawW = Math.max(1, Math.floor(img.naturalWidth * fitScale));
      const drawH = Math.max(1, Math.floor(img.naturalHeight * fitScale));
      const offsetX = Math.floor((width - drawW) / 2);
      const offsetY = Math.floor((height - drawH) / 2);

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      octx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const data = octx.getImageData(0, 0, width, height).data;

      const step = width < 360 ? 6 : 5;
      const next: Particle[] = [];

      for (let y = offsetY; y < offsetY + drawH; y += step) {
        for (let x = offsetX; x < offsetX + drawW; x += step) {
          const idx = (y * width + x) * 4;
          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const a = data[idx + 3];

          if (a < 80) continue;

          // Skip near-white background pixels so only the portrait silhouette forms
          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          const maxC = Math.max(r, g, b);
          const minC = Math.min(r, g, b);
          const sat = maxC - minC;
          if (luma > 240 && sat < 18) continue;

          // Soft fade out along very bottom edge matching hero aesthetics
          const bottomFade = Math.min(
            1,
            Math.max(0, (offsetY + drawH - y) / (drawH * 0.14))
          );
          if (bottomFade <= 0.05) continue;

          const darkness = Math.min(1, Math.max(0.18, 1 - luma / 255));
          const dotR = 0.85 + darkness * 1.45;
          const alpha = (0.35 + darkness * 0.6) * bottomFade;

          next.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            r: dotR,
            alpha,
            phase: (x * 0.03 + y * 0.02) % (Math.PI * 2),
          });
        }
      }

      particles = next;
      if (reduced) render(0);
    }

    function render(time: number) {
      if (!ctx || isDisposed) return;
      ctx.clearRect(0, 0, width, height);

      const t = time * 0.0012;
      const radius = 84;
      const radiusSq = radius * radius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduced) {
          // Subtle organic rest target breathing
          const tx = p.ox + Math.sin(t + p.phase) * 0.7;
          const ty = p.oy + Math.cos(t * 0.9 + p.phase) * 0.7;

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < radiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / radius) * 3.4;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          // Smooth spring return + damping
          p.vx += (tx - p.x) * 0.08;
          p.vy += (ty - p.y) * 0.08;
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;
        }

        ctx.fillStyle = `rgba(17, 17, 17, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced && isVisible) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    const start = () => {
      if (isDisposed) return;
      buildParticles();
      if (!reduced && isVisible && !rafId) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    if (img.complete) {
      start();
    } else {
      img.onload = start;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
        if (!reduced && !isDisposed) {
          if (isVisible && !rafId && particles.length > 0) {
            rafId = window.requestAnimationFrame(render);
          } else if (!isVisible && rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        }
      },
      { threshold: 0 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(buildParticles, 120);
    });
    ro.observe(container);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);

    return () => {
      isDisposed = true;
      img.onload = null;
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive particle portrait of Chintan Kukadiya"
      className="relative h-full min-h-[340px] w-full max-w-[440px] select-none lg:min-h-[420px]"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
