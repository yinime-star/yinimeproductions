# Yinime Productions — Website Plan

A premium, cinematic, multi-page site for a Ghanaian film production company. Inspired by A24, Netflix, and high-end creative studios — minimal, dark, image-led, with editorial serif typography and a single bold ember accent.

## Design Direction

- **Theme**: Dark, cinematic. Charcoal backgrounds (`#1a1a1a` / `#2d2d2d`), soft off-white text, single ember accent (`#e85d3a`) used sparingly for CTAs, hover states, and the brand mark.
- **Typography**: Instrument Serif for oversized editorial headlines and titles; Work Sans for body, nav, and UI.
- **Motion**: Slow, confident — fade-ups on scroll, image scale on hover, smooth page transitions, marquee for project credits. Nothing flashy.
- **Layout**: Generous whitespace (well, "blackspace"), full-bleed imagery, asymmetric editorial grids, oversized type that breathes.
- **Cultural touch**: Subtle — a thin geometric accent line inspired by Adinkra/kente patterns used as a section divider, never decorative clutter.

## Pages & Structure

```
/              Home
/projects      Projects index
/projects/:id  Project detail (e.g. Rhythms of Resilience)
/about         About
/services      Services
/contact       Contact
```

Persistent thin top nav (logo left, links right), minimal footer with social + contact.

### Home
- Fullscreen hero with a **video slot** (placeholder loop now — you'll swap in your own footage). Dark gradient overlay.
- Oversized serif tagline: *"Visual stories that capture culture, identity, and impact."*
- Short intro paragraph below the fold
- **Featured Projects** — 3 large editorial cards, image-led, with hover zoom
- **Services snapshot** — 4 minimal items
- **CTA band** — "Watch our work" + "Get in touch"

### Projects
- Editorial grid (asymmetric — varied tile sizes) with thumbnail, title, year, category
- Hover: image scales, ember underline reveals
- Click → detail page with hero still, synopsis, stills gallery, credits block, and a "Next project" link

### Project Detail (Rhythms of Resilience seeded)
- Full-bleed hero image + title overlay
- Two-column layout: synopsis left, metadata (director, year, runtime, role) right
- Stills gallery (masonry)
- Credits list
- Next/prev project navigation

### About
- Large editorial intro: Ghanaian roots, storytelling focus
- Mission + Vision as two contrasting blocks
- Optional team/founder block (placeholder, easy to fill later)

### Services
- Four services as large editorial rows (alternating image/text):
  1. Documentary Filmmaking
  2. Video Production
  3. Event Coverage
  4. Creative Direction
- Each with a short descriptor and example imagery

### Contact
- Oversized headline + short invitation copy
- Two large action buttons:
  - **Email** — opens mail client (`mailto:`)
  - **WhatsApp** — opens chat (`wa.me/...`)
- Simple form (name, email, message) that opens the user's email client pre-filled via `mailto:` — no backend needed
- Location line (Accra, Ghana) and social links

## Content

I'll write all placeholder copy in a confident, editorial, cinematic voice — ready to ship, easy for you to refine. *Rhythms of Resilience* is included as the flagship project. You can replace email, WhatsApp number, and visuals after launch.

## Visuals

Cinematic stock imagery from Unsplash (royalty-free, hotlinked) for project thumbnails, hero stills, and service sections — all curated to match the dark, documentary, African-storytelling tone. Hero video uses a placeholder slot you can swap.

## Out of Scope (for now)

- No backend, no database, no auth
- No CMS — content lives in a typed data file you can edit directly
- No email sending service (form uses `mailto:` per your choice)

## Technical Notes

- Update the design system in `index.css` and `tailwind.config.ts`: charcoal background, ember accent, off-white foreground — all as HSL tokens.
- Add Instrument Serif + Work Sans via Google Fonts in `index.html`; expose as `font-serif` and `font-sans` Tailwind utilities.
- Add routes in `App.tsx` for `/projects`, `/projects/:id`, `/about`, `/services`, `/contact`.
- Project data: `src/data/projects.ts` — typed array consumed by index + detail pages.
- Shared components: `SiteNav`, `SiteFooter`, `PageTransition`, `RevealOnScroll` (IntersectionObserver), `ProjectCard`, `CtaBand`.
- Smooth in-view fade/slide animations via Tailwind keyframes (no heavy animation library).
- Fully responsive (mobile nav drawer using existing `sheet` component).
