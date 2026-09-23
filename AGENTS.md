# AGENTS.md

This file provides guidance to agents when working with code in this repository.

## Project Overview
- **Stack**: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **Package Manager**: npm
- **Project Root**: `cts-environmental/`

## Commands
```bash
npm run dev      # Start development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Non-Obvious Patterns

### Tailwind v4 Configuration
- Uses `@import "tailwindcss"` in [`globals.css`](cts-environmental/src/app/globals.css:1) (not `@tailwind` directives)
- Custom CSS variables defined in `:root` for all colors (not Tailwind defaults)
- Path alias: `@/*` maps to `./src/*` in [`tsconfig.json`](cts-environmental/tsconfig.json:22)

### Design System (Anti-Glassmorphism)
- Sharp 2px border-radius everywhere (no rounded corners) - see [`globals.css`](cts-environmental/src/app/globals.css:100-108)
- Custom glass/glass-light classes use solid backgrounds with 1px borders
- Category colors defined in page components: `water: "#38BDF8"`, `soil: "#A3E635"`, `air: "#F59E0B"`, `specialist: "#A78BFA"`

### Video Handling
- Videos in [`public/videos/`](cts-environmental/public/videos/) directory
- Apply `grayscale(20%) contrast(1.1)` filter in [`globals.css`](cts-environmental/src/app/globals.css:132) for "gritty, authentic look"
- Hero videos use overlay gradients for text contrast

### Animation Patterns
- Use Framer Motion's `useInView` hook with `{ once: true, margin: "-100px" }` for scroll-triggered animations
- Custom `AnimatedSection` wrapper component in [`page.tsx`](cts-environmental/src/app/page.tsx:110)
- Client components marked with `"use client"` at top of file

### Component Structure
- Page components in [`src/app/[page]/page.tsx`](cts-environmental/src/app/)
- Shared components in [`src/components/`](cts-environmental/src/components/)
- Data/constants in [`src/data/`](cts-environmental/src/data/)
- Dynamic routes use `[id]` folder structure

### Fonts
- Inter and DM Sans loaded via `next/font/google` in [`layout.tsx`](cts-environmental/src/app/layout.tsx:7-17)
- CSS variables `--font-inter` and `--font-dm-sans` available for use
