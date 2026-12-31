"use client";

import Image from "next/image";
import { WORK_ITEMS } from "@/data/portfolio";

export function WorkSection() {
  return (
    <section
      id="work"
      className="flex min-h-[100svh] flex-col border-t border-border bg-background pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto flex w-[85%] flex-1 flex-col">
        <div data-reveal className="w-full">
          <h2 className="text-3xl font-semibold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
            My Work
          </h2>
          <p className="mt-4 w-full text-sm leading-relaxed text-muted sm:text-base">
            I am shifting all my works to the Studio website, which is currently
            under process — make sure to check our Studio and other works.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {WORK_ITEMS.map((item) => (
            <article key={item.url} data-reveal="">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/40 transition-colors duration-200 hover:border-foreground/30 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-white">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <span className="font-mono text-[11px] tabular-nums text-muted">
                      {item.index}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted">
                      {item.domain}
                      <span className="sr-only"> (opens in new tab)</span>
                    </p>
                  </div>

                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-1 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
