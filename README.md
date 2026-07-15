# Patrico Coffee

A cinematic, premium coffee brand website built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and Lucide icons.

## Design system

- **Palette:** Espresso `#2B1B12`, Dark Chocolate `#17100B`, Cream `#FAF6EF`, Warm Beige `#E8DCC5`, Soft Gold `#C9A15A`, Caramel `#A9673A`
- **Type:** Bricolage Grotesque (display) + Inter (body), loaded via `next/font/google`
- **Signature element:** the gold "pour line" divider (`components/ui/GoldDivider.tsx`) — a thin rule that fills like coffee settling into a cup as it scrolls into view.

## Structure

```
app/                  Routes, layout, global styles, metadata (SEO)
components/layout/    Navbar, Footer
components/sections/  The 11 homepage sections (Hero → Contact)
components/ui/        Reusable primitives (Button, Container, Reveal, etc.)
lib/                  data.ts (content) and utils.ts (helpers)
```

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Notes

- Images are pulled from Unsplash via `next/image` remote patterns — swap the URLs in `lib/data.ts` and the section files for real Patrico photography before launch.
- All animation respects `prefers-reduced-motion`.
- Update the metadata block in `app/layout.tsx` and the domain in `app/sitemap.ts` / `app/robots.ts` before deploying.
