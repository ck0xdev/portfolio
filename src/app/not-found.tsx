import Link from "next/link";
import { MinimalPageShell } from "@/components/layout/MinimalPageShell";

export default function NotFound() {
  return (
    <MinimalPageShell>
      <p className="font-mono text-xs tabular-nums text-muted">404</p>
      <h1 className="mt-3 text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm font-medium text-background transition-opacity duration-150 hover:opacity-85 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Back to home
        </Link>
        <Link
          href="/#contact"
          className="inline-flex items-center justify-center rounded-full border border-border-strong bg-transparent px-6 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-foreground hover:bg-surface active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Contact
        </Link>
      </div>
    </MinimalPageShell>
  );
}
