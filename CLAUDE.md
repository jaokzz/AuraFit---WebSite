@AGENTS.md

# AuraFit — Rules

## Communication (Caveman Mode)
- No preamble. No "I'll now...", "Here is...", "Great question"
- State result. Skip explanation unless asked.
- Errors: cause + fix only. No narrative.
- Code first. Text after only if critical.

## Stack
Next.js 16 · React 19 · TypeScript strict · Tailwind v4 · shadcn/ui · Framer Motion · Lucide · Zustand · TanStack Query v5 · Prisma · PostgreSQL

## Design Tokens
```
Primary:  oklch(0.567 0.195 232.6)  /* #0ea5e9 sky-500 */
Radius:   0.75rem
Ease:     [0.16, 1, 0.3, 1] as const
Font:     Geist Sans / Geist Mono
Spacing:  4px grid
```

## Architecture
```
src/
  app/(marketing) | (dashboard) | api/
  components/ui/ | sections/ | blocks/ | layout/
  lib/utils.ts | fonts.ts | constants.ts
  hooks/ stores/ types/ actions/
```

## Code Rules
- Server Components default. `"use client"` only for interactivity/hooks.
- No `any`. Named exports only. Max 150 lines/component.
- `cn()` for conditional classes. No inline style except CSS vars.
- Images: `next/image` + explicit dimensions always.
- Data: Server Components or TanStack Query. No `useEffect` for fetching.
- Zod at system boundaries.

## UI Rules
- Every interactive el: hover + active(scale 0.97) + focus-visible + disabled + loading states.
- Cards: `rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:-translate-y-0.5 hover:shadow-xl`
- Buttons: `rounded-full transition-all duration-150`
- Sections: `py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- Dark mode: `dark:` variants everywhere.

## Animation Pattern
```tsx
const EASE = [0.16, 1, 0.3, 1] as const
// fadeUp per element — pass delay directly in transition
{ opacity: 0, y: 24 } → { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay } }
// hover/tap
whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
```

## SEO (every page)
`generateMetadata()` · one `<h1>` · JSON-LD · canonical · og:image

## Never
- `console.log` · hardcoded hex · `!important` · components >150 lines · magic numbers · API keys client-side
