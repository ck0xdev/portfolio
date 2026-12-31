import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CopyrightYear } from "@/components/ui/CopyrightYear";
import { PROFILE, SITE_URL } from "@/data/portfolio";

type MinimalPageShellProps = {
  children: ReactNode;
};

export function MinimalPageShell({ children }: MinimalPageShellProps) {
  return (
    <div className="flex min-h-[100svh] flex-col justify-between bg-background px-6 py-6 text-foreground sm:px-10">
      <header className="mx-auto flex w-[85%] items-center">
        <Link
          href="/"
          aria-label="Back to home"
          className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-black/10 bg-white/70 backdrop-blur-md transition-opacity duration-150 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Image
            src={PROFILE.logo}
            alt={`${PROFILE.handle} Logo`}
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
        </Link>
      </header>

      <main className="mx-auto flex w-[85%] flex-1 flex-col items-start justify-center py-16">
        {children}
      </main>

      <footer className="mx-auto flex w-[85%] flex-col items-start justify-between gap-2 border-t border-border pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center">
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
      </footer>
    </div>
  );
}
