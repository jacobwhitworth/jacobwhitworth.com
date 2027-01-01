# jacobwhitworth.com

Personal website for Jacob Whitworth — built with Astro, React, Tailwind CSS v4, and `shadcn/ui`.

## Commands

| Command                | Action                                                          |
| :--------------------- | :-------------------------------------------------------------- |
| `npm install`          | Install dependencies                                            |
| `npm run dev`          | Start dev server (`astro dev --background` for background mode) |
| `npm run build`        | Build static production site to `./dist/`                       |
| `npm run preview`      | Preview the production build locally                            |
| `npm run check`        | Run Astro and TypeScript type checks                            |
| `npm run format:check` | Check Prettier formatting                                       |

## Structure

- `src/config/site.ts` — Single source of truth for identity, copy, navigation, and links
- `src/styles/global.css` — 7-token WCAG 2.2 palette mapped directly to `shadcn/ui` tokens & typography (`Schibsted Grotesk`)
- `src/layouts/Layout.astro` — Document shell, skip link, header, main, and footer
- `src/components/layout/` — Shared `Header.astro`, `MobileNav.tsx` (`shadcn` `Sheet` hydrated only on mobile via `client:media`), and `Footer.astro`
- `src/components/ui/` — `shadcn/ui` primitives (`button`, `separator`, `sheet`) and shared `ExternalLink.tsx`
- `src/lib/utils.ts` — Shared `cn` helper for `shadcn/ui`
- `src/pages/` — Site routes (`/`, `/coding`, `/art`, `/404`)
- `public/` — Static assets (favicons, `og-image.png`, `robots.txt`, `_headers`)
