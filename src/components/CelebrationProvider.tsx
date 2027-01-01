"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { PartyPopper, X } from "lucide-react";
import { siteConfig } from "@config";

interface CelebrationContextValue {
  celebrate: (message: string) => void;
}

const CelebrationContext = createContext<CelebrationContextValue>({
  celebrate: () => {},
});

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  spin: number;
  life: number;
}

export function CelebrationProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const animRef = useRef<number | null>(null);

  const launchConfetti = useCallback(() => {
    if (!siteConfig.features.enableCelebrations) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#2dd4bf", "#818cf8", "#fbbf24", "#34d399", "#fb7185", "#38bdf8"];
    const count = window.innerWidth < 640 ? 28 : 52;
    const pieces: ConfettiPiece[] = Array.from({ length: count }, (_, i) => {
      const side = i % 2 === 0 ? 0.25 : 0.75;
      return {
        x: canvas.width * side + (Math.random() - 0.5) * 140,
        y: canvas.height * 0.72,
        vx: (Math.random() - 0.5) * 9,
        vy: -Math.random() * 11 - 6,
        size: Math.random() * 6 + 5,
        color: colors[i % colors.length],
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.22,
        life: 1,
      };
    });

    if (animRef.current) cancelAnimationFrame(animRef.current);

    const step = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.rotation += p.spin;
        p.life -= 0.015;
        if (p.life > 0 && p.y < canvas.height + 20) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
      if (alive > 0) {
        animRef.current = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    animRef.current = requestAnimationFrame(step);
  }, []);

  const celebrate = useCallback(
    (message: string) => {
      if (!siteConfig.features.enableCelebrations) return;
      setToast(message);
      launchConfetti();
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setToast(null), 3200);
    },
    [launchConfetti]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <CelebrationContext.Provider value={{ celebrate }}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-primary/40 bg-surface px-5 py-2.5 text-sm font-semibold text-fg shadow-xl backdrop-blur-md"
        >
          <PartyPopper className="h-4 w-4 text-accent" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-1 text-muted hover:text-fg"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </CelebrationContext.Provider>
  );
}

export function useCelebration() {
  return useContext(CelebrationContext);
}
