# Raghavendra Masanam — Computer Science Portfolio

A personal Computer Science portfolio built with a minimal, monochromatic, editorial design.

> *"A collection of my understanding, experiments and projects in Computer Science."*

## Stack

- **React 18** + **TypeScript** (strict mode)
- **Vite 6** + **CSS Modules** + CSS custom properties
- **MDX** (`@mdx-js/rollup`) for optional technical notes
- **Lucide React** for minimal UI icons
- Static output deployed to **GitHub Pages** (no backend or database)

## Local Development

```bash
npm install
npm run dev       # Start local Vite dev server
npm run typecheck # Run TypeScript checks (tsc --noEmit)
npm run build     # Typecheck and build static bundle into dist/
npm run preview   # Preview the production build locally
```

## Customizing Content

All personal information, navigation, CS areas, projects, and articles live outside UI components.

### 1. Personal Info & About Biography

Edit `src/data/profile.ts` to update your biography, remove the placeholder notice, or add future social links:

```ts
aboutPlaceholder: {
  notice: '', // Clear once you add your own biography
  paragraphs: [
    'Your first paragraph here.',
    'Your second paragraph here.',
  ],
},
additionalLinks: [
  // { label: 'LinkedIn', href: 'https://...', handle: 'your-handle' },
],
```

### 2. Knowledge Areas & Inline Interests

Edit `src/data/knowledge.ts`:

- `INLINE_INTERESTS` — displayed inline in the hero section.
- `KNOWLEDGE_AREAS` — displayed in the Knowledge section and indexed in global search (`Ctrl+K` / `Cmd+K`).

### 3. Adding Projects

Add real entries to the `PROJECTS` array in `src/data/projects.ts`. When the array is empty, the site shows a clean empty state linking to GitHub.

```ts
{
  id: 'my-project',
  title: 'Project Title',
  year: '2026',
  status: 'completed', // 'active' | 'completed' | 'experiment' | 'archived'
  summary: 'Short one-sentence description.',
  problem: 'The problem this project addresses.',
  approach: 'How it was designed and implemented.',
  technologies: ['TypeScript', 'React'],
  learnings: 'Challenges encountered and key takeaways.',
  repositoryUrl: 'https://github.com/raghavendraa779/my-project',
  liveUrl: 'https://example.com', // optional
}
```

### 4. Adding Optional MDX Technical Notes

Place `.mdx` files in `src/content/articles/`. They are automatically discovered, indexed in global search, and opened in a lightweight reader modal when selected.

Each `.mdx` file must export a `meta` object matching `ArticleMeta`:

```mdx
export const meta = {
  slug: 'virtual-memory-notes',
  title: 'Notes on Virtual Memory',
  summary: 'A concise overview of paging, page tables, and TLB lookups.',
  date: '2026-12-22',
  area: 'Operating Systems',
  readingTime: '4 min read',
};

## Why Virtual Memory Exists

Write standard Markdown or JSX here.
```

### 5. Design Tokens & Themes

Monochromatic light and dark palettes, typography (`Newsreader`, `Inter`, `JetBrains Mono`), spacing, and motion curves are defined in `src/styles/tokens.css`.

## GitHub Pages Deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys `dist/` automatically on pushes to `main` (and supports manual runs via `workflow_dispatch`).

It automatically resolves `VITE_BASE_PATH` from the repository name:

- **User site** (`raghavendraa779.github.io`) → `VITE_BASE_PATH=/`
- **Project repository site** (e.g., `portfolio`) → `VITE_BASE_PATH=/portfolio/`

### Repository Setup

1. Push this project to a GitHub repository on the `main` branch.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. Trigger a push to `main` (or run the **Deploy to GitHub Pages** workflow manually).

To test a subpath build locally:

```bash
# PowerShell
$env:VITE_BASE_PATH='/portfolio/'; npm run build; Remove-Item Env:VITE_BASE_PATH
```

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD
├── public/favicon.svg             # Minimal monochromatic favicon
├── src/
│   ├── app/providers/             # ThemeProvider (system + localStorage)
│   ├── components/
│   │   ├── articles/              # MDX article reader modal
│   │   ├── layout/                # PageShell, Header, Footer
│   │   ├── navigation/            # NavLinks, MobileMenu
│   │   ├── projects/              # Expandable ProjectItem
│   │   ├── search/                # Global SearchModal (Ctrl/Cmd+K)
│   │   ├── sections/              # Hero, About, Knowledge, Projects, Contact
│   │   └── ui/                    # ThemeToggle, SectionHeader
│   ├── data/                      # Profile, navigation, knowledge, projects, articles
│   ├── hooks/                     # useActiveSection, useReveal, useKeyboardShortcut
│   ├── lib/                       # Client-side search indexing & scoring
│   ├── styles/                    # tokens.css, reset.css, global.css
│   └── types/                     # Strict TypeScript interfaces
├── AGENTS.md
├── index.html
├── tsconfig.json
└── vite.config.ts
```
