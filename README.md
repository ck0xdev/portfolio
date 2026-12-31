# ck0xDev Portfolio

Personal portfolio of **Chintan Kukadiya (`ck0xDev`)** — Web Developer, Web Designer, and Video Editor based in Surat, Gujarat, India. Built with Next.js App Router, Turbopack, Tailwind CSS v4, GSAP, and Lenis.

Live site: [https://ck0x.me](https://ck0x.me)

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack, `cacheComponents: true`)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4
- **Motion & Interaction:** GSAP (`ScrollTrigger`), Lenis smooth scrolling, HTML5 Canvas (dot grid & particle portrait)
- **Contact Form:** Web3Forms API with hCaptcha verification
- **Typography:** `Space Grotesk` and `JetBrains Mono` via `next/font/google`

## Folder Structure

```text
├── public/
│   ├── images/              # Hero portrait, project previews, logos, OG image
│   ├── llms.txt             # Concise AI/LLM crawler summary
│   └── llms-full.txt        # Extended factual reference for AI retrieval
├── src/
│   ├── app/
│   │   ├── error.tsx        # Route error boundary (MinimalPageShell)
│   │   ├── global-error.tsx # Root error boundary
│   │   ├── globals.css      # Design tokens & base styles
│   │   ├── layout.tsx       # Root layout, fonts, metadata
│   │   ├── manifest.ts      # Web app manifest
│   │   ├── not-found.tsx    # Custom 404 page (MinimalPageShell)
│   │   ├── page.tsx         # Homepage & JSON-LD structured data
│   │   ├── robots.ts        # Crawler directives (incl. AI search bots)
│   │   └── sitemap.ts       # Static XML sitemap
│   ├── components/
│   │   ├── layout/          # Navbar, Footer, SmoothScroll, MinimalPageShell
│   │   ├── sections/        # Hero, About, Work, Experience, Contact sections
│   │   ├── ui/              # ContactForm, VideoTimeline, RoleRotator, Preloader, etc.
│   │   ├── visual/          # HeroCanvas, ParticlePortrait
│   │   └── liquid-glass/    # GlassLayer shader surface used by Navbar
│   ├── data/
│   │   └── portfolio.ts     # Single source of truth for profile, work, timeline, nav
│   └── lib/
│       └── seo.ts           # Metadata & JSON-LD @graph builders
├── .env.example             # Optional public environment variable template
└── next.config.ts           # Next.js config, redirects & security headers
```

## Scripts

```bash
npm run dev      # Start development server with Turbopack
npm run build    # Create production build
npm run start    # Serve production build locally
npm run lint     # Run ESLint (Next.js core-web-vitals + TypeScript)
```

## Environment Variables

Copy `.env.example` to `.env.local` if you want to override the default public Web3Forms key:

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=
```

No server-side secrets are required.

## Deployment

Designed for zero-config deployment on Vercel (or any Node.js host supporting Next.js 16):

1. Push the repository to a Git remote (GitHub/GitLab/Bitbucket).
2. Import the project in Vercel and optionally set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
3. `next.config.ts` permanently redirects `ck0xdev.vercel.app` to `https://ck0x.me` and sets security headers across all routes.
4. Run `npm run lint` and `npm run build` before deploying to verify TypeScript, ESLint, and static prerendering (`/`, `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`).
