"use client";

import { useState } from "react";
import { RULER_YEARS, TIMELINE_CLIPS } from "@/data/portfolio";

export function VideoTimeline() {
  const [activeId, setActiveId] = useState<string>(TIMELINE_CLIPS[0].id);
  const active =
    TIMELINE_CLIPS.find((c) => c.id === activeId) ?? TIMELINE_CLIPS[0];
  const playheadPct = active.leftPct + active.widthPct / 2;

  const workClips = TIMELINE_CLIPS.filter((c) => c.track === "Work");
  const studyClips = TIMELINE_CLIPS.filter((c) => c.track === "Study");

  return (
    <div data-reveal="" className="space-y-4">
      {/* Minimal NLE Timeline */}
      <div className="overflow-hidden rounded-2xl border border-border bg-surface/50">
        <div className="overflow-x-auto">
          <div className="min-w-[680px]">
            {/* Timecode ruler */}
            <div className="grid grid-cols-[96px_1fr] border-b border-border bg-surface/80">
              <div className="border-r border-border px-3 py-2 font-mono text-[10px] text-muted">
                Tracks
              </div>
              <div className="relative flex items-center justify-between px-4 py-2 font-mono text-[11px] tabular-nums text-muted">
                {RULER_YEARS.map((year) => (
                  <span key={year} className="relative">
                    {year}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 left-1/2 h-1.5 w-px -translate-x-1/2 bg-border-strong"
                    />
                  </span>
                ))}
              </div>
            </div>

            {/* Track lanes with gliding playhead */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-[96px] right-0 z-20"
              >
                <div
                  style={{ left: `${playheadPct}%` }}
                  className="absolute inset-y-0 w-px bg-foreground transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                  <span className="absolute -left-[4px] -top-[4px] h-2 w-2 rounded-full bg-foreground" />
                </div>
              </div>

              {/* V2: Work Track */}
              <div className="grid grid-cols-[96px_1fr] border-b border-border">
                <div className="flex items-center border-r border-border bg-surface/40 px-3 py-4 font-mono text-[11px] text-muted">
                  V2 · Work
                </div>
                <div className="relative h-14 px-2 py-2">
                  <div className="relative h-full w-full">
                    {workClips.map((clip) => {
                      const isActive = clip.id === activeId;
                      return (
                        <button
                          key={clip.id}
                          type="button"
                          aria-pressed={isActive}
                          onPointerEnter={() => setActiveId(clip.id)}
                          onFocus={() => setActiveId(clip.id)}
                          onClick={() => setActiveId(clip.id)}
                          style={{
                            left: `${clip.leftPct}%`,
                            width: `${clip.widthPct}%`,
                          }}
                          className={`absolute top-0 flex h-full cursor-pointer items-center justify-between gap-2 overflow-hidden rounded-lg border px-3 text-left transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            isActive
                              ? "z-10 border-foreground bg-foreground text-background shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
                              : "border-border-strong bg-surface-elevated text-foreground hover:border-foreground/50"
                          }`}
                        >
                          <span className="truncate text-xs font-medium">
                            {clip.shortTitle}
                          </span>
                          {clip.current && (
                            <>
                              <span
                                aria-hidden="true"
                                className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                  isActive ? "bg-background" : "bg-foreground"
                                }`}
                              />
                              <span className="sr-only"> (Current)</span>
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* V1: Study Track */}
              <div className="grid grid-cols-[96px_1fr]">
                <div className="flex items-center border-r border-border bg-surface/40 px-3 py-4 font-mono text-[11px] text-muted">
                  V1 · Study
                </div>
                <div className="relative h-14 px-2 py-2">
                  <div className="relative h-full w-full">
                    {studyClips.map((clip) => {
                      const isActive = clip.id === activeId;
                      return (
                        <button
                          key={clip.id}
                          type="button"
                          aria-pressed={isActive}
                          onPointerEnter={() => setActiveId(clip.id)}
                          onFocus={() => setActiveId(clip.id)}
                          onClick={() => setActiveId(clip.id)}
                          style={{
                            left: `${clip.leftPct}%`,
                            width: `${clip.widthPct}%`,
                          }}
                          className={`absolute top-0 flex h-full cursor-pointer items-center overflow-hidden rounded-lg border px-3 text-left transition-all duration-200 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            isActive
                              ? "z-10 border-foreground bg-foreground text-background shadow-[0_6px_16px_rgba(0,0,0,0.12)]"
                              : "border-border-strong bg-surface-elevated text-foreground hover:border-foreground/50"
                          }`}
                        >
                          <span className="truncate text-xs font-medium">
                            {clip.shortTitle}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="font-mono text-[11px] text-muted sm:hidden">
        Swipe horizontally to explore the timeline.
      </p>

      {/* Minimal active clip card */}
      <article
        key={active.id}
        aria-label="Selected timeline item"
        aria-live="polite"
        className="rounded-2xl border border-border bg-surface-elevated p-5 sm:p-6"
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline sm:gap-6">
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {active.title}
            </h3>
            <p className="mt-0.5 text-sm text-muted">{active.subtitle}</p>
          </div>
          <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
            {active.dateTimeEnd ? (
              <>
                <time dateTime={active.dateTimeStart}>
                  {active.period.split("–")[0].trim()}
                </time>
                {" – "}
                <time dateTime={active.dateTimeEnd}>
                  {active.period.split("–")[1]?.trim() ?? active.dateTimeEnd}
                </time>
              </>
            ) : (
              <time dateTime={active.dateTimeStart}>{active.period}</time>
            )}
          </span>
        </div>

        <p className="mt-4 w-full border-t border-border pt-4 text-sm leading-relaxed text-neutral-700">
          {active.description}
        </p>
      </article>
    </div>
  );
}
