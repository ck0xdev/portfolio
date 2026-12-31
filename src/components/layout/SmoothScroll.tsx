"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const scrollToHash = (hash: string) => {
      const destination = document.querySelector<HTMLElement>(hash);
      if (!destination) return false;
      const top =
        hash === "#home"
          ? 0
          : Math.max(0, Math.round(destination.getBoundingClientRect().top + window.scrollY));
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(top, { duration: 0.95 });
      } else {
        window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
      }
      return true;
    };

    const handlePreloaderDone = () => {
      lenis?.resize();
      ScrollTrigger.refresh();
    };

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      if (lenis && scrollToHash(hash)) {
        event.preventDefault();
      }
    };

    const handleCustomScroll = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (!detail) return;
      scrollToHash(detail.startsWith("#") ? detail : `#${detail}`);
    };

    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("portfolio:scroll-to", handleCustomScroll);
    window.addEventListener("portfolio:preloader-done", handlePreloaderDone);

    const ctx = gsap.context(() => {
      // Keep scroll progress bar active even under reduced motion (user-driven position indicator)
      gsap.to("[data-scroll-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Section / item reveals
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Subtle artwork parallax inside project frames
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        });

        // Experience timeline rail scrub
        const timelineFill = document.querySelector<HTMLElement>(
          "[data-timeline-fill]"
        );
        if (timelineFill) {
          gsap.fromTo(
            timelineFill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "[data-timeline]",
                start: "top 75%",
                end: "bottom 75%",
                scrub: true,
              },
            }
          );
        }
      });
    });

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("portfolio:scroll-to", handleCustomScroll);
      window.removeEventListener("portfolio:preloader-done", handlePreloaderDone);
      ctx.revert();
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
