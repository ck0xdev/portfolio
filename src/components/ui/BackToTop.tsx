"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("portfolio:scroll-to", { detail: "home" })
        );
      }}
      className={`group fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[rgba(255,255,255,0.76)] text-neutral-800 [backdrop-filter:blur(20px)_saturate(180%)] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.95),0_8px_24px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.04)] transition-[opacity,transform,border-color,color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-black/25 hover:text-neutral-950 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-200 group-hover:-translate-y-0.5"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
