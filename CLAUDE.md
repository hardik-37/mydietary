# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Marketing site for **My Dietary Solutions**, the nutrition practice of Dr. Anjana Chugh (Pune and online). It replaces https://mydietarysolutions.com/. It is a static Astro build with no backend, deployed to Cloudflare Pages or Netlify.

## Commands

```bash
npm run dev      # dev server at http://localhost:4321
npm run build    # static build to dist/ (also the only "check": there is no linter or test suite)
npm run preview  # serve dist/
```

- Add `?still` to any URL to disable all entrance and scroll motion. Use it for screenshots, because otherwise captures catch elements mid-animation.
- `npx astro check` prompts to install `@astrojs/check` interactively. Don't run it unattended.

## Where truth lives

- `PRODUCT.md`: product facts (audience, positioning, real evidence, what must not be invented).
- `DESIGN.md` + `.impeccable/design.json`: the visual system ("The Diet Chart" world) with named rules.
- `.impeccable/surfaces/src-pages-index-astro.md`: the homepage direction contract.
- `META/plan.md`: the client brief.
- `META/colour_scheme.md`: the **only** allowed palette (user-pinned).
- `META/site-content/plans/`: the old site's 14 plan pages as copied. It is source material plus a README listing issues to confirm with the client.
- These docs were produced with the Impeccable design skill. For design work, follow `/impeccable` and run `impeccable detect` after UI edits. The hook in settings already does this.

## Architecture

**Content is data, never hard-coded.** Every page reads `src/content/*.json`:
- `site.json`: contact details, credentials and flags (`showPrices`, `hours`).
- `services.json`: the 5 programme groups.
- `plans.json`: 13 individual plans.
- `sample-charts.json`: the hero's illustrative diet charts.
- Also `testimonials.json`, `process.json`, `genetest.json` and `about.json`.

Components import these directly. Inner pages are built from content in two places:
- `src/pages/services/[slug].astro` generates one page per entry in `plans.json` via `getStaticPaths`.
- `services/index.astro` groups plans by `plan.group` (which matches `services.json` slugs).

**Layout and shared pieces:**
- `src/layouts/Base.astro` owns the head/SEO/OG tags, `<ClientRouter />` (view transitions), the nav, the footer, and the mobile sticky booking bar.
- Inner pages open with `PageHeader.astro` (letterhead sheet) and usually close with `CtaSheet.astro`.

**Motion is one script.** `src/scripts/motion.ts` exports `initSite()`, which Base runs on every `astro:page-load`. Each feature finds its elements by `data-*` hooks:
- `data-hero`, `data-split`, `data-chip`/`data-panel`, `data-ink`, `data-ink-scroll`
- `data-reveal`, `data-parallax`, `data-count`, `data-tabs`, `data-carousel`, `data-slip`, `data-magnetic`, `data-head-extra`

Rules for this script:
- Everything must register a teardown in `cleanups`. ScrollTriggers and Lenis are killed on `astro:before-swap`.
- Content must be visible without JS. Animations are `from` tweens applied only when `reduce()` is false, which covers both `prefers-reduced-motion` and `?still`.
- The hero animation has two branches: the homepage diet chart (chips present) and the inner-page `PageHeader` (no chips).

**Contact has no forms.** All booking goes through `https://wa.me/<site.whatsapp>?text=…` links with a pre-written message, plus `tel:` and `mailto:`. The hero and the contact slip build that message from the visitor's selections in `motion.ts`.

**Styling:**
- Tailwind v4 via `@tailwindcss/vite`. Tokens are in `@theme` in `src/styles/global.css`, and fonts are self-hosted with `@fontsource`.
- Most styling is component-scoped `<style>`. Classes passed into a child component need `:global(...)` in the parent.
- Shared primitives live in `global.css`: `.sheet` (ruled paper using `--rule`, 36px or 32px on mobile), `.perforated`, `.btn`, `.btn--ghost`, `.link-ink` and `.wrap`.

**Misc:**
- `public/_redirects` maps old site URLs (`/weight-loss` etc.) to `/services/<slug>`.
- `src/pages/og.astro` is the source for `public/og.png`: screenshot it at 1200×630. It is noindexed and excluded from the sitemap in `astro.config.mjs`.
- Portraits use `Portrait.astro`, which shows a labelled placeholder until it receives a `src` image from `src/assets/images/`.

## Design rules that are easy to break

Full rules are in DESIGN.md. These are the ones most often violated:
- **Colours:** only those in `META/colour_scheme.md`.
  - Wine `#8C1D40` is the handwriting and every action. Slate `#2C3E50` is print.
  - Gold is lines only: rules, clips and rings. Never text or fills.
  - Leaf green `#0B6B10` is margin ink (ticks, notes, one helix strand) plus the low-alpha leaf half of the paired leaf/wine desk glows (`--glow-leaf`/`--glow-wine`). Never a button, headline or solid fill.
- **Type:**
  - Bodoni Moda headlines are always split into a roman 600 clause and an `<em>` italic 400 clause.
  - Kalam is only for "handwritten" content (foods, questions, notes).
  - Mukta is for everything typeset. A "+" after a figure is set in Mukta 600.
- **Banned:** eyebrow/kicker labels above headings, Unicode glyphs as icons, hard offset shadows, rounded sheets. Use `Icon.astro` (the authored 24px set) for icons.
- **Spacing:** vertical spacing snaps to `var(--rule)`.

## Content truth

Never invent testimonials, client counts, prices, credentials or results. In particular:
- Sample diet charts must keep the SAMPLE stamp and their disclaimer.
- Prices stay hidden (`showPrices: false`) until the client confirms them.
- When a fact is missing, leave it out or show a dev-only placeholder (`import.meta.env.DEV`). Don't fill the gap.
