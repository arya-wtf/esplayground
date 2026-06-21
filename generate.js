const fs   = require('fs');
const path = require('path');

const API_KEY = process.env.OPENAI_API_KEY || '';
const API_URL = 'https://api.openai.com/v1/images/generations';
const MODEL   = 'gpt-image-2';
const OUT_DIR = path.join(__dirname, 'heroes');

const brands = [
  {
    slug: 'atelier',
    name: 'Atelier',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: luxury real estate editorial / architectural property brand.

Layout archetype: full-bleed architectural magazine cover.

Composition first:

- Full-bleed cinematic architectural interior/exterior image dominates the entire canvas.
- Typography is integrated like a luxury magazine cover: oversized serif title crossing the image, elegant vertical captions, small navigation tucked into the edges.
- No left-column marketing block. No image-right/copy-left split. No eyebrow/subheadline/two-button stack.
- CTA should appear as one discreet editorial stamp or small pill in a corner, not two buttons.
- Use asymmetry, cropping, negative space, and cover-design hierarchy.

Palette: warm limestone, cream, black ink, aged gold, muted olive shadow.

Typography: large readable editorial serif headline, refined sans for small UI.

Copy to include legibly but minimally: "ATELIER", "Homes with a point of view", "View collection".

Make it feel like an Awwwards-level architectural magazine homepage, structurally different from a normal SaaS hero.`
  },
  {
    slug: 'orchard-signal',
    name: 'Orchard Signal',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: AI email marketing / lifecycle automation for premium brands.

Layout archetype: botanical field-notes / layered notebook composition.

Composition first:

• Design the hero like an open field journal on a sunlit desk: layered botanical diagrams, email flow cards as paper tabs, stamped labels, handwritten-style annotations, soft data vines.
• Text is distributed through the journal layout: title on a large paper sheet, nav as small index tabs, CTA as a red stamp or bookmark label.
• No left-side copy block. No image-right split. No eyebrow/subheadline/two-button pattern.
• The visual should feel like a living system map, not a marketing landing page.
• Leave readable space, but make the composition work as an editorial object.

Palette: ivory, parchment, sage, cranberry ink, espresso, faint brass.

Typography: clear readable serif for main title, simple sans for labels.

Copy to include legibly but minimally: "ORCHARD SIGNAL", "Email flows that grow", "Map the system".

Make it Awwwards-level, airy, editorial, and structurally unique.`
  },
  {
    slug: 'orbital',
    name: 'Orbital',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: AI automation agency / operations command system.

Layout archetype: circular operations atlas / radial interface.

Composition first:

• The center of the hero is a large circular atlas/orbit map, like a premium mission table viewed from above.
• Headline and labels curve around or anchor to the circle. Navigation can sit as a slim side rail or top-right coordinates.
• CTA appears as a single compass tab / launch marker connected to the radial system.
• No left-column marketing block. No image-right split. No eyebrow/subheadline/two-button stack.
• Use the radial map as the actual layout grid.

Palette: porcelain white, pale stone, cobalt blue, oxblood red, deep navy ink, chrome grey.

Typography: readable editorial serif headline, precise technical sans labels.

Copy to include legibly but minimally: "ORBITAL", "Automation has a map", "Build your atlas".

Make it feel like a premium strategy atlas, not a dark SaaS dashboard.`
  },
  {
    slug: 'verde',
    name: 'Verde',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: wellness / recovery / physical therapy clinic.

Layout archetype: calm centered wellness monument.

Composition first:

• Create a serene centered composition: one sculptural recovery object/body silhouette/treatment table framed by soft architectural arches, natural light, and botanical shadows.
• Headline is centered below or around the object like a gallery plaque, not a left-column block.
• Navigation should be minimal and floating; CTA is a single calm appointment chip or card at the bottom center.
• No two-button pattern. No image-right split. No standard SaaS hero.
• Make the hero feel like a spa gallery installation meets medical trust.

Palette: warm off-white, eucalyptus, mineral clay, soft taupe, charcoal text.

Typography: readable warm serif headline, clean sans body.

Copy to include legibly but minimally: "VERDE", "Recovery, designed around you", "Start assessment".

Make it premium, calm, and structurally distinct.`
  },
  {
    slug: 'northlane',
    name: 'Northlane',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: B2B SaaS command center / operations platform.

Layout archetype: asymmetric product OS command surface.

Composition first:

• The hero should look like a live product operating system, not a marketing page.
• Use an asymmetric app shell: vertical navigation rail, large command canvas, floating panels, top status bar, one embedded headline panel inside the product UI.
• The copy should appear as part of the interface, not as an external left hero column.
• CTA is a single command input/button inside the OS, such as "Run demo".
• No eyebrow/subheadline/two-button stack. No decorative image-right composition.

Palette: clean cloud white, graphite, icy blue, electric lime micro accents, soft grid lines.

Typography: precise readable sans with optional serif headline inside a card.

Copy to include legibly but minimally: "NORTHLANE", "Run the company from one surface", "Run demo".

Make it feel like a premium product UI screenshot crossed with an Awwwards homepage.`
  },
  {
    slug: 'monolith',
    name: 'Monolith',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: AI infrastructure / developer platform.

Layout archetype: brutalist terminal poster / typography-led slab.

Composition first:

• Design it like a brutalist launch poster fused with a terminal screen.
• Huge block typography dominates the canvas, partly cropped by the frame. System logs, code fragments, and grid coordinates become texture.
• One heavy monolithic 3D server/object sits low or off-center, secondary to the typography.
• Navigation is a raw command row or terminal menu, not a normal header.
• CTA is a single terminal command line like "deploy --now", not buttons.
• No left-side copy block, no image-right split, no polished SaaS two-button stack.

Palette: bone white, black, acid green, warning orange, steel grey.

Typography: brutal readable slab/serif or monospace hybrid, huge and clear.

Copy to include legibly but minimally: "MONOLITH", "Infra for agents that ship", "deploy --now".

Make it bold, weird, and codeable.`
  },
  {
    slug: 'aurora-house',
    name: 'Aurora House',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: luxury retreat / hospitality brand.

Layout archetype: cinematic retreat title card / horizon composition.

Composition first:

• Make it feel like the opening title card of an A24-style travel film.
• Wide landscape horizon, cabin/retreat silhouette, atmospheric sky, gentle depth.
• Title is centered or low across the horizon like film typography; nav can be tiny along the bottom edge or side.
• CTA is a single understated reservation label or room-key tag.
• No left-column copy block. No image-right split. No eyebrow/subheadline/buttons stack.
• Let mood, horizon, and cinematic framing drive the layout.

Palette: dawn peach, mist blue, pine shadow, warm cream, soft charcoal.

Typography: elegant readable serif for title, small cinematic sans for navigation.

Copy to include legibly but minimally: "AURORA HOUSE", "Stay where the sky slows down", "Reserve".

Make it emotional, spacious, and structurally unlike the others.`
  },
  {
    slug: 'civic-lab',
    name: 'Civic Lab',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: AI governance / policy / advisory firm.

Layout archetype: government briefing wall / document grid.

Composition first:

• Design the hero like a high-end policy briefing wall: pinned documents, maps, redacted strips, stamps, charts, and civic architecture textures arranged in a disciplined grid.
• The headline appears as a formal memo title or stamped document header, not a hero text block.
• Navigation could be vertical document tabs or top archival labels.
• CTA is a single stamped action label: "Request briefing".
• No left-side marketing block, no image-right split, no two-button CTA pattern.
• Use hierarchy like a briefing dossier, not SaaS.

Palette: paper white, navy, civic red, institutional beige, black ink, muted blue-grey.

Typography: readable authoritative serif, small bureaucratic sans/mono labels.

Copy to include legibly but minimally: "CIVIC LAB", "Govern AI before it governs you", "Request briefing".

Make it sophisticated, serious, and visually different.`
  },
  {
    slug: 'velvet-commerce',
    name: 'Velvet Commerce',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: luxury fashion ecommerce.

Layout archetype: fashion campaign ecommerce spread.

Composition first:

• Design like a high-fashion campaign spread, not a normal ecommerce homepage.
• Large model/product photography fills most of the frame, with oversized typographic wordmark layered across it.
• Product cards/prices appear as small gallery labels, not dashboard cards.
• Navigation may be vertical along one side, like a fashion magazine spine.
• CTA is a single boutique tag: "Shop the edit".
• No left-copy/image-right layout. No eyebrow/subheadline/two buttons.

Palette: deep burgundy, blush, black satin, cream, chrome highlight.

Typography: expressive but readable fashion serif plus minimal sans labels.

Copy to include legibly but minimally: "VELVET COMMERCE", "The winter edit", "Shop the edit".

Make it luxurious, editorial, and structurally distinct.`
  },
  {
    slug: 'signal-foundry',
    name: 'Signal Foundry',
    prompt: `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

Business: creative AI studio / content engine.

Layout archetype: creator studio timeline / diagonal production board.

Composition first:

• Use a dynamic diagonal composition: storyboards, frames, prompt cards, render previews, timeline strips, and production notes move across the screen from bottom-left to top-right.
• Headline is embedded into the production board as a large title card, not as a left-side text stack.
• Navigation can be represented as small studio tabs or frame labels.
• CTA is a single highlighted timeline marker: "Start a build".
• No standard hero stack, no image-right split, no two-button pattern.
• The design should feel like a working creative studio wall captured mid-production.

Palette: black cherry, amber film light, cream paper, graphite, neon coral micro accents.

Typography: readable cinematic serif for title cards, condensed sans/mono for production labels.

Copy to include legibly but minimally: "SIGNAL FOUNDRY", "Turn ideas into moving systems", "Start a build".

Make it energetic, premium, and clearly different from the other nine.`
  }
];

async function generateOne(brand) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model:  MODEL,
      prompt: brand.prompt,
      size:   '1536x1024',
      n:      1
    })
  });

  const text = await res.text();
  if (!res.ok) throw new Error(`API ${res.status}: ${text.slice(0, 300)}`);

  let data;
  try { data = JSON.parse(text); } catch { throw new Error(`Bad JSON: ${text.slice(0, 200)}`); }

  const item = data.data?.[0];
  if (!item) throw new Error('No data[0] in response');

  let buf;
  if (item.b64_json) {
    buf = Buffer.from(item.b64_json, 'base64');
  } else if (item.url) {
    const img = await fetch(item.url);
    if (!img.ok) throw new Error(`Download failed: ${img.status}`);
    buf = Buffer.from(await img.arrayBuffer());
  } else {
    throw new Error('No b64_json or url in response item');
  }

  const outPath = path.join(OUT_DIR, `${brand.slug}.png`);
  fs.writeFileSync(outPath, buf);
  return outPath;
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR);

  const todo = brands.filter(b => {
    const existing = path.join(OUT_DIR, `${b.slug}.png`);
    if (fs.existsSync(existing)) {
      console.log(`  skip  ${b.name}  (already exists)`);
      return false;
    }
    return true;
  });

  console.log(`\n  Generating ${todo.length} images in parallel...\n`);

  const results = await Promise.all(todo.map(async (brand) => {
    try {
      await generateOne(brand);
      console.log(`  ✓ ${brand.name}`);
      return { name: brand.name, status: 'ok' };
    } catch (e) {
      console.log(`  ✗ ${brand.name}  →  ${e.message}`);
      return { name: brand.name, status: 'error', error: e.message };
    }
  }));

  console.log('\n── Summary ──────────────────');
  for (const r of results) {
    const icon = r.status === 'ok' ? '✓' : '✗';
    console.log(`  ${icon}  ${r.name}${r.error ? `  →  ${r.error}` : ''}`);
  }

  const failed = results.filter(r => r.status === 'error');
  if (failed.length) {
    console.log(`\n  ${failed.length} failed — re-run "node generate.js" to retry only the missing ones.`);
  }
}

main().catch(e => { console.error(e); process.exit(1); });
