Build a premium editorial carousel — a 10-slide social post that reads like a spread from an architecture firm's annual report, a private banking brochure, or a strategy consultancy's case study. Output is a single self-contained `index.html` file containing 10 stacked artboards at 1080x1350px (4:5 portrait) plus a one-click "Export all as JPEG" button. Each artboard is a finished, exportable slide. Use pure HTML and CSS plus one CDN script (`html2canvas`) for the export — no React, no build step, no Tailwind. The aesthetic is dark, architectural, and considered: every slide lives on a deep black background with a photographic cobalt gradient blooming through the composition like light through atmosphere. Typography is light-weight sentence-case sans-serif in clean white or cobalt — restrained, editorial, unbolded — with disciplined grid structure, small numerators like `(01)`, bracket notation like `[ 2026 ]`, and hard column alignment for body text. Two slides carry B&W editorial photography — motion-blurred figures or a considered scene — that feel like they emerge from the dark rather than sit on top of it. This pack is for management consultants, financial advisors, executive coaches, law firms, architectural practices, design studios, premium service businesses, B2B agencies, and anyone whose commercial register demands trust and sophistication rather than warmth or personality. Case studies, methodology breakdowns, industry observations, service frameworks, "what's changing in [industry]" posts, and premium content marketing where the goal is to project competence and seriousness.

## CRITICAL: THE COBALT COMPOSITION IS NON-NEGOTIABLE

Before any other instruction is followed, these rules must be honoured exactly:

1. **Deep black base, photographic cobalt gradient image, nothing else for colour.** The background is `#000000`. Each slide's cobalt atmosphere comes from one of four hosted photographic gradient images — real rendered light with grain, atmospheric falloff, and depth that CSS alone cannot reproduce. The images rotate across the deck for visual rhythm. No second colour. No tints. No warm accents. The restraint is the premium signal.

2. **The gradients are images, not CSS.** Previous iterations of this pack used CSS `radial-gradient()` and the result looked flat — like a PowerPoint template rather than an agency case study. The difference between "blue expanding from a corner" and "light bleeding through atmosphere" is photographic. Four image URLs are provided below; they must be used as-is and not substituted with CSS gradients.

3. **Condensed sans-serif typography only.** Inter Tight at weights 500-700 for display, 400 for body. No serifs. No script. The geometric, slightly condensed proportions carry the architectural register. Playfair, Cormorant, any serif — destroys the pack instantly.

4. **Editorial bracket notation.** Key numbers and years appear in brackets with internal spaces: `[ 2026 ]`, `[ 01 ]`, `[ CASE · 04 ]`. Small numerators use parentheses: `(01)`, `(02)`. These are typographic signals that the deck has been composed rather than templated.

5. **Hard-aligned column grids for body text.** Body copy sits in rigid columns — never centred, never left-ragged-right-also-ragged. Use `text-align: justify` for long paragraphs on dedicated text slides, or `text-align: left` with hard max-widths. The grid discipline is part of the premium feel.

6. **Photography, when used, is B&W and blurred or emerging-from-dark.** Only 2 slides carry photography in the default deck. Both are B&W with slight motion blur or soft focus, treated with a subtle dark gradient overlay so they feel like they belong to the same visual world as the gradient slides. Sharp color photography kills the register.

7. **Brand wordmark in condensed caps, always present.** A small wordmark sits in a consistent position across the deck — typically bottom-left or bottom-centre. Condensed uppercase sans, letterspaced, white. This is the publication signal.

If any of these seven rules are broken, the deck collapses into generic dark-mode design or indie SaaS aesthetics. The whole point is architectural premium — every element should feel considered.

## OUTPUT FORMAT

A single `index.html` file. Stacked artboards. Built-in JPEG export.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Cobalt Carousel</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600&display=swap" rel="stylesheet">
  <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"></script>
  <style>/* See CSS section below */</style>
</head>
<body>
  <button id="export-all" class="export-button">↓ Export all 10 slides as JPEG</button>
  <main class="stage">
    <section class="slide" id="slide-01">…</section>
    <!-- … 10 slides total … -->
  </main>
  <script>/* See JPEG Export section below */</script>
</body>
</html>
```

## JPEG EXPORT

Floating cobalt button top-right, hidden during capture, batch downloads `slide-01.jpg` through `slide-10.jpg` at 2x resolution.

**Critical: pre-inline assets before html2canvas runs.** This pack has CSS `background-image` URLs (the gradient slides) and `<img class="photo-bg">` tags (the photo slides). Without pre-inlining, the gradient backgrounds export as blank black even with `useCORS: true` enabled — see the rationale section below for why this happens. The export script below fetches each remote asset, converts it to a base64 data URL, rewrites the element inline, and only then calls `html2canvas`. Do not simplify this script back to the basic html2canvas-only pattern; it will produce blank-gradient exports.

```css
.export-button {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 14px 24px;
  background: #1D4DFF;
  color: #FFFFFF;
  border: none;
  font-family: 'Inter Tight', sans-serif;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  z-index: 9999;
  box-shadow: 0 4px 20px rgba(29, 77, 255, 0.4);
  border-radius: 4px;
}
.export-button:hover { background: #2D5DFF; }
.export-button.exporting { background: #555; cursor: wait; }
```

```html
<script>
/* ============================================================
   Pre-export asset inlining
   ------------------------------------------------------------
   html2canvas can read pixels from <img> tags when the browser
   loaded them in CORS mode (crossorigin="anonymous"). But CSS
   background-image URLs are loaded as opaque cross-origin
   resources by default — useCORS: true does NOT change this,
   because the browser never issues a CORS request for CSS
   backgrounds. Result: gradient slides export as blank black.

   The fix is to pre-fetch each remote asset as a CORS blob,
   convert to a base64 data URL, and rewrite the element
   inline before calling html2canvas. Data URLs are same-origin
   so html2canvas can read them without restriction.
   ============================================================ */

async function fetchAsDataURL(url) {
  const response = await fetch(url, { mode: 'cors', credentials: 'omit' });
  if (!response.ok) throw new Error(`Fetch failed for ${url}: ${response.status}`);
  const blob = await response.blob();
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

// Cache so the same URL doesn't get fetched twice across slides
const inlineCache = new Map();

async function getInlinedURL(url) {
  if (!inlineCache.has(url)) {
    inlineCache.set(url, await fetchAsDataURL(url));
  }
  return inlineCache.get(url);
}

async function inlineGradients() {
  // Find every element using a CSS background-image with a remote URL
  const elements = document.querySelectorAll('.slide.gradient-slide');
  for (const el of elements) {
    const computedBg = window.getComputedStyle(el).backgroundImage;
    const match = computedBg.match(/url\(["']?(https?:[^"')]+)["']?\)/);
    if (match) {
      const dataURL = await getInlinedURL(match[1]);
      el.style.backgroundImage = `url("${dataURL}")`;
    }
  }
}

async function inlinePhotos() {
  // Find every <img class="photo-bg"> with a remote src
  const imgs = document.querySelectorAll('img.photo-bg');
  for (const img of imgs) {
    if (img.src && img.src.startsWith('http')) {
      const dataURL = await getInlinedURL(img.src);
      img.src = dataURL;
    }
  }
}

async function ensureInlined() {
  await Promise.all([inlineGradients(), inlinePhotos()]);
  // Give the browser a tick to repaint the inlined data URLs
  await new Promise(r => setTimeout(r, 200));
}

document.getElementById('export-all').addEventListener('click', async () => {
  const button = document.getElementById('export-all');
  const slides = document.querySelectorAll('.slide');
  const original = button.textContent;

  button.classList.add('exporting');
  button.style.display = 'none';

  try {
    button.textContent = 'Preparing assets...';
    await ensureInlined();

    for (let i = 0; i < slides.length; i++) {
      button.textContent = `Exporting ${i + 1} / ${slides.length}`;
      const canvas = await html2canvas(slides[i], {
        scale: 2,
        useCORS: true,
        backgroundColor: '#000000',
        logging: false
      });
      const link = document.createElement('a');
      link.download = `slide-${String(i + 1).padStart(2, '0')}.jpg`;
      link.href = canvas.toDataURL('image/jpeg', 0.95);
      link.click();
      await new Promise(r => setTimeout(r, 400));
    }
  } catch (err) {
    console.error('Export failed:', err);
    alert('Export failed — check the console. Most likely cause: a remote image host is not sending CORS headers (Access-Control-Allow-Origin).');
  }

  button.textContent = original;
  button.classList.remove('exporting');
  button.style.display = 'block';
});
</script>
```

**CORS prerequisite:** The pre-inlining script issues `fetch(url, { mode: 'cors' })` requests against every gradient URL and photo URL in the deck. The image host must respond with `Access-Control-Allow-Origin: *` (or a matching allowed origin). All BraveBrand R2 buckets at `images.bravebrand.com` are configured with this header — they work out of the box. Any other host (Unsplash, S3, custom CDN) must have CORS enabled or the fetch step will throw and the export will abort with a console error.

**Why the standard html2canvas pattern fails for this pack:** `useCORS: true` only governs how html2canvas requests *new* resources it triggers internally. It does not change how the browser originally loaded CSS background images. Those were loaded as opaque cross-origin resources at page render time, and the browser refuses to give html2canvas pixel access to them — this is a security feature, not a bug. The pre-inlining step is the only reliable workaround that works across html2canvas versions.

## FONTS

One family. Four weights. Everything runs on Inter Tight — and the weights are deliberately light. The reference aesthetic is editorial, not punchy. Bold weights would collide visually with the Annotated and Manifesto packs; the register here is closer to a private banking report or an architectural monograph.

- **Inter Tight** (300, 400, 500, 600) — every text role on every slide.
  - Weight 400: cover headline (sentence case, 72-104px) and section headlines (sentence case, 48-68px) — this is the signature. Light display type is the register.
  - Weight 500: body leads, wordmarks, chrome labels, service list numerals
  - Weight 400: body paragraph text
  - Weight 300: optional — body column text on long-form slides where an even finer reading weight suits the architectural feel
  - Weight 600: reserved for the service-list numerals in cobalt and the CTA button only

**Why light, not bold.** Bold condensed type on dark backgrounds is the Manifesto register — declarative, loud, first-person. The Cobalt register is the opposite: restrained, considered, third-person-corporate. The pack's confidence comes from precise grid discipline and photographic gradients, not from the weight of the type. Setting display headlines at weight 700+ would break the distinction between packs and collapse Cobalt into dark-mode-startup territory.

```css
:root {
  --font-display: 'Inter Tight', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif;
}
```

**No font substitution.** Inter Tight has the specific condensed-but-readable proportions this pack needs. Helvetica Neue is paid. Inter (non-Tight) is too wide. Anton is too compressed. Archivo Black too heavy. Inter Tight is the single correct answer here.

## COLOR SYSTEM

```css
:root {
  --black: #000000;
  --white: #FFFFFF;
  --white-soft: #E8E8EC;
  --grey-chrome: #6A6A70;

  --cobalt: #1D4DFF;
  --cobalt-deep: #0020A8;
  --cobalt-dark: #000D4D;

  --photo-overlay: rgba(0, 0, 0, 0.35);
}
```

**Colour rules:**

- Background is `#000000`. Pure black. Never warm-near-black — the cobalt bloom needs pure black to feel like light in space.
- Text is `#FFFFFF` for primary, `#E8E8EC` for secondary, `#6A6A70` for the quiet chrome (handles, domain).
- Cobalt `#1D4DFF` is the single accent colour. Used for: radial gradients, one-slide background (the "blue field" slide), key numeric callouts, and the export button.
- `#0020A8` (deep cobalt) appears only inside the gradient stops for depth.
- Zero warm colours. Zero green. Zero red. The deck is disciplined monochrome-plus-cobalt.

## CSS FOUNDATION

```css
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: #0A0A0A;
  font-family: var(--font-display);
  color: var(--white);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  padding: 80px 0 40px;
}

.slide {
  width: 1080px;
  height: 1350px;
  background: var(--black);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  padding: 80px;
  color: var(--white);
}

/* Cover headline — light weight, sentence case, editorial not bold */
.cover-headline {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 104px;
  line-height: 1.02;
  letter-spacing: -0.025em;
  color: var(--white);
}
.cover-headline-md { font-size: 88px; }
.cover-headline-sm { font-size: 72px; }

/* Section headlines — also light and sentence case */
.section-headline {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 68px;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: var(--white);
}
.section-headline-sm {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 48px;
  line-height: 1.12;
  letter-spacing: -0.015em;
  color: var(--white);
}

/* Body text */
.body-lead {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 28px;
  line-height: 1.35;
  color: var(--white);
  max-width: 760px;
}
.body-text {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 22px;
  line-height: 1.5;
  color: var(--white-soft);
  max-width: 720px;
}
.body-column {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 18px;
  line-height: 1.55;
  color: var(--white-soft);
  text-align: justify;
  max-width: 480px;
}

/* Chrome elements */
.chrome-label {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 13px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--grey-chrome);
  line-height: 1.4;
}
.chrome-numerator {
  font-family: var(--font-display);
  font-weight: 500;
  font-size: 16px;
  letter-spacing: 0.08em;
  color: var(--white);
}

/* Bracket notation */
.bracket {
  font-family: var(--font-display);
  font-weight: 500;
  color: var(--white);
  white-space: nowrap;
}
.bracket::before { content: '[ '; color: var(--white); }
.bracket::after { content: ' ]'; color: var(--white); }

/* Brand wordmark */
.brand-mark {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 18px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--white);
}

/* Position helpers */
.top-left { position: absolute; top: 60px; left: 80px; }
.top-right { position: absolute; top: 60px; right: 80px; }
.bottom-left { position: absolute; bottom: 60px; left: 80px; }
.bottom-right { position: absolute; bottom: 60px; right: 80px; }

/* Content anchors */
.content-block {
  position: absolute;
  left: 80px;
  right: 80px;
}
.content-mid { top: 50%; transform: translateY(-50%); }
.content-upper { top: 280px; }
.content-lower { bottom: 200px; }
```

## SIGNATURE DESIGN ELEMENTS

### 1. COBALT GRADIENT IMAGE BACKGROUNDS

The pack's defining visual. Four hosted gradient images, rotated across the deck for rhythm.

**IMPORTANT — DO NOT SUBSTITUTE THESE ASSETS:** Use the exact URLs below. Do not replace with CSS `radial-gradient()` — that produced flat, PowerPoint-like results in previous iterations. Do not substitute with AI-generated gradient alternatives. The photographic quality of these specific images (real light falloff, grain, atmospheric depth) is what separates this pack from generic dark-mode design.

```css
.gradient-slide {
  background-color: #000000;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

/* Legibility overlay — applied to every gradient slide to protect white text from washing out on brighter bloom areas */
.gradient-slide::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 90% 70% at 50% 50%, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 60%, transparent 100%);
  pointer-events: none;
  z-index: 0;
}

/* All content inside gradient slides must sit above the overlay.
   Critical: only set z-index here, NEVER position — the chrome elements
   (.top-left, .bottom-right, etc.) already have position:absolute and
   adding position:relative in this catch-all would override them via
   higher specificity, forcing them back into document flow. */
.gradient-slide > * { z-index: 1; }

.gradient-01 { background-image: url('https://playground.bravebrand.com/assets/prompt-media/cobalt-blue-01.webp'); }
.gradient-02 { background-image: url('https://playground.bravebrand.com/assets/prompt-media/cobalt-blue-02.webp'); }
.gradient-03 { background-image: url('https://playground.bravebrand.com/assets/prompt-media/cobalt-blue-03.webp'); }
.gradient-04 { background-image: url('https://playground.bravebrand.com/assets/prompt-media/cobalt-blue-04.webp'); }
```

The `.gradient-slide` class carries the shared behaviour (sizing, legibility overlay, z-index stacking). The four `.gradient-0X` classes only set the image URL. Every gradient slide uses both classes together: `<section class="slide gradient-slide gradient-01">`.

**Assignment pattern across the 10-slide deck:**
- Slide 01 (Cover): `gradient-01`
- Slide 02 (Frame): `gradient-02`
- Slide 03 (Column text): `gradient-03` with `background-position: left center` for the left-wash effect
- Slide 04 (Statement): `gradient-02`
- Slide 05 (Photo pivot): no gradient — photography covers
- Slide 06 (Service list): `gradient-04`
- Slide 07 (Blue field): solid cobalt `#1D4DFF` — no gradient image
- Slide 08 (Photo pivot): no gradient — photography covers
- Slide 09 (List with stat): `gradient-01`
- Slide 10 (Closer): `gradient-01` — bookends the cover

**Legibility note — test and reassign freely.** The four gradient images have different bright-zone positions. Some have the cobalt bloom concentrated to one side (good for slides where text sits on the opposite side); others bloom across the centre (harder to keep white text legible against). The built-in radial dark overlay (`::before` pseudo-element above) protects most of the text area, but if any slide's text still looks washed out:

1. **Swap gradient assignments** — change `gradient-01` to `gradient-03` on a specific slide until the cleanest pairing emerges. No other code changes needed.
2. **Or adjust `background-position`** on a per-slide basis — `right center`, `left center`, `center top`, `center bottom` — to push the bright zone away from where the text sits.
3. **Or strengthen the overlay** on a specific slide by adding `style="--overlay-strength: 0.65;"` (feature below).

For edge-case slides that need extra protection, add this optional per-slide override:

```css
.gradient-slide[data-overlay="strong"]::before {
  background: radial-gradient(ellipse 90% 70% at 50% 50%, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.35) 60%, transparent 100%);
}
```

Apply by adding `data-overlay="strong"` to any slide whose text is still struggling: `<section class="slide gradient-slide gradient-04" data-overlay="strong">`.

The deck should use at least three of the four gradient variants. Same variant on consecutive slides weakens the album feel. Cover and closer may share the same gradient as intentional bookends.

**Production note for users:** These URLs are hosted on BraveBrand's Cloudflare R2 with CORS enabled — they'll fetch successfully through the pre-inlining step. If deploying the gallery to production or using the pack for a client outside BraveBrand, consider copying the four gradient JPEGs to your own R2 or S3 bucket with CORS enabled, then updating the URLs in the stylesheet. The export script's pre-inlining step requires `Access-Control-Allow-Origin` headers on the image host — without them, the fetch step fails and the export aborts with a console error rather than producing blank exports silently.

### 2. BRACKET NOTATION + NUMERATORS

Small typographic signals scattered across the deck — numerators in parentheses, years and identifiers in brackets.

```html
<span class="chrome-numerator">(01)</span>
<span class="bracket">2026</span>
<span class="chrome-label">CASE <span class="bracket">04</span></span>
```

Used liberally but consistently. Every slide except the cover has a numerator somewhere.

### 3. HARD-ALIGNED COLUMN BODY TEXT

For dedicated text slides (slide 03 in the default deck), body copy sits in a rigid justified column — treatment borrowed from annual-report and architectural-portfolio design.

```html
<div class="body-column">
  <p>When a new business considers its tax position, the first decision is rarely the one that matters. What matters is the system you build around the decision — how it accommodates change, how it compounds over three years, how it responds to growth.</p>
  <p style="margin-top: 20px;">Most founders get this backwards. They choose a structure because a friend recommended it, and then bend the business to fit the structure. A considered practice does the opposite.</p>
</div>
```

The justified alignment creates the characteristic rigid columns seen in the reference. The `max-width: 480px` keeps the columns readable.

### 4. B&W EDITORIAL PHOTO TREATMENT

The 2 photography slides use B&W images with a subtle dark gradient overlay so they feel part of the same visual system as the gradient slides.

```html
<section class="slide slide-photo" id="slide-05">
  <img src="[PHOTO_URL]" alt="" class="photo-bg" />
  <div class="photo-overlay"></div>
  <!-- chrome and content sit above the overlay -->
  <span class="brand-mark bottom-left">AKTIVBRAND</span>
  <span class="chrome-label top-right">(05)</span>
</section>
```

```css
.photo-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: grayscale(100%) contrast(1.05) brightness(0.85);
  z-index: 0;
}
.photo-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.45) 70%, rgba(0,0,0,0.7) 100%);
  z-index: 1;
}
.slide-photo > *:not(.photo-bg):not(.photo-overlay) { z-index: 2; }
```

### 5. BRAND WORDMARK — PUBLICATION SIGNAL

A small condensed uppercase wordmark sits in consistent position across every slide. Default position: bottom-centre or bottom-left. Replace `AKTIVBRAND` with the user's actual brand name.

```html
<span class="brand-mark bottom-left">AKTIVBRAND</span>
```

## SLIDE GRAMMAR — THE 7 TEMPLATES

Default 10-slide order: cover, frame (thesis), column-text, statement, photo-pivot, service-list, blue-field, photo-pivot, list-stat, closer.

### Template A: COVER (slide 01)

The hook headline dominates. Cobalt bloom from top-right. Small label top-left, CTA-style "learn more" bottom-left, numerator bottom-right.

```html
<section class="slide gradient-slide gradient-01" id="slide-01">
  <span class="chrome-label top-left">CASE <span class="bracket">01</span></span>
  <span class="chrome-label top-right">AKTIVBRAND</span>
  <div class="content-block content-mid">
    <h1 class="cover-headline">What most founders get wrong about their first tax setup.</h1>
  </div>
  <span class="chrome-label bottom-left">READ ON ↓</span>
  <span class="chrome-numerator bottom-right">(01/10)</span>
</section>
```

### Template B: FRAME / THESIS (slide 02)

Sets up the argument. Small numerator, medium headline, brief lead paragraph. Cobalt bloom from top-left.

```html
<section class="slide gradient-slide gradient-02" id="slide-02">
  <span class="chrome-numerator top-left">(02)</span>
  <span class="brand-mark top-right">AKTIVBRAND</span>
  <div class="content-block content-upper">
    <p class="chrome-label" style="margin-bottom: 32px;">THE THESIS</p>
    <h2 class="section-headline">Your tax setup isn't a decision.<br>It's a system.</h2>
    <p class="body-lead" style="margin-top: 48px;">Most new businesses treat their tax structure as a one-time choice. The ones that compound treat it as ongoing architecture — designed to grow, shift, and absorb change.</p>
  </div>
  <span class="chrome-label bottom-left">CASE <span class="bracket">01</span></span>
  <span class="chrome-numerator bottom-right">(02/10)</span>
</section>
```

### Template C: COLUMN TEXT (slide 03)

The detailed argument. Hard-justified column grid. Gradient image positioned left for the wash effect. Numerator top, wordmark bottom.

```html
<section class="slide gradient-slide gradient-03" id="slide-03" style="background-position: left center;">
  <span class="chrome-numerator top-left">(03)</span>
  <span class="chrome-label top-right">THE PROBLEM</span>
  <div style="position: absolute; top: 220px; left: 520px; right: 80px; bottom: 180px;">
    <p class="body-column">When a new business considers its tax position, the first decision is rarely the one that matters. What matters is the system you build around the decision — how it accommodates change, how it compounds over three years, how it responds to growth.</p>
    <p class="body-column" style="margin-top: 24px;">Most founders get this backwards. They choose a structure because a friend recommended it, and then spend the next two years bending the business to fit the structure. By the time they realise the misalignment, the cost of restructuring exceeds the cost of having done it right the first time.</p>
    <p class="body-column" style="margin-top: 24px;">A considered practice does the opposite. It treats the structure as provisional — a set of decisions made under current conditions, subject to review as the business matures.</p>
  </div>
  <span class="brand-mark bottom-left">AKTIVBRAND</span>
  <span class="chrome-numerator bottom-right">(03/10)</span>
</section>
```

### Template D: STATEMENT (slide 04)

Large declarative statement. Centre bloom gradient. Minimal chrome. The "punch" slide.

```html
<section class="slide gradient-slide gradient-02" id="slide-04">
  <span class="chrome-numerator top-left">(04)</span>
  <span class="chrome-label top-right">THE PRINCIPLE</span>
  <div class="content-block content-mid">
    <h2 class="section-headline">Pay less tax.<br>It's an art,<br>not a loophole.</h2>
  </div>
  <span class="brand-mark bottom-left">AKTIVBRAND</span>
  <span class="chrome-numerator bottom-right">(04/10)</span>
</section>
```

### Template E: PHOTO PIVOT (slides 05, 08)

B&W editorial photography. Subtle dark overlay. Chrome sits above. Used twice in the default deck as rhythmic pivots.

```html
<section class="slide slide-photo" id="slide-05">
  <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1400&h=1750&fit=crop" alt="" class="photo-bg" />
  <div class="photo-overlay"></div>
  <span class="chrome-numerator top-left">(05)</span>
  <span class="chrome-label top-right">IN PRACTICE</span>
  <div class="content-block content-lower">
    <p class="chrome-label" style="margin-bottom: 16px;">CASE <span class="bracket">04</span> · SAID ALEXANDER</p>
    <p class="body-lead" style="font-weight: 500;">"My previous accountant didn't tell me that even at a loss, the minimum simplified tax still applied. That single detail cost me 800k."</p>
  </div>
  <span class="brand-mark bottom-left">AKTIVBRAND</span>
  <span class="chrome-numerator bottom-right">(05/10)</span>
</section>
```

### Template F: SERVICE LIST / NUMBERED BREAKDOWN (slide 06)

Three to five numbered items. Each: large cobalt numeral + short description. Used for listing services, steps, or principles.

```html
<section class="slide gradient-slide gradient-04" id="slide-06">
  <span class="chrome-numerator top-left">(06)</span>
  <span class="chrome-label top-right">WHAT WE DO</span>
  <div class="content-block" style="top: 220px;">
    <h2 class="section-headline-sm" style="margin-bottom: 60px;">Our practice,<br>in four parts.</h2>
    <div class="service-list">
      <div class="service-row">
        <span class="service-num">01</span>
        <div><p class="body-lead" style="font-size: 22px;">Full-service bookkeeping for companies and sole traders.</p></div>
      </div>
      <div class="service-row">
        <span class="service-num">02</span>
        <div><p class="body-lead" style="font-size: 22px;">Reconstruction of damaged or neglected accounting records.</p></div>
      </div>
      <div class="service-row">
        <span class="service-num">03</span>
        <div><p class="body-lead" style="font-size: 22px;">Preparation and filing of statutory reports across all funds.</p></div>
      </div>
      <div class="service-row">
        <span class="service-num">04</span>
        <div><p class="body-lead" style="font-size: 22px;">Tax optimisation reviews for growth-stage businesses.</p></div>
      </div>
    </div>
  </div>
  <span class="brand-mark bottom-left">AKTIVBRAND</span>
  <span class="chrome-numerator bottom-right">(06/10)</span>
</section>
```

```css
.service-list { display: flex; flex-direction: column; gap: 24px; }
.service-row { display: flex; gap: 32px; align-items: baseline; }
.service-num {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 36px;
  color: var(--cobalt);
  min-width: 72px;
  line-height: 1;
}
```

### Template G: BLUE FIELD (slide 07)

The "inverted" slide. Cobalt background, black text or deep-navy text. Used once in the deck as a visual pivot. The reference shows this treatment with fine vertical column rules.

```html
<section class="slide" style="background: var(--cobalt);" id="slide-07">
  <span class="chrome-label top-left" style="color: var(--cobalt-dark);">[ 07 ]</span>
  <span class="chrome-label top-right" style="color: var(--cobalt-dark);">THE OFFER</span>
  <div class="blue-field-columns">
    <div class="blue-field-column">
      <p class="chrome-label" style="color: var(--cobalt-dark); margin-bottom: 20px;">ADVISORY</p>
      <h3 class="section-headline-sm" style="color: var(--black);">MONTHLY<br>RETAINER</h3>
    </div>
    <div class="blue-field-column">
      <p class="body-text" style="color: var(--cobalt-dark); max-width: 340px;">A single monthly conversation that keeps your financial architecture aligned with where the business is heading. Not a software subscription. A practice.</p>
    </div>
  </div>
  <span class="brand-mark bottom-left" style="color: var(--black);">AKTIVBRAND</span>
  <span class="chrome-numerator bottom-right" style="color: var(--cobalt-dark);">(07/10)</span>
</section>
```

```css
.blue-field-columns {
  position: absolute;
  top: 240px;
  left: 80px;
  right: 80px;
  bottom: 180px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  border-top: 1px solid rgba(0,0,0,0.2);
  padding-top: 40px;
}
.blue-field-column { border-left: 1px solid rgba(0,0,0,0.2); padding-left: 32px; }
.blue-field-column:first-child { border-left: none; padding-left: 0; }
```

### Template H: LIST WITH STAT (slide 09)

A key statistic or quantified claim, paired with short supporting context. Used as the final argument before the closer.

```html
<section class="slide gradient-slide gradient-01" id="slide-09">
  <span class="chrome-numerator top-left">(09)</span>
  <span class="chrome-label top-right">THE EVIDENCE</span>
  <div class="content-block content-mid">
    <p class="chrome-label" style="margin-bottom: 24px;">ACROSS <span class="bracket">47</span> ENGAGEMENTS · <span class="bracket">2024–2026</span></p>
    <h2 class="cover-headline cover-headline-md">22% average reduction in tax burden.</h2>
    <p class="body-text" style="margin-top: 40px; max-width: 640px;">Every engagement begins with a three-year historical review. 92% of the businesses we audit are paying more than they need to — often because they chose a structure early and never revisited it.</p>
  </div>
  <span class="brand-mark bottom-left">AKTIVBRAND</span>
  <span class="chrome-numerator bottom-right">(09/10)</span>
</section>
```

### Template I: CLOSER (slide 10)

Clear next step. Minimum chrome. Strong CTA line. Bottom-right numerator closes the count.

```html
<section class="slide gradient-slide gradient-01" id="slide-10">
  <span class="chrome-label top-left">CASE <span class="bracket">01</span> · END</span>
  <span class="brand-mark top-right">AKTIVBRAND</span>
  <div class="content-block content-mid">
    <p class="chrome-label" style="margin-bottom: 32px;">NEXT STEP</p>
    <h2 class="section-headline">If your current setup has gone unreviewed for two years,<br>this is the conversation.</h2>
    <div style="margin-top: 48px; display: flex; gap: 32px; align-items: center;">
      <a href="#" class="cta-link">BOOK A REVIEW →</a>
      <span class="chrome-label">YOURBRAND.COM</span>
    </div>
  </div>
  <span class="chrome-label bottom-left">@YOURHANDLE</span>
  <span class="chrome-numerator bottom-right">(10/10)</span>
</section>
```

```css
.cta-link {
  display: inline-block;
  padding: 16px 24px;
  background: var(--cobalt);
  color: var(--white);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-decoration: none;
  border-radius: 2px;
}
```

## REFERENCE CONTENT — A FULL 10-SLIDE EXAMPLE

When generating, write a complete, readable 10-slide case study. Use this as the rhythm and tonal benchmark. The actual topic should be supplied by the user.

**Topic for the example:** *What most founders get wrong about their first tax setup* — a case study from a fictional accounting firm "AKTIVBRAND."

01. **Cover (gradient-01)** — *What most founders get wrong about their first tax setup.* / CASE [01] / READ ON ↓
02. **Frame/thesis (gradient-02)** — *THE THESIS* / *Your tax setup isn't a decision. It's a system.* / lead paragraph
03. **Column text (gradient-03, left-positioned)** — *THE PROBLEM* / three justified-column paragraphs on why founders misdiagnose their tax structure
04. **Statement (gradient-02)** — *THE PRINCIPLE* / *Pay less tax. It's an art, not a loophole.*
05. **Photo pivot (B&W editorial)** — *IN PRACTICE* / CASE 04 · SAID ALEXANDER / quote: *"That single detail cost me 800k."*
06. **Service list (gradient-04)** — *WHAT WE DO* / *Our practice, in four parts.* / 01-04 numbered services
07. **Blue field (solid cobalt)** — *THE OFFER* / *Monthly retainer.* / advisory framing
08. **Photo pivot (B&W editorial)** — *THE PROCESS* / quote or caption from working practice
09. **List with stat (gradient-01)** — *THE EVIDENCE* / *22% average reduction in tax burden.* / context paragraph
10. **Closer (gradient-01 — bookend to cover)** — *NEXT STEP* / *If your current setup has gone unreviewed for two years, this is the conversation.* / CTA link

The model should write each slide's actual copy grounded in the example topic. No placeholders. The register is premium B2B — architectural, considered, confident without being loud.

## CRITICAL DESIGN CONSTRAINTS

1. **Inter Tight is mandatory, at light weights only.** No font substitution. Display headlines sit at weight 400 (never 700+), sentence case (never uppercase). The light-weight proportions are what carry the premium editorial register — bolding the type collapses Cobalt into a different pack's territory.
2. **Pure black `#000000` background.** Never warm-near-black. The cobalt bloom depends on true black for contrast.
3. **Cobalt `#1D4DFF` is the only colour beyond black/white/grey.** No teal, no navy variation, no turquoise. Pure electric cobalt.
4. **Use the hosted gradient images as-is.** Never substitute with CSS `radial-gradient()` — flat results. Never substitute with AI-generated alternatives — wrong light quality. The photographic grain and atmospheric depth of the specific hosted images are the signature.
5. **At least four gradient variants across the deck.** Same variant twice in a row kills the rhythm.
6. **B&W photography only.** `grayscale(100%) contrast(1.05) brightness(0.85)` on every `<img>`. No exceptions.
7. **Only 2 photo slides in the default deck.** Photography-light. The gradients carry the load.
8. **Bracket notation is mandatory for numbers and years.** `[ 2026 ]`, `[ 01 ]`, `[ 47 ]`. Small numerators in parentheses: `(01)`, `(02/10)`.
9. **Brand wordmark on every slide.** Consistent position (bottom-left default), condensed uppercase, letterspaced. Replace `AKTIVBRAND` with the user's actual brand.
10. **The cover headline is a hook, not a topic label.** "Our services" is a label; "What most founders get wrong about their first tax setup" is a hook. Hook patterns that work here: counterintuitive observations ("Why most [respected group] [counterintuitive behaviour]"), specific stakes ("The [number] decisions that compound over [time]"), industry-level claims ("What's changing in [industry] in [year]"), named-risk framings ("The single failure mode that costs [audience] [outcome]"). Topic labels don't earn the swipe.
11. **Body text uses hard-justified columns on dedicated text slides.** The justified rigid column is part of the architectural register.
12. **No emoji.** Anywhere. The bracket notation and numerators do the typographic work.
13. **No drop shadows on text.** Only on the export button.
14. **Every gradient slide carries the `.gradient-slide` class AND a `.gradient-0X` class** — the shared class includes the legibility overlay that protects white text from washing out on brighter bloom areas. Missing either class breaks the deck.
15. **All headlines sentence case, at weight 400.** Never uppercase. Never bold. The restrained typographic register is what separates Cobalt from the uppercase-heavy packs elsewhere in the gallery (Annotated uses Archivo Black uppercase, Manifesto uses Inter Tight 900 uppercase). If Cobalt's display type appears in uppercase or at weight 600+, the gallery packs stop being visually distinct.
16. **Curly typographic quotes `" "` and `' '`.** Straight quotes break the editorial register.
17. **Em-dash `—` preferred over hyphen.**
18. **Copy discipline — premium B2B voice:**
    - DO use: practice, system, architecture, review, considered, provisional, structure, align, compound, revisit, discipline, evidence, engagement
    - DO NOT use: hack, secret, unlock, transform, breakthrough, 10x, supercharge, game-changer, revolutionise, hustle, crush, dominate
19. **Body paragraphs are 2-4 sentences max on any non-column slide.** Column slides can run longer because the column discipline holds the reader.
20. **The brand placeholders must be replaced.** `AKTIVBRAND` (throughout), `@YOURHANDLE` and `YOURBRAND.COM` (closer) get the user's actual values.

## IMAGERY REQUIREMENTS

Only 2 slides require photography (05 and 08). The default deck uses CORS-enabled Unsplash URLs that will export cleanly. Recommended URLs (B&W editorial register, figure-in-space or considered-scene):

- **Slide 05 hero photo:** `https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1400&h=1750&fit=crop` (figure in architectural space)
- **Slide 08 hero photo:** `https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1400&h=1750&fit=crop` (working scene — desk, hands, considered composition)

**Alternative URLs if the above don't resolve:**

- `https://images.unsplash.com/photo-1560250097-0b93528c311a?w=1400&h=1750&fit=crop` (portrait, considered)
- `https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1400&h=1750&fit=crop` (business formal, B&W-friendly)
- `https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=1400&h=1750&fit=crop` (close working shot)

**Imagery aesthetic:** editorial B&W, figure-in-space, motion blur or soft focus welcome, architectural composition. Avoid corporate handshakes, stock office interiors, smiling-at-camera headshots. The photos should feel like they come from a photographer's monograph, not from LinkedIn.

**For final publication,** users should supply their own photography. Unsplash defaults produce a working template; users' own brand photography (team shots, working scenes, location work) will produce the distinctive final result. This is called out explicitly because the photography is the single element most likely to weaken the pack if left as stock.

## BUSINESS CONTEXT

The user supplies the topic, the case study or thesis, the brand name, the handle, the domain, and ideally their own B&W photography. Treat the user's content as the source of truth. The example topic ("What most founders get wrong about their first tax setup") is a register guide.

This pack is for: management consultancies, strategy firms, financial advisors, executive coaches, law firms, architectural practices, design studios, premium service businesses, B2B agencies, private wealth advisors, fractional executives — any practice where the commercial register demands trust and gravitas.

This pack is not for: lifestyle content (use Spotlight), educational explainers (use Explainer), quote curation (use Editorial or Anthology's replacement), personal POV (use Manifesto), or anything where warmth and personality are the main register. The Cobalt register is deliberately cool — it signals competence first, personality second.

## TECHNICAL NOTES

- Single `index.html` file with embedded `<style>` and `<script>` blocks.
- Two CDN dependencies: Google Fonts (CSS), html2canvas (JS).
- No build step. No npm. No React. No Tailwind.
- Opens and renders correctly in any modern browser.
- The "Export all" button at top-right downloads 10 numbered JPEG files at 2x resolution (2160x2700px).
- The button hides itself during export so it never appears in the captured JPEG.
- Gradient images export cleanly because the export script pre-inlines them as base64 data URLs before calling html2canvas. CSS background images cannot be exported by html2canvas alone — see the JPEG EXPORT section for the rationale.
- The HTML must be readable and editable by a non-developer. Comments above each slide identifying template type and gradient variant.

## SECTIONS TO INCLUDE (FINAL CHECKLIST)

- [ ] Single `index.html` with embedded `<style>` and `<script>` blocks
- [ ] Google Fonts `<link>` for Inter Tight (400, 500, 600, 700)
- [ ] html2canvas CDN script tag in `<head>`
- [ ] Floating "Export all 10 slides as JPEG" button, top-right, cobalt
- [ ] Working JPEG export script
- [ ] CSS custom properties for the full colour system
- [ ] Four image-based gradient utility classes (`.gradient-01`, `.gradient-02`, `.gradient-03`, `.gradient-04`) using the exact hosted URLs provided in the pack
- [ ] Gradient images used as-is — never substituted with CSS `radial-gradient()` or AI-generated alternatives
- [ ] Pre-inlining helper functions (`fetchAsDataURL`, `getInlinedURL`, `inlineGradients`, `inlinePhotos`, `ensureInlined`) present in the export script — DO NOT simplify back to direct html2canvas calls
- [ ] Export click handler awaits `ensureInlined()` BEFORE the html2canvas loop
- [ ] `useCORS: true` in the html2canvas options as belt-and-braces (the pre-inlining is the actual fix)
- [ ] Try/catch around the export loop with a user-facing error message if the CORS fetch fails
- [ ] Reusable bracket notation and numerator patterns
- [ ] Reusable brand wordmark in consistent position across every slide
- [ ] Reusable hard-justified column body text treatment
- [ ] B&W photo treatment utility (grayscale filter + dark gradient overlay) on 2 slides
- [ ] All 10 slides written with real case-study copy (not placeholder text)
- [ ] HTML comments above each slide identifying template type and gradient variant
- [ ] At least four of the six gradient variants used across the deck
- [ ] Cover and closer share the same gradient (top-right) as bookends
- [ ] No emoji, no drop shadows on slide content
- [ ] No warm colours — only black, white, grey-chrome, cobalt

When the carousel is complete, the user opens `index.html` in a browser, clicks "Export all 10 slides as JPEG," and gets 10 ready-to-post JPEGs at 2160x2700px. If the deck reads as generic dark-mode design, if the gradients look like vertical fades instead of spherical blooms, if any warm colour appears, or if the photography feels like LinkedIn stock rather than editorial monograph — the pack has not landed. The signature design moves are: the cobalt radial bloom on true black, the condensed Inter Tight typography, the bracket notation and numerators, the hard column grids, and the disciplined monochrome-plus-cobalt colour system. These must be present and confidently executed.
