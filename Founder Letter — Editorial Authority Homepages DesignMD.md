# Founder Letter — Editorial Full-Bleed Publishing Site

> A reusable DesignMD for building a premium founder-led publishing/advisory website inspired by the **Sociotype / Editorial White Canvas** reference style. Use the reference for composition, pacing, typography, and motion language only. Do **not** copy the original brand, logo, exact text, or source assets.

## Replication Contract

Build a complete, scrollable editorial website — not just a hero.

This design should feel like:
- A serious editorial product.
- A founder/advisor's owned publishing system.
- Image-led, typographic, spacious, and premium.
- More like a design-forward type foundry/editorial archive than a SaaS landing page.

Do **not** make it look like:
- A generic newsletter page.
- A chunky SaaS homepage.
- A card-heavy dashboard.
- A blog template.

## Brand Variant

**Brand:** Founder Letter  
**Category:** founder-led publishing / advisory / point-of-view platform  
**North-star line:** Your point of view, structured into a business.  
**Tone:** editorial, sharp, calm, serious, premium, quiet authority.

## Source Assets

> **ASSET STATUS (verified):** Only the hero video below is live. The hero poster and all three
> editorial-break images on `playground.bravebrand.com` now return **404** and must NOT be used —
> replace them with your own assets. If no editorial images are available, **omit the editorial
> image-break sections entirely** rather than rendering empty placeholders.

### Hero video — ✅ LIVE

```txt
https://d8j0ntlcm91z4.cloudfront.net/user_30c6yRkxUog0TZ5432rCR7HN4Pe/hf_20260501_043717_4ace7315-a1c5-41a1-927b-55f61cb54404.mp4
```

### Hero poster / fallback still — ⚠️ DEAD (404), supply your own

The original `founder-letter-clean-fullscreen-bg.webp` is gone. Provide your own poster still, or
rely on the live video (it autoplays, so a missing poster is cosmetic only).

### Editorial image breaks — ⚠️ DEAD (404), supply your own or omit

The original `founder-letter-editorial-01/02/03.webp` URLs all 404. Either supply your own editorial
photography (full-width, flat, no rounded corners, ~48–54vh tall) or omit the image-break sections.
Every `<img>` should also carry `onerror="this.closest('.imgbreak')?.remove()"` so a dead URL never
leaves an empty grey box.

## Critical Hero Rules

The hero is the signature moment. Get this right before building the rest.

- The hero is **true viewport full bleed**: `100vw × 100vh`.
- No rounded frame.
- No inset container.
- No white margin around the image/video.
- Use a real HTML `<video>` as the background when video is available.
- Use the poster image as fallback.
- All text, nav, counters, and rules must be live HTML/CSS overlay — never baked into the image/video.
- Background media must contain **no fake UI**, no pills, no logos, no readable text, no nav, no counters, no white bars.

### Hero composition

Match this structure:

- Full-bleed animated editorial/macro background.
- Small top navigation over the video:
  - left: `Essays`
  - center: `FOUNDER LETTER`
  - right: `Systems / Advisory / Archive / Cart`
- Upper-left feature block:
  - `Featured: Point of View`
  - short two-line description.
- Thin horizontal divider/rule across the hero, with enough vertical room so the feature text does not collide with it.
- Top-right slide counter: `1/5`.
- Massive white bottom wordmark: `FOUNDER LETTER`.
- Wordmark should feel huge and editorial, but must stay inside the viewport. It may be tight, but should not look accidentally clipped.

Suggested hero copy:

```txt
Featured: Point of View
A publishing system for founders who sell through sharp thinking, clear arguments, and earned trust.
```

## Page Structure

Build this order:

1. Hero — full-viewport video background.
2. Archive section — clean editorial issue list.
3. Editorial image break 01 — breathing room, not a gallery.
4. Advisory section — two-column typographic section.
5. Process section — publishing operating system steps.
6. Editorial image break 02.
7. Notes / proof section — large quote + margin note.
8. Editorial image break 03.
9. Closing CTA.
10. Footer.

Images should act as **editorial pacing breaks between sections**, not be squeezed into text blocks.

## Section Specs

### 1. Archive

Purpose: show the publishing product has depth.

```txt
ARCHIVE / 02
Letters with a commercial spine.
```

Rows:

```txt
001 — The argument is the asset — How founders turn belief into commercial leverage.
002 — A sharper operating narrative — The difference between content and an owned point of view.
003 — Proof beats performance — Why trust compounds faster than launch tactics.
```

Layout:
- Two columns: section title left, issue rows right.
- Thin black top rule above rows.
- Each row has number, title, description, arrow.
- Hover: row background shifts barely gray; border darkens; arrow becomes more prominent.

### 2. Editorial image break 01

Purpose: visual breath after the archive.

Use your own editorial image. (The original `founder-letter-editorial-01.webp` is dead — 404.) Omit this section if no image is available.

Layout:
- Full-width image section, no text overlay.
- Caption below in tiny uppercase.
- Height around `48–54vh` desktop.
- Not a card. Not rounded. Flat image on white page.

### 3. Advisory

Purpose: explain what the founder gets.

Left: huge typographic specimen:

```txt
Point
Proof
Market
```

Right:

```txt
ADVISORY / 03
Turn expertise into a system people understand.
Founder Letter helps operators convert lived experience into essays, offers, frameworks, and assets that sell without performing.
Build your editorial system
```

Layout:
- Two-column editorial grid.
- No filled cards.
- Underlined text CTA.

### 4. Process

Purpose: make the system feel useful and replicable.

```txt
SYSTEM / 04
The publishing operating system.
```

Steps:

```txt
01 Position — Choose the commercial argument.
02 Write — Draft with precision and restraint.
03 Package — Turn ideas into reusable assets.
04 Publish — Ship essays, carousels, emails, and pages.
05 Compound — Let proof accumulate over time.
```

Layout:
- Horizontal step grid desktop.
- Vertical stacked steps on mobile.
- Thin top rule.
- No shadows.
- No rounded cards.

### 5. Editorial image break 02

Use your own editorial image. (The original `founder-letter-editorial-02.webp` is dead — 404.) Omit this section if no image is available.

Purpose: reset pace before proof/notes.

### 6. Notes / proof

Purpose: communicate the underlying belief.

Large quote:

```txt
“A founder’s best marketing asset is not volume. It is a clear argument repeated with increasing proof.”
```

Margin note:

```txt
MARGIN NOTE
Use this section for testimonials, operating beliefs, or proof annotations once real assets are provided.
```

Layout:
- Large quote left.
- Margin note right with a vertical rule.
- Keep white space generous but not empty.

### 7. Editorial image break 03

Use your own editorial image. (The original `founder-letter-editorial-03.webp` is dead — 404.) Omit this section if no image is available.

Purpose: final visual breath before CTA.

### 8. Closing CTA

```txt
Write the argument your market remembers.
Start here
View archive
```

Layout:
- White background.
- Large headline left.
- Underlined CTAs right/below.
- No giant colored CTA panel.

## Typography Tokens

Inspired by the Sociotype extraction:

```css
:root {
  --color-canvas-white: #ffffff;
  --color-ink-black: #000000;
  --color-medium-gray: #818181;
  --color-faded-gray: #9d9d9d;
  --color-light-gray: #d6d6d6;

  --text-caption: 11px;
  --text-body: 14px;
  --text-heading: 26px;
  --text-display-sm: 40px;
  --text-display: clamp(78px, 11.7vw, 180px);

  --section-gap: 96px;
  --image-break-gap: 96px;
}
```

Font guidance:
- Use a precise sans-serif for navigation, labels, rows, captions, and body.
- Use a sharp editorial display serif for giant wordmarks/specimen text if available.
- If exact typefaces are unavailable, use:
  - Functional text: `Inter Tight`, `Geist`, `Suisse Intl`, or system sans.
  - Display: `Instrument Serif`, `Editorial New`, `Canela`, `Cormorant Garamond`, or a sharp editorial serif.

## Visual Rules

- Dominant background: white.
- Primary text: black.
- Secondary text: medium gray.
- Dividers: thin `#d6d6d6` or black where emphasis is needed.
- No saturated CTA colors.
- No shadows except the video/image itself if unavoidable.
- Border radius: `0px` for page sections and images.
- Interactions are ghosted/underlined, not filled buttons.

## Motion Contract

Motion is required. It should feel smooth, editorial, and premium — not bouncy SaaS.

### Hero motion

- Video background autoplays, muted, looped, playsInline.
- The video should be subtle: organic drift, depth, paper/floral/ink breathing.
- Nav fades in first.
- Feature text fades/slides in subtly.
- Divider line draws left-to-right.
- Bottom wordmark rises in from below.

### Sticky / parallax behavior

- Hero stays locked/sticky at the top.
- Body content slides over the hero on scroll.
- Use a white editorial surface for body content so the hero does not bleed through at the bottom.
- At the end of the page, CTA/footer must cover the sticky hero completely.

### Section motion

- Archive rows reveal sequentially.
- Image breaks fade/raise in as editorial pauses.
- Process step rows reveal left-to-right.
- Notes section fades in with margin note after quote.
- CTA text and links appear with a small stagger.

Recommended easing:

```css
cubic-bezier(.16, 1, .3, 1)
```

Forbidden motion:
- No bouncy springs.
- No spinning.
- No fast zooms.
- No chaotic parallax.
- No scroll-jacking.

Reduced motion:
- Disable video or pause it.
- Show poster image instead.
- Keep instant opacity changes only.

## Implementation Notes

Hero video example:

```html
<section class="hero">
  <div class="frame">
    <video class="heroVideo" autoplay muted loop playsinline poster="POSTER_URL">
      <source src="VIDEO_URL" type="video/mp4" />
    </video>
    <div class="topbar">...</div>
    <div class="feature">...</div>
    <div class="rule"></div>
    <div class="count">1/5</div>
    <h1>FOUNDER LETTER</h1>
  </div>
</section>
```

Hero CSS essentials:

```css
.hero {
  height: 100vh;
  padding: 0;
  position: sticky;
  top: 0;
  z-index: 0;
}

.frame {
  position: relative;
  height: 100vh;
  overflow: hidden;
  border-radius: 0;
}

.heroVideo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contentStack {
  position: relative;
  z-index: 2;
  background: #fff;
  box-shadow: 0 -28px 70px rgba(0,0,0,.08);
}
```

## QA Checklist

Before calling the output valid:

- Hero is true full viewport, not inside a rounded card.
- Hero media contains no baked-in text/UI/pills.
- Live overlay text is readable and not clashing with the video.
- Bottom wordmark is huge but not accidentally clipped.
- Body content slides over sticky hero.
- Sticky hero does not appear below footer/CTA.
- Images are editorial breaks between sections, not squeezed into content blocks.
- Page has a complete rhythm: hero → content → image → content → image → proof → image → CTA.
- Hover states are subtle and editorial.
- Reduced-motion fallback exists.
