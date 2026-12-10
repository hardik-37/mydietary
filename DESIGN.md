---
name: My Dietary Solutions
description: A letterhead diet-chart pad, written by hand in wine ink and printed in slate.
colors:
  wine: "#8C1D40"
  wine-light: "#B23A5B"
  gold: "#C5A059"
  slate: "#2C3E50"
  ink: "#2E2E2E"
  paper: "#FAF7F8"
  desk: "#F3ECEF"
  blush: "#F6F2F4"
  blush-deep: "#EFE7EB"
  print-white: "#FFFFFF"
  leaf: "#0B6B10"
typography:
  display:
    fontFamily: "Bodoni Moda Variable, Bodoni Moda, Didot, serif"
    fontSize: "clamp(2.6rem, 4.7vw, 4.6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bodoni Moda Variable, Bodoni Moda, Didot, serif"
    fontSize: "clamp(2.2rem, 4.2vw, 3.8rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bodoni Moda Variable, Bodoni Moda, Didot, serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
  quote:
    fontFamily: "Bodoni Moda Variable, Bodoni Moda, Didot, serif"
    fontSize: "clamp(1.6rem, 2.9vw, 2.6rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  hand:
    fontFamily: "Kalam, cursive"
    fontSize: "clamp(1.25rem, 1.9vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Mukta, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Mukta, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.18em"
rounded:
  focus: "2px"
  stamp: "3px"
  bar: "6px"
  pill: "40px"
  round: "50%"
spacing:
  rule: "36px"
  rule-half: "18px"
  rule-three-quarter: "27px"
  rule-one-half: "54px"
  rule-double: "72px"
  rule-triple: "108px"
  gutter: "clamp(20px, 5vw, 72px)"
components:
  button-primary:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.stamp}"
    padding: "1.05em 1.5em"
  button-primary-hover:
    backgroundColor: "{colors.wine-light}"
    textColor: "{colors.paper}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.wine}"
    rounded: "{rounded.stamp}"
    padding: "1.05em 1.5em"
  button-ghost-hover:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.paper}"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.wine}"
    rounded: "{rounded.pill}"
    padding: "0.62em 1.15em"
  chip-selected:
    backgroundColor: "{colors.wine}"
    textColor: "{colors.paper}"
  input-handwritten:
    backgroundColor: "transparent"
    textColor: "{colors.wine}"
    typography: "{typography.hand}"
    padding: "4px 2px"
  tab-index:
    backgroundColor: "{colors.blush-deep}"
    textColor: "{colors.slate}"
    padding: "14px 28px 12px"
  tab-index-selected:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.wine}"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.slate}"
---

# Design System: My Dietary Solutions

## Overview

**Creative North Star: "The Diet Chart"**

The site is the pad a client takes home from a consultation: sheets of blush letterhead paper, ruled in faint slate every 36px, lying slightly askew on a warmer desk. A gold-foil rule and the practice's apple mark (from the client's logo) head the pad. Two inks do all the writing. Wine is the doctor's hand, set in Kalam for what she writes and in wine for every mark and action. Slate is the print, set in Mukta for everything typeset. Bodoni Moda supplies the letterhead's voice for headlines, with the second clause of each headline dropped into italic.

Paper objects carry the page: perforated tear-off edges, gold paper clips holding photo prints, a wine pushpin on testimonial notes, index tabs cut into a sheet's top edge, a rubber-stamped SAMPLE, and small green margin marks (ticks, notes, hand-drawn arrows). Every vertical measure snaps to the ruling, so type, rows and section padding land on the lines. Sheets sit at small rotations (between -0.8deg and 0.6deg) and straighten on narrow screens. Motion follows the pen: ink writes itself on from left to right, sheets arrive and turn, and with reduced motion the ink is already written.

The palette is pinned by the client to META/colour_scheme.md. No colour outside it enters the system.

**Key Characteristics:**
- Ruled paper sheets on a blush desk; the 36px rule (32px under 720px) is the spatial unit.
- Two inks: wine (hand, marks, actions) and slate (print). Ink-black for long reading text.
- Bodoni Moda headlines with an italic second clause; Kalam for anything "written"; Mukta for print.
- Gold is foil only: rules, clips, one helix strand.
- Leaf green is the margin pen and half of the paired desk glow (leaf where light enters, wine where it settles).
- Small tilts, soft wine-tinted paper shadows, nothing glassy except the fixed chrome.

## Colors

A two-ink letterhead palette: wine and slate on blush paper, with gold foil and a green margin pen.

### Primary
- **Doctor's Wine** (wine): the hand. Headlines, handwritten chart entries, buttons, chips, links, focus rings, selection, the caret and the scrollbar thumb. The one action colour. At 13% alpha it lays a faint radial glow into one corner of each desk (hero, page headers, gene, contact, footer; testimonials carries a lone leaf glow), always paired with a leaf glow in the opposite corner.
- **Wine Wash** (wine-light): hover state of the primary button, the highlight on the pushpin, the scrollbar thumb. Never a resting fill.

### Secondary
- **Slate Print** (slate): typeset print. Body copy, time labels, form legends, the letterhead name line, the SAMPLE stamp, dotted fill-in blanks. The ruling itself is slate at 13% alpha.

### Tertiary
- **Gold Foil** (gold): the letterhead double rule, the hairline under the scrolled nav, top rules on lists and dialogue sheets, the paper clips, one strand of the helix. Always a line, never a fill or a text colour.
- **Margin Leaf** (leaf): ink only. Ticks beside qualifications, the short handwritten "why" notes in the chart's margin, and the hand-drawn SVG arrows that lead them. Also one strand of the gene helix (paired with a gold strand), and the leaf half of every paired desk glow. Never a button, headline or solid fill. The About sheet is set on Sage paper (#FAFBF6), the palette's own About ground.

### Neutral
- **Pad Paper** (paper): every sheet, the footer, the selected index tab, chip resting fill, the fixed chrome when scrolled (at 92% alpha).
- **Blush Desk** (desk): the page ground behind the sheets; also the colour punched through the perforations.
- **Blush** (blush) and **Blush Deep** (blush-deep): the gene section's desk gradient, unselected index tabs, photo placeholder hatching.
- **Print White** (print-white): the border and caption strip of photo prints only.
- **Ink Black** (ink): long reading text that is not part of the pad's print layer: process answers, programme summaries, testimonial quotes, list items.

### Named Rules
**The Two Inks Rule.** Wine is the hand and slate is the print. Anything written, marked or tapped is wine; anything typeset is slate (or ink-black for long reading). A third text colour is a defect.

**The Foil Is a Line Rule.** Gold draws rules, clips and rings. It never fills a surface and never sets text.

**The Margin Pen Rule.** Leaf green is the second pen and the light on the desk. As ink it marks the margin (ticks, short handwritten notes, hand-drawn arrows) and draws one strand of the gene helix. As light it is the leaf half of the original site's paired glow: leaf (13% alpha) in the corner where light enters, wine in the opposite corner, on the hero desk, page headers, the gene desk, the contact desk and the footer. It never becomes a button, a headline, text larger than a margin note, or a solid fill.

## Typography

**Display Font:** Bodoni Moda Variable (with Didot, serif), optical sizing on
**Body Font:** Mukta (with system-ui, sans-serif), weights 400 / 500 / 600
**Hand Font:** Kalam (with cursive), weight 400

**Character:** A Didone letterhead over a plain Devanagari-friendly sans print, interrupted by a real hand. The contrast between engraved Bodoni and loose Kalam is the doctor-and-patient relationship in type.

### Hierarchy
- **Display** (600, clamp(2.6rem, 4.7vw, 4.6rem), 1): the letterhead headline only, wine, balanced wrap. Its second clause is italic at 400.
- **Headline** (600, clamp(2.2rem, 4.2vw, 3.8rem), 1.04): section headlines, wine, balanced, italic 400 second clause. Headlines that sit inside a sheet run one step larger (clamp(2.3rem, 4.4vw, 4rem), 1.02).
- **Title** (600, 1.45–1.5rem, 1.2): finding terms, contact line names, the credential line (500). Wine.
- **Quote** (400 italic, clamp(1.6rem, 2.9vw, 2.6rem), 1.25): testimonials and programme summaries (500, upright). Ink-black.
- **Hand** (400, clamp(1.25rem, 1.9vw, 1.6rem), 1.25): chart entries, consultation questions (up to 3rem), signatures, "For:" lines, the name field. Wine; margin notes in leaf at 1.05rem.
- **Body** (400, 18px, 1.6; on sheets line-height snaps to the 36px rule): slate, max 46–62ch.
- **Label** (600, 0.78–0.8rem, 0.16–0.2em, uppercase): chart time labels, form legends, the "Qualifications" list heading, the letterhead name line (500, 0.95rem). Slate. Labels name the thing beside or below them; they never sit above a headline.

### Named Rules
**The Italic Second Clause Rule.** Every Bodoni headline is split into a roman 600 clause and an italic 400 clause ("Food as medicine, *written for you.*").

**The Plain Plus Rule.** A "+" after a figure ("1,000+") is set in Mukta 600 in the figure's colour, never in Bodoni or Kalam, so it reads as a sign rather than an ornament.

**The Written Is Kalam Rule.** If the copy is something the doctor or client would write by hand (food, a question, a name, a note), it is Kalam in wine. Typeset copy never borrows Kalam for flavour.

## Layout

The page is a desk with sheets laid on it. Content sits in a centred wrap of min(1280px, 100% minus two gutters); the hero and nav widen to 1440px. Gutters are clamp(20px, 5vw, 72px).

All vertical rhythm is in multiples of the rule: section padding runs 2–3 rules, sheet padding 1.25–1.75 rules, gaps 0.5–0.75 rules, and body line-height on sheets equals the rule so text lands on the lines. Under 720px the rule tightens to 32px and everything follows.

Compositions are asymmetric two-column grids (7/5, 5/7, 4/8, 2/7) that collapse to one column at 860px. The hero is a wide sheet beside a narrow right margin column holding the clipped portrait, credentials and action; below 860px the margin dissolves into the flow and the portrait clips to the sheet's top right corner. Below 1000px the nav collapses to a menu sheet and a sticky bottom action bar appears, hiding as the contact section arrives.

Breakpoints in use: 1100px (chart rows fold the note under the food), 1000px (chrome), 860px (single column), 760px, 720px (rule), 560px (chart rows stack).

## Elevation & Depth

Depth is physical paper, not interface layers. Sheets lift off the desk with a soft wine-tinted drop; photo prints and clips cast short, darker shadows because they sit on top of the sheet. Buttons carry a low wine glow like wet ink. Tilt (rotate) is part of depth: a sheet's rotation, its shadow and its paper grain read together. A faint fractal paper grain (multiply, 32%) lies over the whole page. The only blur is the fixed chrome (nav when scrolled, mobile bar), at 10px over paper at 92–94%.

### Shadow Vocabulary
- **Sheet** (`0 1px 0 rgba(140,29,64,.06), 0 24px 48px -12px rgba(140,29,64,.18), 0 8px 16px -8px rgba(0,0,0,.08)`): every pad sheet.
- **Print** (`0 2px 2px rgba(0,0,0,.05), 0 22px 40px -14px rgba(44,62,80,.35)`): photo prints.
- **Ink glow** (`0 10px 22px -10px rgba(140,29,64,.6)`, hover `0 16px 30px -12px rgba(140,29,64,.65)`): the primary button.
- **Hardware** (`1px 2px 2px rgba(0,0,0,.15)` clip; `0 3px 4px rgba(0,0,0,.25)` pin): small metal objects on the paper.
- **Foil hairline** (`0 1px 0 rgba(197,160,89,.45)`): the nav's lower edge once scrolled.

### Named Rules
**The Paper Lifts Rule.** Only paper objects cast shadows, and their shadows are soft and wine-tinted. Hard offset blocks are not part of this world.

## Shapes

The pad is square-cornered: sheets, tabs and photo prints have no radius. Rounding belongs to objects that would be rounded in life: the stamp-like button (3px), pill chips and option tags (40px), circular carousel controls and pushpin (50%), wire paper clips (12px outer, 8px inner loop). Edges carry the material: a perforated tear line (4.5px holes every 22px, punched in desk colour) tops the hero sheet and the booking slip; index tabs are trapezoids cut with a 10px inset (7px on mobile); the letterhead closes with a gold double rule (2px plus a 1px rule 4px below). Fill-in blanks and the name field are dotted slate underlines that become solid wine on focus.

## Components

### Buttons
A pressed ink stamp: confident, compact, wine.
- **Shape:** barely rounded (3px).
- **Primary:** wine fill, paper text, Mukta 600 at 1.05rem, padding 1.05em 1.5em, ink-glow shadow; a leading icon and trailing arrow from the authored set. Hero and form sends grow to 1.12rem.
- **Hover / Focus:** fills to wine-light and the glow deepens; the trailing arrow slides 3px right; press scales to .98 and drops 1px. Focus is a 2px wine outline offset 3px. Key buttons are magnetic on fine pointers.
- **Ghost:** transparent with a 1.5px inset wine stroke and wine text; fills wine on hover.

### Chips
- **Style:** pill (40px), 1.5px wine border, wine Mukta 500 text on paper.
- **State:** hover tints wine at 8%; selected fills wine with paper text; press scales .96. Used as tabs (concern chips that rewrite the chart) and as radio options (booking concerns). A compact variant (.95rem, padding .45em .95em) forms the hero's Online / In clinic radio pair, whose choice is written into the WhatsApp message the primary button opens.

### Cards / Containers (the Sheet)
- **Corner Style:** square.
- **Background:** paper, ruled with slate lines every rule height; testimonial notes use the plain variant without ruling.
- **Shadow Strategy:** Sheet shadow (see Elevation).
- **Border:** none; a gold top rule where the sheet opens a list or dialogue; optional perforated top edge.
- **Internal Padding:** 1.25–1.75 rules vertical, clamp(24px, 4.5vw, 72px) horizontal.

### Inputs / Fields
- **Style:** no box. A Kalam wine entry on a 1.5px dotted slate underline, placeholder slate at 55%, label in the uppercase Mukta label style.
- **Focus:** underline turns solid wine.

### Navigation
- **Style:** fixed, transparent over the hero; after 24px of scroll it takes paper at 92%, 10px blur and a gold hairline. Brand wordmark in Bodoni 600 wine with "Solutions" italic 400. Links in Mukta 500 slate with a 1.5px wine underline that draws in from the left on hover. A compact primary button closes the row.
- **Mobile:** under 1000px a wine menu icon opens a full ruled sheet (inset 10px) with Bodoni links two rules tall and WhatsApp / Call buttons at its foot; a sticky paper bar at the bottom carries the primary action and a ghost call button.

### Index Tabs
Programme tabs cut into the top edge of a sheet: trapezoid (10px inset), Bodoni 1.15rem, blush-deep with slate text at rest, rising 3px and turning wine on hover; the selected tab becomes paper, wine, 600, and joins the sheet below. The tab is the page's title: the sheet below does not repeat it as a heading, it opens straight on the summary. Below 760px the tabs become one horizontally scrolling row (1rem, 7px inset, scrollbar hidden) that bleeds to the screen edges.

### Letterhead
The pad's head: the apple mark cropped from the client's logo (`src/assets/images/logo-mark.png`, via `Monogram.astro`; its own wine and green are the client's artwork, used as supplied), Display headline, uppercase tracked name and degree line in slate, place lines right-aligned, closed by the gold double rule.

### Diet Chart Rows
Each row is one rule tall: an uppercase slate time label, the food in Kalam wine, and an optional leaf-green margin note led by a hand-drawn arrow. Rows write themselves on when a chip is chosen. A slate SAMPLE stamp (rotated 7deg, 70% opacity, rough-masked) marks illustrative charts.

### Paper-Clipped Portrait
A white photo print (10px border, caption strip in Kalam slate) tilted 2–3deg, held by a gold wire clip overhanging the top edge. It holds Dr. Anjana's photo (`Dr Anjana.png`; the hero uses the tighter crop `dr-anjana-portrait.png`). Without a `src` it falls back to a hatched blush placeholder.

### Motion
Ease is `cubic-bezier(0.16, 1, 0.3, 1)` in CSS and expo.out in script. Ink writes on with a left-to-right clip (0.6–0.9s, power2.out, staggered 0.1–0.16s). Sheets enter from below with a slight counter-rotation; section headlines unmask upward; page navigation turns the sheet (old out 420ms up and left-tilted, new in 620ms from below). Testimonial notes are tossed aside to reveal the next. Smooth scroll via Lenis. Under reduced motion all of it is skipped and the ink is already written.

## Do's and Don'ts

### Do:
- **Do** snap every vertical measure to the rule (36px, 32px under 720px): padding, gaps and line-height on sheets.
- **Do** write the hand in Kalam wine and the print in Mukta slate (The Two Inks Rule).
- **Do** split each Bodoni headline into a roman 600 clause and an italic 400 clause.
- **Do** keep gold as a line: rules, clips, rings, the letterhead double rule.
- **Do** tilt sheets and prints by under 1deg (prints up to 3deg) and straighten sheets on mobile.
- **Do** mark every illustrative chart with the SAMPLE stamp and its small-print disclaimer.
- **Do** draw icons from the authored 24px set (1.6 stroke, round caps).
- **Do** set a "+" after a figure in Mukta 600 (The Plain Plus Rule).
- **Do** make every motion degrade to its finished state under reduced motion.

### Don't:
- **Don't** introduce any colour outside META/colour_scheme.md.
- **Don't** use leaf green for buttons, headlines, solid fills, or text larger than a margin note; its large presence is only the low-alpha desk glow.
- **Don't** fill surfaces or set text in gold.
- **Don't** round sheets, tabs or photo prints.
- **Don't** use hard offset block shadows; paper lifts softly.
- **Don't** place uppercase eyebrow labels above headlines.
- **Don't** set typeset copy in Kalam for flavour, or handwritten content in Mukta.
