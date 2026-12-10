# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output) with React islands for rich interactive pieces; Tailwind CSS; GSAP + ScrollTrigger and/or Framer Motion; Lenis smooth scrolling; Astro View Transitions; `astro:assets` image optimisation. No backend. Deploys free to Cloudflare Pages or Netlify. (Source: `META/plan.md`, `META/claude.md`.)

## Users

Prospective clients of a nutritionist in Pune, India, plus online clients anywhere. Confirmed client groups:

- **Women's health:** PCOS, thyroid and hormonal issues.
- **Weight management:** anyone who wants sustainable weight loss or weight control.
- **Lifestyle disorders:** diabetes, hypertension and cholesterol, often medically motivated.
- **Nutrigenomics seekers:** people drawn specifically to a DNA-based nutrition plan.

They come to the site to judge whether Dr. Anjana can be trusted with their health, understand what a programme involves, and get in touch.

## Product Purpose

The marketing website for **My Dietary Solutions**, the practice of Dr. Anjana Chugh. It replaces the current site at https://mydietarysolutions.com/. Success means a visitor leaves convinced of her credibility and contacts her by phone, WhatsApp or email to book a consultation.

## Positioning

Dr. Anjana Chugh holds a PhD in nutrition and was a gold medallist in her M.Sc. She is also a certified **Nutrigenomics Counsellor** and offers gene tests that build a nutrition plan from the client's own DNA. Her stance is "Food as Medicine": natural, practical dietary changes for lifestyle disorders, not one-size-fits-all diets. She has more than 10 years of clinical experience and over 1,000 happy clients.

## Operating Context

- Consultations happen **in person** at the clinic (A building, Laburnum Park, Magarpatta City, Hadapsar, Pune) **and online**.
- The process has four steps: understanding you → assessment & analysis → personalised nutrition plan → ongoing support & follow-ups.
- Visitors arrive mainly on phones. Contact is via `tel:`, WhatsApp click-to-chat and `mailto:` links; there are no backend forms.

## Capabilities and Constraints

- **Pages:** Home (hero, intro, services preview, stats, testimonials, call to action), About (story, qualifications, philosophy), Services, Contact.
- **Programmes on the current site:** Weight Management, Women Packages, General Packages, Diet Plan / Package, Gene Test (nutrigenomics).
- **BMI calculator:** exists on the current site; whether to keep it is **undecided**.
- Editable content (services, testimonials, contact details) lives in Markdown/JSON under `src/content/`, never hard-coded in components.
- **SEO:** a title and meta description on every page, an Open Graph image, a sitemap, and alt text on every image.
- Must respect `prefers-reduced-motion` and be fully responsive.
- **Open:** prices (not decided whether to show them), opening hours, the WhatsApp number (presumably the same as the phone number; to confirm), the full "Read More" bio text, and FAQs (none found on the current site).

## Brand Commitments

- **Name:** "My Dietary Solutions" leads, matching the domain. Dr. Anjana Chugh is the named expert.
- **Palette (binding, user-set):** use only the colours in `META/colour_scheme.md`: wine `#8C1D40` / `#B23A5B`, gold `#C5A059`, slate `#2C3E50`, deep-green glow `#0B6B10`, and blush and sage off-whites.
- **Type (binding, user-set):** a refined serif display face for headings, paired with a clean sans-serif for body text.
- **Feel (user-set):** elegant, calm, premium, like a high-end wellness brand and not a template. Visual impact takes priority over page speed. Animation must feel intentional, never gimmicky.

## Evidence on Hand

- **Credentials (from the current site):** Ph.D. Nutrition; M.Sc. Foods & Nutrition (gold medallist); Certified Nutrigenomics Counsellor; dietetics internship at PGI Chandigarh. The current site misspells "Nutrition" as "Nutritiom"; fix this.
- **Stats:** 10+ years of clinical experience; 1,000+ happy clients.
- **Testimonials (real, three):** Sanyogita Yadav, Snigdha Ahuja, Anamika Singh (the text is on the current site).
- **Contact:** +91 8408005462 · anjana.chugh0132@gmail.com · the Pune address above.
- **Photos:** not yet in the project. `META/plan.md` refers to `./photos`, which does not exist yet.
- **Do not fabricate** further testimonials, client counts, press mentions, prices, certifications or before/after results.

## Product Principles

1. **Credibility first.** Real qualifications, the PhD and the nutrigenomics speciality carry the persuasion. Never invent proof.
2. **Personal, not clinical-cold.** The practice is one expert who knows each client's body, lifestyle and genes.
3. **Science that feels gentle.** Nutrigenomics is the distinctive mechanism, explained in plain, reassuring language.
4. **Every page ends in an easy next step.** Calling, WhatsApp or email should always be one tap away, especially on mobile.

## Accessibility & Inclusion

Respect `prefers-reduced-motion` with full non-animated fallbacks. Add alt text to every image. The audience includes older and health-anxious visitors, so keep body text readable and contrast comfortable.
