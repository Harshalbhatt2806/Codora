"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@config";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
}

/**
 * Scroll-triggered entrance wrapper respecting `prefers-reduced-motion`.
 * Animates child elements with subtle fade+lift as they scroll into view.
 */
export function ScrollReveal({
  children,
  className = "",
  stagger = 0,
  y = 22,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !siteConfig.features.enableAnimations) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = stagger > 0 ? Array.from(el.children) : el;
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [stagger, y]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
