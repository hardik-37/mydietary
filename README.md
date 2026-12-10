# My Dietary Solutions website

The website of Dr. Anjana Chugh's nutrition practice. It is a static site built with [Astro](https://astro.build): there is no server or database, so it can be hosted for free.

## Run it on your computer

You need [Node.js](https://nodejs.org) version 20 or newer.

```bash
npm install      # first time only
npm run dev      # opens a live preview at http://localhost:4321
npm run build    # builds the finished site into the dist/ folder
npm run preview  # previews the built site
```

## Edit the content

All text lives in `src/content/`. Edit these files and save; the preview updates on its own. Keep the quotes and commas exactly as they are: these are JSON files.

| File | What it holds |
|---|---|
| `site.json` | Name, phone, WhatsApp number, email, address, map link, opening hours, years and client counts, short bio, qualifications |
| `services.json` | The 5 programme groups: name, summary, who it's for |
| `plans.json` | The 13 individual plans (each gets a page at `/services/<slug>`): summary, introduction, who it's for, what you get, how it works, closing line, prices |
| `testimonials.json` | Client quotes and names (use real ones only) |
| `process.json` | The four "how we work" steps |
| `genetest.json` | The gene-test (nutrigenomics) section |
| `about.json` | Her philosophy, plus `story`: add her full story here, one paragraph per item, and it replaces the short bio on the About page |
| `sample-charts.json` | The **sample** diet charts in the homepage hero. Dr. Anjana should review every line. |

Notes:
- **Opening hours:** fill in `"hours"` in `site.json` (for example `"Mon–Sat, 10 am – 6 pm"`). While it is empty, the hours are hidden.
- **Prices:** stored in `plans.json` but hidden. Once Dr. Anjana confirms them, set `"showPrices": true` in `site.json` and each plan page shows its fee table. PCOS has no prices yet (`"price": null`).
- **Old links:** `public/_redirects` sends the old site's plan URLs (like `/weight-loss`) to the new plan pages.
- **WhatsApp:** `"whatsapp"` is the number in international format with no `+` or spaces (`918408005462`).

### Add her photos

1. Put the photos in `src/assets/images/`, for example `anjana-portrait.jpg` and `anjana-clinic.jpg`. Portrait shape (4:5) works best.
2. Open the component that shows the placeholder:
   - homepage hero: `src/components/DietChart.astro`
   - homepage About: `src/components/About.astro`
   - About page: `src/pages/about.astro`
3. Import the photo at the top, between the `---` lines:
   ```astro
   import portrait from '../assets/images/anjana-portrait.jpg';
   ```
   (Use `'../assets/...'` from both `components/` and `pages/`.)
4. Pass it to the `Portrait`, with a description:
   ```astro
   <Portrait src={portrait} alt="Dr. Anjana Chugh smiling in her clinic" />
   ```

Astro resizes and compresses the photos automatically when the site is built.

## Deploy it for free

### Option A: Cloudflare Pages
1. Put this folder in a GitHub repository.
2. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git** and choose the repository.
3. Set the build command to `npm run build` and the output directory to `dist`. Then deploy.
4. Under **Custom domains**, add `mydietarysolutions.com` and follow the DNS steps.

### Option B: Netlify
1. Put this folder in a GitHub repository.
2. In Netlify, go to **Add new site → Import an existing project** and choose the repository.
3. Set the build command to `npm run build` and the publish directory to `dist`. Then deploy.
4. Under **Domain management**, add `mydietarysolutions.com`.

Every time you push a change to GitHub, the site rebuilds and goes live within a minute or two.

## How it's built

- **Pages:** `src/pages/`: `index` (home), `about`, `services/index` (all programmes), `services/[slug]` (one page per plan, built from `plans.json`), `contact`, `404`. `og.astro` is the source for the share image `public/og.png`: after editing it, screenshot it at 1200×630 and save it over `public/og.png`.
- **Design:** "The Diet Chart" world: ruled letterhead paper, gold foil rules, wine handwriting (Kalam), Bodoni Moda headlines, Mukta body. The colours come only from `META/colour_scheme.md`. The full rules are in `DESIGN.md`, and the tokens are in `src/styles/global.css`.
- **Motion:** `src/scripts/motion.ts` (GSAP + ScrollTrigger, Lenis smooth scroll, Astro view transitions). Everything shows fully, with no animation, for visitors who turn motion off. Add `?still` to any URL to preview without animation.
- **SEO:** every page has a title, a meta description, Open Graph tags and a canonical link. The sitemap is generated at build (`/sitemap-index.xml`), and `public/robots.txt` points to it.
- **Contact:** there are no forms or backend. Booking opens WhatsApp with a ready-written message, and the `tel:` and `mailto:` links work on phones.
