"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const COMMANDS = [
  { cmd: "$ npm run build", out: "compiled cleanly" },
  { cmd: "$ python train.py --cpu", out: "model ready" },
  { cmd: "$ render timeline.seq", out: "opening sequence" },
];

const STORAGE_KEY = "ck0x_preloader_seen";
const CUT_POINTS = [0.22, 0.44, 0.67, 0.84];

export function Preloader() {
  const [done, setDone] = useState(false);
  const [cutsDone, setCutsDone] = useState(0);

  const overlayRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const lineRefs = useRef<Array<HTMLDivElement | null>>([]);
  const timelineRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const floodRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const finishRef = useRef(() => {});

  useEffect(() => {
    const alreadySeen = (() => {
      try {
        return sessionStorage.getItem(STORAGE_KEY) === "1";
      } catch {
        return false;
      }
    })();

    if (alreadySeen) {
      const id = window.requestAnimationFrame(() => {
        window.dispatchEvent(new Event("portfolio:preloader-done"));
        setDone(true);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const shell = document.getElementById("main-content")?.parentElement;
    if (shell) shell.setAttribute("inert", "");

    let completed = false;
    const finish = () => {
      if (completed) return;
      completed = true;
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors (private mode)
      }
      tlRef.current?.kill();
      document.body.style.overflow = prevOverflow;
      shell?.removeAttribute("inert");
      window.dispatchEvent(new Event("portfolio:preloader-done"));
      setDone(true);
    };
    finishRef.current = finish;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", onKeyDown);

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      const timer = window.setTimeout(finish, 700);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("keydown", onKeyDown);
        document.body.style.overflow = prevOverflow;
        shell?.removeAttribute("inert");
      };
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });
      tlRef.current = tl;

      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          opacity: 0.15,
          duration: 0.55,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      }

      gsap.set(lineRefs.current, { opacity: 0, y: 6 });
      gsap.set(timelineRef.current, {
        opacity: 0,
        scale: 0.96,
        filter: "blur(8px)",
      });
      gsap.set(dotRef.current, { opacity: 0, scale: 0, xPercent: -50, yPercent: -50, y: 0 });
      gsap.set(floodRef.current, { scale: 0, opacity: 1 });
      gsap.set(playheadRef.current, { left: "0%" });

      // ACT 1: Soft calm terminal (0.0s -> 2.4s)
      tl.fromTo(
        terminalRef.current,
        { opacity: 0, y: 12, scale: 0.98, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.65,
          ease: "power3.out",
        }
      )
        .to(
          lineRefs.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            stagger: 0.5,
            ease: "power2.out",
          },
          0.42
        )
        // Dissolve terminal into timeline
        .to(
          terminalRef.current,
          {
            opacity: 0,
            scale: 0.96,
            filter: "blur(10px)",
            duration: 0.55,
            ease: "power2.inOut",
          },
          2.25
        )
        // ACT 2: Video timeline — real stop → cut → move rhythm (2.3s -> 5.05s)
        .to(
          timelineRef.current,
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.58,
            ease: "power3.out",
          },
          2.25
        );

      // Step playhead cleanly to each cut point, STOP, CUT, then move on
      let cursorTime = 2.65;
      CUT_POINTS.forEach((pct, i) => {
        const moveDur = 0.36;
        tl.to(
          playheadRef.current,
          {
            left: `${pct * 100}%`,
            duration: moveDur,
            ease: "power2.inOut",
          },
          cursorTime
        );
        cursorTime += moveDur + 0.1; // brief deliberate stop right on the frame
        tl.call(() => setCutsDone(i + 1), [], cursorTime);
        cursorTime += 0.16; // hold beat after cutting before gliding to next frame
      });

      // Finish gliding playhead to end of timeline
      tl.to(
        playheadRef.current,
        {
          left: "100%",
          duration: 0.32,
          ease: "power2.inOut",
        },
        cursorTime
      );
      const afterTimeline = cursorTime + 0.38;

      // ACT 3: Timeline condenses into ONE single luminous dot at center
      tl.to(
        timelineRef.current,
        {
          opacity: 0,
          scaleX: 0.08,
          scaleY: 0.14,
          filter: "blur(8px)",
          duration: 0.56,
          ease: "power3.inOut",
        },
        afterTimeline
      )
        .to(
          dotRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            ease: "power3.out",
          },
          afterTimeline + 0.2
        )
        // ACT 4: Single dot drops with gravity to the bottom edge
        .to(
          dotRef.current,
          {
            y: "49vh",
            scaleY: 1.35,
            scaleX: 0.85,
            duration: 0.58,
            ease: "power3.in",
          },
          afterTimeline + 0.62
        )
        // ACT 5: Expanding white flood fills entire screen -> pure white
        .to(
          dotRef.current,
          { scale: 0, opacity: 0, duration: 0.14, ease: "power2.out" },
          afterTimeline + 1.2
        )
        .to(
          floodRef.current,
          {
            scale: 1,
            duration: 0.88,
            ease: "power3.inOut",
          },
          afterTimeline + 1.18
        )
        // ACT 6: Seamless pure white fade away revealing the live Hero underneath
        .to(
          overlayRef.current,
          {
            opacity: 0,
            duration: 0.65,
            ease: "power2.inOut",
          },
          afterTimeline + 2.02
        );
    });

    return () => {
      ctx.revert();
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      shell?.removeAttribute("inert");
    };
  }, []);

  if (done) return null;

  const activeCuts = CUT_POINTS.slice(0, cutsDone);
  const boundaries = [0, ...activeCuts, 1];
  const segments = boundaries.slice(0, -1).map((start, idx) => ({
    start,
    width: boundaries[idx + 1] - start,
  }));

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading ck0xDev portfolio"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#0a0a0b] px-6 text-[#f5f4f1]"
    >
      {/* Subtle studio ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[48vh] w-[58vh] rounded-full bg-white/[0.045] blur-[110px]"
      />

      {/* ACT 1: Soft Minimal Terminal */}
      <div
        ref={terminalRef}
        className="absolute w-[min(90vw,460px)] overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.03] backdrop-blur-xl shadow-[0_32px_80px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3 font-mono text-[11px] text-neutral-400">
          <span>ck0x@studio</span>
          <span className="opacity-60">zsh</span>
        </div>
        <div className="space-y-3.5 p-6 font-mono text-xs sm:text-[13px]">
          {COMMANDS.map((item, idx) => (
            <div
              key={item.cmd}
              ref={(node) => {
                lineRefs.current[idx] = node;
              }}
            >
              <p className="text-[#f5f4f1]">{item.cmd}</p>
              <p className="mt-1 text-neutral-400/80">{item.out}</p>
            </div>
          ))}
          <span
            ref={cursorRef}
            aria-hidden="true"
            className="inline-block h-3.5 w-[2px] rounded-full bg-white/85"
          />
        </div>
      </div>

      {/* ACT 2: Soft Minimal Video Timeline */}
      <div
        ref={timelineRef}
        className="absolute w-[min(90vw,580px)] overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.03] p-5 backdrop-blur-xl shadow-[0_32px_80px_rgba(0,0,0,0.45)] sm:p-6"
      >
        <div className="mb-4 flex justify-between font-mono text-[10px] tabular-nums text-neutral-400">
          <span>00:00</span>
          <span>00:02</span>
          <span>00:04</span>
          <span>00:06</span>
        </div>

        <div className="relative">
          <div
            ref={playheadRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 bottom-0 z-20 w-px -translate-x-1/2 bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.45)]"
          >
            <span className="absolute -left-[3.5px] -top-1 h-2 w-2 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
          </div>

          <div className="relative flex h-12 w-full items-stretch">
            {segments.map((seg, idx) => (
              <div
                key={`${idx}-${seg.start}`}
                style={{ width: `${seg.width * 100}%` }}
                className="px-[3px] transition-[width,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <div className="flex h-full w-full items-center overflow-hidden rounded-lg border border-white/[0.18] bg-gradient-to-b from-white/[0.12] to-white/[0.05] px-2.5 font-mono text-[10px] text-white/75">
                  clip_0{idx + 1}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex h-7 items-center justify-between gap-[3px] px-1">
            {Array.from({ length: 44 }, (_, i) => {
              const h = (20 + Math.abs(Math.sin(i * 0.62)) * 68).toFixed(1);
              return (
                <span
                  key={i}
                  aria-hidden="true"
                  style={{ height: `${h}%` }}
                  className="w-[2px] rounded-full bg-white/25"
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* ACT 3 & 4: Single luminous dot that drops to the bottom */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 z-20 h-3.5 w-3.5 rounded-full bg-[#fafafa] shadow-[0_0_24px_rgba(255,255,255,0.8)]"
      />

      {/* ACT 5: Expanding white flood from bottom-center filling the entire viewport */}
      <div
        ref={floodRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-1/2 z-30 h-[260vmax] w-[260vmax] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#fafafa]"
      />

      {/* Subtle Skip button */}
      <button
        type="button"
        onClick={() => finishRef.current()}
        className="fixed bottom-6 right-6 z-40 cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] tracking-wide text-white/75 backdrop-blur-md transition-colors duration-200 hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        Skip
      </button>
    </div>
  );
}
