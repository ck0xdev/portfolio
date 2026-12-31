"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";

export function ScrollIndicator() {
  const wheelRef = useRef<SVGRectElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const pillRef = useRef<HTMLAnchorElement>(null);
  const dragRef = useRef<{ active: boolean; startY: number; offset: number }>({
    active: false,
    startY: 0,
    offset: 0,
  });

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (wheelRef.current) {
        gsap.fromTo(
          wheelRef.current,
          { y: 0, opacity: 0.95 },
          {
            y: 6.2,
            opacity: 0.12,
            duration: 1.35,
            ease: "power2.inOut",
            repeat: -1,
            repeatDelay: 0.3,
          }
        );
      }

      if (arrowRef.current) {
        gsap.to(arrowRef.current, {
          y: 3,
          duration: 1.15,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }
    });

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const el = pillRef.current;
        if (!el || dragRef.current.active) return;
        const progress = Math.min(1, window.scrollY / 160);
        el.style.opacity = String(1 - progress);
        el.style.transform = `translate3d(0, ${progress * 10}px, 0)`;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      ctx.revert();
    };
  }, []);

  function scrollToAbout() {
    window.dispatchEvent(
      new CustomEvent("portfolio:scroll-to", { detail: "about" })
    );
  }

  function onPointerDown(event: PointerEvent<HTMLAnchorElement>) {
    const el = pillRef.current;
    if (!el) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    gsap.killTweensOf(el);
    dragRef.current = { active: true, startY: event.clientY, offset: 0 };
    el.setPointerCapture(event.pointerId);
    // Immediate press feedback on pointerdown (Apple Design: kill latency)
    el.style.transition = "transform 110ms cubic-bezier(0.2, 0, 0, 1)";
    el.style.transform = "translate3d(0, 0, 0) scale(0.96)";
  }

  function onPointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (!dragRef.current.active || !pillRef.current) return;
    const raw = event.clientY - dragRef.current.startY;
    // Rubber-banding past rest boundary: d = (x * c) / (x + c)
    const c = 42;
    const abs = Math.abs(raw);
    const damped = ((abs * c) / (abs + c)) * Math.sign(raw);
    dragRef.current.offset = damped;
    pillRef.current.style.transition = "none";
    pillRef.current.style.transform = `translate3d(0, ${damped.toFixed(1)}px, 0) scale(0.96)`;
  }

  function onPointerUp(event: PointerEvent<HTMLAnchorElement>) {
    const el = pillRef.current;
    if (!el || !dragRef.current.active) return;
    const pulledDown = dragRef.current.offset > 16;
    dragRef.current.active = false;
    try {
      el.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore if capture was already released
    }

    // Critically damped elastic settle back to rest
    gsap.to(el, {
      y: 0,
      scale: 1,
      duration: 0.48,
      ease: "power3.out",
      clearProps: "transition",
    });

    if (pulledDown) {
      scrollToAbout();
    }
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-7 z-30 flex justify-center">
      <a
        ref={pillRef}
        href="#about"
        aria-label="Scroll to about section"
        onClick={(e) => {
          e.preventDefault();
          scrollToAbout();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="pointer-events-auto group inline-flex touch-manipulation select-none items-center gap-2.5 rounded-full border border-black/[0.08] bg-[rgba(255,255,255,0.72)] px-4 py-2 text-neutral-700 [backdrop-filter:blur(20px)_saturate(180%)] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.95),0_10px_30px_rgba(0,0,0,0.07),0_1px_3px_rgba(0,0,0,0.04)] transition-colors duration-150 ease-out hover:border-black/[0.16] hover:text-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {/* Minimal mouse scroll icon */}
        <svg
          width="15"
          height="21"
          viewBox="0 0 16 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="1.25" y="1.25" width="13.5" height="19.5" rx="6.75" />
          <rect
            ref={wheelRef}
            x="7.1"
            y="5"
            width="1.8"
            height="4.2"
            rx="0.9"
            fill="currentColor"
            stroke="none"
          />
        </svg>

        <span className="text-[12px] font-medium tracking-[0.01em]">
          Scroll to explore
        </span>

        <svg
          ref={arrowRef}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0 text-neutral-500 transition-colors duration-150 group-hover:text-neutral-950"
        >
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      </a>
    </div>
  );
}
