"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { GlassLayer } from "@/components/liquid-glass";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

const HEADER_LINKS = NAV_ITEMS.filter((item) => item.id !== "contact");

function RollingLabel({ text }: { text: string }) {
  const letters = text.split("");
  return (
    <span className="relative inline-flex overflow-hidden leading-none" aria-hidden="true">
      {letters.map((char, idx) => {
        const delay = `${idx * 38}ms`;
        const glyph = char === " " ? "\u00A0" : char;
        return (
          <span key={`${char}-${idx}`} className="relative inline-block overflow-hidden">
            <span
              style={{ transitionDelay: delay }}
              className="inline-block transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
            >
              {glyph}
            </span>
            <span
              style={{ transitionDelay: delay }}
              className="absolute inset-0 inline-block translate-y-full transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
            >
              {glyph}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [glassReady, setGlassReady] = useState(false);
  const activeIdRef = useRef(activeId);
  const lockTimerRef = useRef<number | null>(null);
  const isLockedRef = useRef(false);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  const measurePill = useCallback((id: string) => {
    const el = tabRefs.current[id];
    const list = tabListRef.current;
    if (!el || !list) {
      setPill((prev) => ({ ...prev, visible: false }));
      return;
    }
    setPill({
      left: el.offsetLeft,
      width: el.offsetWidth,
      visible: true,
    });
  }, []);

  useLayoutEffect(() => {
    measurePill(activeId);
  }, [activeId, measurePill]);

  useEffect(() => {
    const list = tabListRef.current;
    if (!list) return;
    const ro = new ResizeObserver(() => measurePill(activeIdRef.current));
    ro.observe(list);
    return () => ro.disconnect();
  }, [measurePill]);

  useEffect(() => {
    // Wait until the black preloader exits so WebGL2 GlassLayer snapshots the white page instead of #0a0a0a
    const onReady = () => setGlassReady(true);
    window.addEventListener("portfolio:preloader-done", onReady, { once: true });
    return () => window.removeEventListener("portfolio:preloader-done", onReady);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isLockedRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      observer.disconnect();
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    };
  }, []);

  function navigateTo(id: string) {
    setActiveId(id);
    // Lock scroll-spy briefly so smooth scroll doesn't bounce the pill over intermediate sections
    isLockedRef.current = true;
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      isLockedRef.current = false;
    }, 900);
    window.dispatchEvent(new CustomEvent("portfolio:scroll-to", { detail: id }));
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      {/* Scroll-linked top signal bar */}
      <div
        data-scroll-progress
        aria-hidden="true"
        className="h-[2px] w-full origin-left scale-x-0 bg-accent"
      />

      <div className="mx-auto flex w-[92%] items-center justify-between gap-2 pt-4 sm:w-[88%] sm:gap-3">
        {/* Part 1: Logo pill */}
        <a
          href="#home"
          aria-label="Back to home"
          data-glass-host=""
          onClick={(e) => {
            e.preventDefault();
            navigateTo("home");
          }}
          className="pointer-events-auto relative isolate inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white/70 backdrop-blur-md transition-opacity duration-150 ease-out hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-14 sm:w-14"
        >
          {glassReady && (
            <GlassLayer
              surface="hybrid"
              swell={false}
              pull={false}
              optics={{ pointerLight: false }}
            />
          )}
          {PROFILE.logo ? (
            <Image
              src={PROFILE.logo}
              alt="Logo"
              width={36}
              height={36}
              className="relative z-10 h-9 w-9 object-contain"
            />
          ) : (
            <span
              className="relative z-10 h-2.5 w-2.5 rounded-full bg-accent"
              aria-hidden="true"
            />
          )}
        </a>

        {/* Right group: Nav-links pill followed by CTA button */}
        <div className="flex items-center gap-3">
          {/* Part 2: Navlinks pill (desktop) */}
          <nav
            aria-label="Primary"
            data-glass-host=""
            className="pointer-events-auto relative isolate hidden h-14 items-center rounded-full border border-black/10 bg-white/70 px-2 backdrop-blur-md md:flex"
          >
            {glassReady && (
              <GlassLayer
                surface="hybrid"
                swell={false}
                pull={false}
                optics={{ pointerLight: false }}
              />
            )}

            <div
              ref={tabListRef}
              className="relative z-20 flex items-center gap-0.5"
            >
              <span
                aria-hidden="true"
                style={{
                  width: `${pill.width}px`,
                  transform: `translate3d(${pill.left}px, 0, 0)`,
                }}
                className={`pointer-events-none absolute left-0 top-0 h-10 rounded-full border border-white/85 bg-gradient-to-b from-white/95 via-white/65 to-white/40 ring-1 ring-black/[0.06] backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(0,0,0,0.06),0_3px_10px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)] transition-[transform,width,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  pill.visible ? "opacity-100" : "opacity-0"
                }`}
              />

              {HEADER_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    ref={(node) => {
                      tabRefs.current[item.id] = node;
                    }}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.id);
                    }}
                    className={`group relative z-10 inline-flex h-10 cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? "text-neutral-950"
                        : "text-neutral-600 hover:text-neutral-950"
                    }`}
                  >
                    <span className="sr-only">{item.label}</span>
                    <RollingLabel text={item.label} />
                  </a>
                );
              })}
            </div>
          </nav>

          {/* Part 3: CTA button (plus mobile menu toggle on small screens) */}
          <div className="pointer-events-auto flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("contact");
            }}
            className="group relative isolate inline-flex h-12 shrink-0 items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full border-2 border-foreground bg-white/45 px-4 text-sm font-medium text-white backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-1px_2px_rgba(0,0,0,0.08),0_6px_20px_rgba(0,0,0,0.08),0_2px_4px_rgba(0,0,0,0.04)] transition-colors duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-neutral-950 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-14 sm:gap-2 sm:px-6"
          >
            {/* Dark fill slides out left-to-right to reveal transparent liquid glass */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-1 -left-[6%] -right-[6%] translate-x-0 rounded-full bg-foreground transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-full"
            />
            {/* Top specular liquid-glass reflection rim */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-0.5 h-[42%] rounded-full bg-gradient-to-b from-white/35 to-transparent"
            />
            <span className="relative z-10">Let&apos;s Talk</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="relative z-10 transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </a>

          <button
            type="button"
            data-glass-host=""
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="relative isolate inline-flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white/70 text-foreground backdrop-blur-md transition-colors duration-150 ease-out active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-14 sm:w-14 md:hidden"
          >
            {glassReady && (
              <GlassLayer
                surface="hybrid"
                swell={false}
                pull={false}
                optics={{ pointerLight: false }}
              />
            )}
            {menuOpen ? (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="relative z-10"
                aria-hidden="true"
              >
                <path d="M4 8h16" />
                <path d="M4 16h16" />
              </svg>
            )}
          </button>
        </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="pointer-events-auto mx-auto mt-2 w-[92%] rounded-2xl border border-black/10 bg-white/95 p-3 backdrop-blur-md sm:w-[88%] md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {HEADER_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setMenuOpen(false);
                      navigateTo(item.id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? "bg-foreground font-medium text-background"
                        : "text-foreground hover:bg-surface"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] opacity-60">
                      #{item.id}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
