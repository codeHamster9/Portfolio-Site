# Portfolio Site

Personal portfolio for **Idan Sagi** — Senior Fullstack / Frontend Engineer.

## Stack

- **Next.js 16 (App Router) + React 19 + TypeScript**
- **Tailwind CSS 4** (PostCSS) + **shadcn/ui**-style primitives (Radix Slot, CVA)
- **TanStack Query**, **Zustand**, **React Hook Form + Zod**, **date-fns**
- **Vitest + Testing Library** (unit), **Playwright** (E2E)
- **ESLint + Prettier**, **Husky + lint-staged**, **Commitizen**
- GitHub Actions CI

## Commands

Run everything with **pnpm**:

```bash
pnpm install
pnpm dev          # Next dev server on http://localhost:3001
pnpm build        # production build (static-prerendered routes)
pnpm start        # serve production build on port 3001
pnpm lint         # eslint
pnpm format       # prettier --write
pnpm format:check # prettier --check
pnpm test         # vitest run
pnpm test:watch   # vitest watch
pnpm test:e2e     # playwright test
pnpm commit       # commitizen conventional commit prompt
```

## Structure

```text
src/
├── app/                  # Next.js App Router
│   ├── layout.tsx        # fonts, metadata, providers, site shell
│   ├── page.tsx          # home page
│   ├── not-found.tsx     # 404
│   ├── globals.css       # Tailwind + design tokens
│   └── icon.svg          # site icon
├── components/
│   ├── layout/           # SiteLayout, SiteRail
│   └── ui/               # shadcn/ui primitives
├── features/
│   └── home/
│       ├── components/   # Hero, CaseStudyList, StackSection
│       └── data/         # profile, case studies, stack, roles
├── providers/            # AppProviders (TanStack Query)
├── store/                # Zustand client state
├── lib/                  # utils (cn)
└── test/                 # Vitest setup
e2e/                      # Playwright specs
```

## Notes

- Path alias: `@/` → `src/`.
- The home page is statically prerendered at build time (`○ /`).
- Design tokens live in `src/app/globals.css` under `@theme inline` (`--color-neon-cyan`, `--color-neon-magenta`, `--color-neon-lime`, `--color-line`, etc.).
- Current design implements the dark **terminal workbench** direction (prototype D).
- Next.js may regenerate `AGENTS.md` / `next-env.d.ts`; `next-env.d.ts` is gitignored, `AGENTS.md` is kept clean in the tree.
