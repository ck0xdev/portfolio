import Image from "next/image";
import { CopyrightYear } from "@/components/ui/CopyrightYear";
import { FOOTER_WORK_LINKS, NAV_ITEMS, PROFILE, SITE_URL } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="flex min-h-[80svh] flex-col justify-between border-t border-border bg-surface/50 pt-16 pb-10 text-foreground sm:pt-20">
      {/* Monumental horizontally centered wordmark */}
      <div className="mx-auto flex w-[85%] flex-1 items-center justify-center overflow-hidden py-8">
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap text-center text-[clamp(3.6rem,17vw,16.5rem)] font-bold leading-[0.88] tracking-[-0.055em] text-foreground"
        >
          {PROFILE.handle}
        </p>
      </div>

      {/* 4-column footer links */}
      <div>
        <div className="mx-auto grid w-[85%] gap-10 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Image
              src={PROFILE.logo}
              alt={`${PROFILE.handle} Logo`}
              width={38}
              height={38}
              className="h-[38px] w-[38px] object-contain"
            />
            <div>
              <p className="text-sm font-medium text-foreground">{PROFILE.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {PROFILE.role} based in {PROFILE.location}.
              </p>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h2 className="font-mono text-[11px] font-normal text-muted">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-700">
              {NAV_ITEMS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-sm transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Selected Work */}
          <div>
            <h2 className="font-mono text-[11px] font-normal text-muted">Work</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-700">
              {FOOTER_WORK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h2 className="font-mono text-[11px] font-normal text-muted">Connect</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-700">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="rounded-sm transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {PROFILE.email}
                </a>
              </li>
              {PROFILE.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm transition-colors duration-150 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {social.label}
                    <span className="sr-only"> (opens in new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mx-auto mt-12 flex w-[85%] flex-col items-start justify-between gap-3 border-t border-border pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © <CopyrightYear /> {PROFILE.name} ({PROFILE.handle}). All rights reserved.
          </p>
          <p className="text-neutral-600">
            Made by{" "}
            <a
              href={SITE_URL}
              className="rounded-sm font-medium text-foreground underline decoration-black/25 underline-offset-4 transition-colors duration-150 hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              ck0x
            </a>{" "}
            &amp;{" "}
            <a
              href="https://studio-plexus.ck0x.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm font-medium text-foreground underline decoration-black/25 underline-offset-4 transition-colors duration-150 hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Studio Plexus
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
