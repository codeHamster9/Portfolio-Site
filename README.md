# Portfolio Site

Personal portfolio for **Idan Sagi** — Senior Fullstack / Frontend Engineer.

## Stack

- **React 19 + TypeScript + Vite 8**
- **Tailwind CSS 4** + **shadcn/ui**-style primitives (Radix Slot, CVA)
- **React Router 7** (client-side routing)
- **TanStack Query**, **Zustand**, **React Hook Form + Zod**, **date-fns**
- **Vitest + Testing Library** (unit), **Playwright** (E2E)
- **ESLint + Prettier**, **Husky + lint-staged**, **Commitizen**
- GitHub Actions CI

## Commands

Run everything with **pnpm**:

```bash
pnpm install
pnpm dev          # start dev server
pnpm build        # typecheck + production build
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
├── app/                  # router setup
├── components/
│   ├── layout/           # site shell, header
│   └── ui/               # shadcn/ui primitives
├── features/
│   └── home/
│       ├── components/   # Hero, CaseStudyList, StackSection
│       └── data/         # profile, case studies, stack, roles
├── pages/                # route pages
├── providers/            # app providers (TanStack Query)
├── store/                # Zustand client state
├── lib/                  # utils (cn)
└── test/                 # Vitest setup
e2e/                      # Playwright specs
```

## Notes

- Path alias: `@/` → `src/`.
- Design tokens live in `src/index.css` under `@theme inline` (`--color-acid`, `--color-line`, `--color-panel`, etc.).
- The current home page implements the dark **workbench** direction from the layout prototype.
