"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ROLES } from "@/data/portfolio";

export function RoleRotator() {
  const [roleIndex, setRoleIndex] = useState(0);
  const currentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = currentRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const letters = el.querySelectorAll<HTMLElement>("[data-char]");
    const ctx = gsap.context(() => {
      // Letter-by-letter rise in from the bottom
      gsap.fromTo(
        letters,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.032,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      // Hold, then roll letters upward and advance to the next role
      gsap.to(letters, {
        yPercent: -115,
        opacity: 0,
        duration: 0.48,
        stagger: 0.028,
        ease: "power2.in",
        delay: 2.35,
        onComplete: () => {
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        },
      });
    }, el);

    return () => ctx.revert();
  }, [roleIndex]);

  const activeRole = ROLES[roleIndex];

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[17svh] z-30 flex justify-center sm:bottom-[18svh]">
      <div className="flex h-8 items-center overflow-hidden px-4">
        <span className="sr-only">{activeRole}</span>
        <span
          ref={currentRef}
          aria-hidden="true"
          className="inline-flex overflow-hidden whitespace-nowrap font-mono text-xs font-medium tracking-[0.14em] text-neutral-700 sm:text-sm"
        >
          {activeRole.split("").map((char, idx) => (
            <span
              key={`${roleIndex}-${idx}`}
              data-char=""
              className="inline-block will-change-transform"
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
