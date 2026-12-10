# Plan pages from mydietarysolutions.com

Copied on 2026-12-10 from the 14 programme pages linked in the live site's "Select Your Program" section. This is source material for building the new site's programme pages. It is the old site's wording, kept as-is.

## Files

- `<slug>.md`: each page's main content as Markdown (nav and footer removed). The first comment line names its source URL.
- `plans.json`: the same content structured for code: `slug`, `category`, `title`, `url`, `intro` (paragraphs), `sections` (heading + `items` list + `text`), `pricing` (`columns`, `rows`, `notes`) or `null`.
- `images/<slug>.png`: the card image each plan used on the old homepage (1536×1024). These are the old site's graphics: reference only, and they don't match the new design.

## Plans and prices

| Category | Plan | Page | Prices (Domestic INR / International USD) |
|---|---|---|---|
| Weight Management | Weight Loss Program | [weight-loss.md](weight-loss.md) | 3 Months: ₹ 8,000 / $ 175; 6 Months: ₹ 14,000 / $ 300 |
| Weight Management | Weight Loss With Medical Condition | [weight-loss-medical.md](weight-loss-medical.md) | 3 Months: ₹ 9,000 / $ 175; 6 Months: ₹ 15,000 / $ 350 |
| Weight Management | Weight Maintenance Program | [weight-maintenance.md](weight-maintenance.md) | 6 Months: ₹ 7,000 / $ 200 |
| Weight Management | Nutritional Guidance & Supplementation | [supplements-guide.md](supplements-guide.md) | 6 Months (Management): ₹ 6500 / $ 175 |
| Women Packages | PCOS Management | [pcos-management.md](pcos-management.md) | 3 Months: ₹ XX,XXX / $ XXX; 6 Months: ₹ XX,XXX / $ XXX; 12 Months: ₹ XX,XXX / $ XXX |
| Women Packages | Pregnancy & Lactation Nutrition Program | [pregnancy-lactation.md](pregnancy-lactation.md) | 3 Months: ₹ 18,000 / $ 450; 6 Months: ₹ 32,000 / $ 800; 12 Months: ₹ 58,000 / $ 1,400 |
| Women Packages | Post Pregnancy Weight Loss Program | [post-pregnancy-weight.md](post-pregnancy-weight.md) | 3 Months: ₹ 18,000 / $ 450; 6 Months: ₹ 32,000 / $ 800; 12 Months: ₹ 58,000 / $ 1,400 |
| Women Packages | Pre & Post Menopause Nutrition Program | [menopause-plan.md](menopause-plan.md) | 3 Months: ₹ 18,000 / $ 450; 6 Months: ₹ 32,000 / $ 800; 12 Months: ₹ 58,000 / $ 1,400 |
| General Packages | Kids Nutrition Program | [kids-diet.md](kids-diet.md) | 3 Months: ₹ 15,000 / $ 380; 6 Months: ₹ 28,000 / $ 700; 12 Months: ₹ 50,000 / $ 1,200 |
| General Packages | Weight Gain Program | [weight-gain.md](weight-gain.md) | 3 Months: ₹ 15,000 / $ 380; 6 Months: ₹ 28,000 / $ 700; 12 Months: ₹ 50,000 / $ 1,200 |
| General Packages | Health Maintenance Program | [health-maintenance.md](health-maintenance.md) | 3 Months: ₹ 18,000 / $ 450; 6 Months: ₹ 32,000 / $ 800; 12 Months: ₹ 58,000 / $ 1,400 |
| General Packages | Intermittent Fasting Program | [intermittent-fasting.md](intermittent-fasting.md) | 3 Months: ₹ 18,000 / $ 450; 6 Months: ₹ 32,000 / $ 800; 12 Months: ₹ 58,000 / $ 1,400 |
| Diet Plan / Package | Meet Dr. Anjana Chugh | [diet-plan-package.md](diet-plan-package.md) | *no price on page* |
| Gene Test | Gene Test Based Diet (Nutrigenomics) | [gene-test.md](gene-test.md) | *no price on page* |

Price footnotes on the pages:
- Fasting protocols and pricing may vary based on individual health conditions and consultation requirements.
- Maintenance protocols and pricing may vary based on individual health history and frequency of consultations required.
- Pricing is indicative. Final costs may vary based on the complexity of medical history and specific supplementation requirements.
- Pricing may vary based on individual health condition, recovery stage, and consultation needs.
- Pricing may vary based on individual health requirements and consultation needs.
- Pricing may vary depending on individual health needs and consultation requirements.
- Program duration and pricing may vary based on individual health requirements and consultation needs.
- Program pricing may vary depending on child’s age and nutritional requirements.
- Program pricing may vary depending on individual medical history and specific maintenance goals.
- Program pricing may vary depending on medical conditions and specific weight loss targets.

## Check with Dr. Anjana before using

These are problems on the live site. Don't copy them as they are.

1. **PCOS Management has no real prices.** The table shows placeholders (`₹ XX,XXX` / `$ XXX`) for 3, 6 and 12 months.
2. **Many prices are identical.** Five plans share the same price ladder (₹18,000 / ₹32,000 / ₹58,000; $450 / $800 / $1,400): Pregnancy & Lactation, Post-Pregnancy, Menopause, Health Maintenance, Intermittent Fasting (and Kids and Weight Gain share ₹15,000 / ₹28,000 / ₹50,000). That may be deliberate, or a copied template that was never updated. Confirm each one.
3. **The Diet Plan / Package page isn't a plan.** `/diet-plan-package` is actually a "Meet Dr. Anjana Chugh" about page: her philosophy ("Don't Eat Less, Eat Right", Ghar ka Khana), qualifications and a note to clients. It has no description of a diet-plan package and no price. It is useful for the About page, but the package itself still needs content.
4. **Gene Test has no price.**
5. **The credentials differ from the homepage.** The "Meet Dr. Anjana" page lists *Certified Diabetes Educator*, *Gut Health Specialist* and "Ph.D. / M.Sc in Food & Nutrition". The homepage lists *Ph.D. Nutrition*, *M.Sc. gold medallist*, *Certified Nutrigenomics Counsellor* and *PGI Chandigarh internship*. Confirm which are current before publishing.
6. **The page uses a different brand name.** "Meet Dr. Anjana" says "Welcome to **Santushti**", and the old logo's alt text is "Santushti Logo". The new site uses **My Dietary Solutions** (PRODUCT.md). Ask whether Santushti should appear at all.
7. **Some page copy is reused.** Weight Gain reuses the Kids page's closing heading ("Want to Build Healthy Eating Habits Early?"). Weight Loss with Medical Condition has an all-caps title. Some pages have spelling and grammar slips (for example "woman of childbearing age"). Tidy these when rewriting, without changing meaning.
8. **The weight-maintenance page included the BMI calculator's popup text** in its markup. It was removed from this copy.

## How this maps to the new site

The new site currently has 5 programme groups in `src/content/services.json` (Weight Management, Women's Packages, General Packages, Diet Plan, Gene Test). These 14 pages are the individual plans inside those groups, so the Services page can show them under their group, and each could get its own page (for example `/services/weight-loss`).
