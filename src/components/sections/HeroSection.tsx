import Image from "next/image";
import { HeroCanvas } from "@/components/visual/HeroCanvas";
import { RoleRotator } from "@/components/ui/RoleRotator";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex h-[100svh] min-h-[540px] w-full items-center justify-center overflow-hidden border-b border-border bg-[radial-gradient(ellipse_62%_56%_at_50%_42%,#ffffff_0%,#f7f7f7_52%,#ebebeb_100%)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_52%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] shadow-[inset_0_0_120px_rgba(0,0,0,0.06)]"
      />

      {/* Interactive dot grid cleared behind portrait */}
      <div className="pointer-events-none absolute inset-0 z-[2] [-webkit-mask-image:radial-gradient(ellipse_26%_36%_at_50%_48%,transparent_45%,black_100%)] [mask-image:radial-gradient(ellipse_26%_36%_at_50%_48%,transparent_45%,black_100%)]">
        <HeroCanvas />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[44%] z-[5] h-[54svh] w-[54svh] max-h-[560px] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[48%] z-[6] h-[44svh] w-[60vw] max-w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/[0.045] blur-3xl"
      />

      <h1 className="sr-only">
        {PROFILE.name} ({PROFILE.handle}) — {PROFILE.role}
      </h1>

      {/* Outlined wordmark behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex select-none items-center justify-center overflow-hidden px-4"
      >
        <span className="whitespace-nowrap text-[clamp(4.8rem,20.5vw,22rem)] font-bold leading-none tracking-[-0.055em] text-transparent [-webkit-text-stroke:1.5px_rgba(17,17,17,0.55)] drop-shadow-[0_14px_26px_rgba(0,0,0,0.07)]">
          {PROFILE.handle}
        </span>
      </div>

      {/* Grounded floor contact shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[15svh] left-1/2 z-[15] h-10 w-[34svh] max-w-[360px] -translate-x-1/2 rounded-[100%] bg-black/[0.16] blur-2xl sm:bottom-[17svh]"
      />

      {/* Foreground hero portrait */}
      <div className="relative z-20 flex h-full w-full -translate-y-6 items-center justify-center sm:-translate-y-8">
        <Image
          src="/images/hero.png"
          alt={`${PROFILE.name} (${PROFILE.handle})`}
          width={1024}
          height={1024}
          sizes="(max-width: 640px) 82vw, 540px"
          priority
          fetchPriority="high"
          className="h-[52svh] max-h-[540px] w-auto max-w-[82vw] object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.12)] drop-shadow-[0_42px_68px_rgba(0,0,0,0.10)] [-webkit-mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] sm:h-[58svh]"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-28 bg-gradient-to-t from-background via-background/40 to-transparent"
      />

      <RoleRotator />
      <ScrollIndicator />
    </section>
  );
}
