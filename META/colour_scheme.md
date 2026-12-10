# Colour Scheme: mydietarysolutions.com

Taken from the live site's `style.css` and the inline styles in `index.html` (fetched 2026-12-10).

The look is a **wine/burgundy primary** on **soft blush off-white backgrounds**. It uses **muted gold** accents, **slate blue-grey** headings and a faint **deep green** glow in section backgrounds.

---

## Core brand colours (CSS variables in `:root`)

| Token | Hex | RGB | Used for |
|---|---|---|---|
| `--primary` | `#8C1D40` | 140, 29, 64 | Main wine colour: all `h2` headings, buttons, links, accents (used 28× via `var()`) |
| `--primary-light` | `#B23A5B` | 178, 58, 91 | Button hover states, the right end of the hero gradient |
| `--background` | `#FAF7F8` | 250, 247, 248 | Page background (blush off-white) |
| `--text-dark` | `#2E2E2E` | 46, 46, 46 | Body text |

> `#8B1E3F` also appears in inline styles in `index.html` (hamburger menu, testimonials). It is a near-duplicate of `--primary`, so treat it as the same colour.

```css
:root {
    --primary: #8C1D40;
    --primary-light: #B23A5B;
    --background: #FAF7F8;
    --text-dark: #2E2E2E;
}
```

---

## Accent colours

| Name | Hex | Used for |
|---|---|---|
| Gold / Bronze | `#C5A059` | About section: first line of `h3`, 4px left border lines, achievement bullets, "Read more" outline button (fills gold on hover). The most-used hard-coded colour (14×) |
| Slate blue-grey | `#2C3E50` | Program headings, About `h3`, credential and nutritionist `h4`s, program column backgrounds |
| Deep green (glow only) | `#0B6B10` as `rgba(11,107,16, 0.12–0.25)` | Soft radial-gradient glow in the corners of section backgrounds (paired with a wine glow) |
| Sage shadow | `#E0E5D8` | Offset block shadow behind the About image (`20px 20px 0`) |

---

## Background surfaces

| Hex | Used for |
|---|---|
| `#FFFFFF` | Cards, the top of section gradients |
| `#FAF7F8` | Default page background |
| `#F3ECEF` | Bottom of the section gradient (testimonials/contact/footer) |
| `#F6F2F4` | Alternate section gradient end |
| `#EFE7EB` | Programs section gradient end (inline) |
| `#FAFAFA` | Programs section gradient start (inline) |
| `#FAFBF6` | About section background (light sage off-white) |

### Signature section background
Used by the contact section, the footer and similar sections:
```css
background:
    radial-gradient(circle at 20% 20%, rgba(11,107,16,0.22), transparent 60%),  /* green glow */
    radial-gradient(circle at 80% 80%, rgba(140,29,64,0.22), transparent 60%),  /* wine glow */
    linear-gradient(180deg, #ffffff 0%, #f3ecef 100%);
```

### Hero gradient
```css
background: linear-gradient(to right, var(--primary), var(--primary-light)); /* #8C1D40 → #B23A5B */
color: white;
```

---

## Neutrals / greys

| Hex | Role |
|---|---|
| `#2E2E2E` | Primary body text |
| `#333` / `#444` / `#4A4A4A` | Secondary headings and paragraph text |
| `#555` / `#666` | Muted and caption text |
| `#CCC` / `#DDD` / `#EEE` / `#F0F0F0` / `#F2F2F2` | Borders, dividers, input backgrounds |

### Shadows and overlays
- `rgba(0,0,0,0.15)`: the standard card shadow (used 28×)
- `rgba(0,0,0,0.05–0.12)`: subtle shadows
- `rgba(0,0,0,0.5)`: modal/overlay backdrop
- `rgba(255,255,255,0.65–0.9)`: frosted white overlays and text on dark or wine backgrounds
- `rgba(140,29,64,0.08–0.25)`: wine-tinted shadows and glows

---

## Functional colours (BMI calculator only)

| State | Hex |
|---|---|
| Underweight / Obese | `#F44336` (red) |
| Normal | `#4CAF50` (green) |
| Overweight (bar) | `#FFEB3B` (yellow) |
| Overweight (label) | `#FF9800` (orange) |

> The base `header` rule in `style.css` also sets `#4CAF50` (green). It looks like a leftover default that the real site header overrides, so it is **not** part of the brand palette.

---

## Typography (for reference)

| Font | Where |
|---|---|
| **Poppins** (300/400/600/700, Google Fonts) | Main site font, loaded in `index.html` |
| **Playfair Display** (serif) | Decorative headings: About `h3`, credential and nutritionist `h4` |
| **Lato** (sans) | About section body, lists, buttons |
| Arial | `body` fallback in `style.css` |

---

## Quick palette

```
Wine (primary)     #8C1D40  ████
Wine light         #B23A5B  ████
Gold accent        #C5A059  ████
Slate heading      #2C3E50  ████
Deep green glow    #0B6B10  ████  (low-opacity only)
Blush background   #FAF7F8  ████
Blush gradient end #F3ECEF  ████
Sage off-white     #FAFBF6  ████
Text               #2E2E2E  ████
White              #FFFFFF  ████
```
