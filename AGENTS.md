# AGENTS.md

Guidelines for working on Raghavendra Masanam's Computer Science portfolio.

## Vision & Content Integrity
- This is a personal Computer Science portfolio, **not** a documentation platform, dashboard, SaaS app, or blog engine.
- Never invent personal facts, employment history, certifications, accomplishments, fake projects, or placeholder social accounts.
- Personal info, navigation items, CS knowledge areas, projects, and optional articles belong in `src/data/` — avoid hardcoding personal details inside components.

## Stack & Conventions
- React 18 + Vite 6 + strict TypeScript + CSS Modules + CSS custom properties.
- Optional long-form technical notes live in `src/content/articles/*.mdx` and export a `meta` object.
- Prefer pure CSS transitions and lightweight React hooks over heavy runtime animation libraries. Respect `prefers-reduced-motion`.
- Hash-based section navigation (`#home`, `#about`, `#knowledge`, `#projects`, `#contact`) for clean static hosting on GitHub Pages.

## Design System
- Monochromatic palette defined exclusively in `src/styles/tokens.css` with `[data-theme="light"]` and `[data-theme="dark"]`.
- Typography: `Newsreader` (serif display), `Inter` (sans body/UI), `JetBrains Mono` (monospace technical metadata).
- Avoid neon colors, gradients, glassmorphism, excessive cards, fake terminals, or decorative icon clutter.

## Commands
- `npm run dev` — start local Vite dev server
- `npm run typecheck` — run `tsc --noEmit`
- `npm run build` — typecheck and produce static `dist/` bundle
- `npm run preview` — preview the production build locally
