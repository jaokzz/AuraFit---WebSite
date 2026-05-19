Scaffold a new Next.js 15 project for AuraFit from scratch.

**Steps to execute:**

1. Run: `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`

2. Install core dependencies:
```bash
npm install framer-motion lucide-react zustand @tanstack/react-query @tanstack/react-query-devtools zod
npm install @prisma/client prisma
npm install class-variance-authority clsx tailwind-merge
npm install next-themes
npm install geist
```

3. Install shadcn/ui:
```bash
npx shadcn@latest init
npx shadcn@latest add button card dialog input sheet dropdown-menu sonner skeleton tabs tooltip badge avatar separator scroll-area
```

4. Create folder structure:
```
src/
├── app/(marketing)/
├── app/(dashboard)/
├── app/api/
├── components/ui/        (shadcn — do not modify)
├── components/sections/
├── components/blocks/
├── components/layout/
├── lib/utils.ts
├── lib/fonts.ts
├── lib/constants.ts
├── hooks/
├── stores/
├── types/
└── actions/
```

5. Configure Geist font in `src/lib/fonts.ts`
6. Set up `next-themes` provider for dark mode
7. Configure Tailwind with custom design tokens from CLAUDE.md
8. Set up TanStack Query provider
9. Create base layout with Header + Footer skeleton
10. Initialize Prisma schema

$ARGUMENTS
