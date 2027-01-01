"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@config";

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
}

/**
 * Lightweight animated 3D-depth particle constellation for the hero backdrop.
 * Automatically scales down on mobile / low-memory devices and turns off
 * completely under `prefers-reduced-motion: reduce`.
 */
export function ParticleHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!siteConfig.features.enableAnimations) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const lowMem =
      typeof navigator !== "undefined" &&
      "deviceMemory" in navigator &&
      Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;
    const count = isMobile || lowMem ? 24 : 52;
    const linkDist = isMobile ? 95 : 130;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 560;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.35 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.38,
      size: 1.4 + Math.random() * 2.1,
    }));

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 26;
      pointerY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 18;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const dotColor = isDark ? "rgba(45, 212, 191, 0.55)" : "rgba(13, 148, 136, 0.42)";
      const lineBase = isDark ? "129, 140, 248" : "79, 70, 229";

      for (const p of particles) {
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }

      // Draw subtle depth links
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const ax = a.x + pointerX * a.z;
        const ay = a.y + pointerY * a.z;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const bx = b.x + pointerX * b.z;
          const by = b.y + pointerY * b.z;
          const dx = ax - bx;
          const dy = ay - by;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (isDark ? 0.22 : 0.14);
            ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      ctx.fillStyle = dotColor;
      for (const p of particles) {
        const px = p.x + pointerX * p.z;
        const py = p.y + pointerY * p.z;
        ctx.beginPath();
        ctx.arc(px, py, p.size * p.z, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    if (!isMobile) window.addEventListener("mousemove", onMove, { passive: true });
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
