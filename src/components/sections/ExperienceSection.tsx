import { VideoTimeline } from "@/components/ui/VideoTimeline";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="flex min-h-[100svh] flex-col border-t border-border bg-background pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto flex w-[85%] flex-1 flex-col">
        <div data-reveal className="w-full">
          <h2 className="text-3xl font-semibold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
            My Timeline
          </h2>
          <p className="mt-4 w-full text-sm leading-relaxed text-muted sm:text-base">
            Alongside my work and studies, I&apos;m currently learning machine
            learning and exploring new technologies every day — building from
            the ground up and growing one project at a time.
          </p>
          <p className="mt-3 w-full text-sm leading-relaxed text-muted sm:text-base">
            In the past few months, I built 2 small language models from scratch
            that run on CPU — make sure to check them out on my{" "}
            <a
              href="https://ollama.com/ck0x"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-medium text-foreground underline decoration-black/25 underline-offset-4 transition-colors duration-150 hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Ollama profile
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            .
          </p>
        </div>

        <div className="mt-8">
          <VideoTimeline />
        </div>
      </div>
    </section>
  );
}
