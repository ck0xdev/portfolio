import { ParticlePortrait } from "@/components/visual/ParticlePortrait";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-[100svh] w-full flex-col border-t border-border bg-background pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="mx-auto flex w-[85%] flex-1 flex-col gap-10">
        <div data-reveal>
          <h2 className="text-3xl font-semibold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl">
            Who am i?
          </h2>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div
            data-reveal
            className="max-w-2xl space-y-5 text-base leading-[1.7] text-neutral-700 sm:text-[17px] lg:col-span-6"
          >
            <p>
              I&apos;m Chintan Kukadiya (CK), a web developer, designer and
              video editor based in Surat, Gujarat. I completed my schooling at
              Harikrushna Vidhyalaya, Surat, and earned my Bachelor of Computer
              Applications (BCA) from Veer Narmad South Gujarat University in
              2026. I further strengthened my foundation through a six-month web
              development internship at Sughosh Technolab, Surat.
            </p>
            <p>
              I currently work as a wedding video editor at Studio X and take on
              freelance web development and design projects. This blend of
              technology and visual storytelling shapes my approach: work that
              is clean, functional and thoughtfully crafted. We are also
              building our own venture,{" "}
              <a
                href="https://studio-plexus.ck0x.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm font-medium text-foreground underline decoration-black/25 underline-offset-4 transition-colors duration-150 hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Studio Plexus
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              .
            </p>
            <p>
              Beyond client work, I enjoy exploring how things work from the
              ground up. I have built two language models from scratch that can
              run on a CPU, and I continue to learn new technologies every day,
              using AI as a partner in that process.
            </p>
          </div>

          <div
            data-reveal
            className="flex min-h-[340px] items-center justify-center lg:col-span-6 lg:min-h-[420px]"
          >
            <ParticlePortrait />
          </div>
        </div>
      </div>
    </section>
  );
}
