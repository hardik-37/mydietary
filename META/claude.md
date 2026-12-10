# Nutritionist website: project guide

## What this is
A static marketing website for a nutritionist. No backend. Visual impact is the top priority, over page speed: it should feel like a high-end wellness brand, not a template.

## Tech
- Astro, with React islands where useful
- Tailwind CSS
- GSAP + ScrollTrigger and/or Framer Motion for animation; Lenis for smooth scrolling
- Astro View Transitions for page transitions
- Astro image optimisation (astro:assets) for all photos
- Deploys to Cloudflare Pages or Netlify as a static site

## Design rules
- Elegant, calm, premium wellness aesthetic
- Palette: only META/colour_scheme.md (wine #8C1D40 / #B23A5B, gold #C5A059 for rules and foil only, slate #2C3E50, ink #2E2E2E, blush #FAF7F8 / #F3ECEF, leaf #0B6B10 for small ticks and notes). Tokens are in src/styles/global.css.
- Direction: "The Diet Chart": the site is a letterhead diet-chart pad (ruled paper, gold letterhead, wine handwriting). See .impeccable/surfaces/.
- Fonts: Bodoni Moda (display serif), Mukta (body sans), Kalam (handwriting), self-hosted via @fontsource
- Animations should be smooth and intentional, never gimmicky
- Respect prefers-reduced-motion
- Must look as good on mobile as on desktop
- Alt text on every image; a title and meta description on every page

## Content
- Editable text (services, testimonials, contact details) lives in src/content/ as Markdown/JSON. Don't hardcode it in components.
- Photos go in src/assets/images/
- Contact uses mailto, tel and WhatsApp links (no backend forms)

## Commands
- npm run dev: local preview
- npm run build: production build