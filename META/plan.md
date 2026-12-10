Build a visually stunning, award-quality website for my mother, a nutritionist. Visual impact is the top priority, over page speed. It should feel like a high-end wellness brand, not a template.

## Source content
- Her current site is at https://mydietarysolutions.com/. Read every page and pull out all the text: bio, qualifications, services, testimonials, contact details, FAQs.
- Photos: [attached to this message / in the folder ./photos]. Look at each one and choose where it fits best. Tell me if any photo is low quality or doesn't match the look, and what kind of photo would work better.
- Extra or updated content: [paste any new text here, or write "none"]

## Tech
- Astro, with React islands where they help with rich interactive pieces.
- Animation: GSAP with ScrollTrigger, and/or Framer Motion, plus Lenis for buttery smooth scrolling.
- Tailwind CSS, or another approach of your choice, as long as the design is polished and consistent.
- Static site only, no backend. It must deploy to Cloudflare Pages or Netlify.
- Still use Astro's image optimisation for photos (it doesn't limit the visuals).
- Fully responsive. It must look just as good on a phone as on desktop.
- Respect prefers-reduced-motion for visitors who turn animations off.

## Visual direction
- Elegant, calm, premium: think luxury wellness, organic food brands, boutique clinics.
- Colours: use only the colour palette from the colour_scheme.md under the META folder
- Typography: a refined serif display font for headings, paired with a clean sans-serif for body text.
- Effects I'd like:
  - A cinematic hero: large photo or subtle video-like motion, text animating in word by word
  - Scroll-triggered reveals: fades, slides, image clip/mask reveals
  - Subtle parallax on images
  - Smooth page transitions (Astro View Transitions)
  - Hover effects on cards and buttons (magnetic buttons, image zoom, colour shifts)
  - Soft organic shapes or blob backgrounds, grain/noise texture, or botanical line illustrations where they fit
  - An animated testimonials carousel
  - Count-up numbers (years of experience, clients helped)
- Animations should feel smooth and intentional, never gimmicky or overwhelming.

## Pages
1. Home: hero, intro, services preview, stats, testimonials, call to action
2. About: her story, qualifications, philosophy
3. Services: each service presented beautifully [add prices if you want them shown]
4. Contact: phone, email, WhatsApp click-to-chat, map link, hours. Use mailto/tel links [or a Formspree form if I ask for one].

## SEO and basics
- A title and meta description per page, Open Graph image, sitemap, and alt text on all images.

## Process
1. First show me 2–3 design directions (palette, fonts, hero concept) and let me pick.
2. Then build the homepage fully and show me before doing the other pages.
3. Keep editable text (services, testimonials, contact details) in simple Markdown/JSON files.
4. Finish with a README explaining how to run the site, edit content and deploy it for free.