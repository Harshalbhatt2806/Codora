"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { siteConfig } from "@config";

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!siteConfig.features.enableAnimations || !ref.current) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ref.current,
        { opacity: 0.72, y: 10 },
        { opacity: 1, y: 0, duration: 0.34, ease: "power2.out", clearProps: "transform" }
      );
    });

    return () => mm.revert();
  }, [pathname]);

  return (
    <div ref={ref} className="min-h-[60vh]">
      {children}
    </div>
  );
}
