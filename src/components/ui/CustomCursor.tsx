"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!canHover || reduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.28, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.28, ease: "power3.out" });

    let currentMode = "idle";
    let isVisible = false;

    const onMove = (event: PointerEvent) => {
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);

      const target = event.target as HTMLElement | null;
      const labelled = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="button"], [role="tab"]'
      );

      const nextMode = labelled?.dataset.cursor
        ? `label:${labelled.dataset.cursor}`
        : interactive
          ? "interactive"
          : "idle";

      if (nextMode === currentMode) return;
      currentMode = nextMode;

      if (labelled?.dataset.cursor) {
        setLabel(labelled.dataset.cursor);
        gsap.to(ring, { scale: 2.35, duration: 0.2, ease: "power2.out" });
        gsap.to(dot, { scale: 0, duration: 0.15, ease: "power2.out" });
      } else if (interactive) {
        setLabel(null);
        gsap.to(ring, { scale: 1.45, duration: 0.2, ease: "power2.out" });
        gsap.to(dot, { scale: 0.6, duration: 0.15, ease: "power2.out" });
      } else {
        setLabel(null);
        gsap.to(ring, { scale: 1, duration: 0.2, ease: "power2.out" });
        gsap.to(dot, { scale: 1, duration: 0.15, ease: "power2.out" });
      }
    };

    const onLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden md:block">
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-opacity duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/35 bg-background/10 transition-opacity duration-200 ${
          visible ? "opacity-100" : "opacity-0"
        } ${label ? "border-accent bg-accent/90 text-accent-foreground" : ""}`}
      >
        {label && (
          <span className="font-mono text-[5px] font-medium tracking-wide">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
