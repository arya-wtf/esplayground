const fs   = require('fs');
const path = require('path');

const API_KEY = process.env.OPENAI_API_KEY || '';
const API_URL = 'https://api.openai.com/v1/images/generations';
const MODEL   = 'gpt-image-2';
const OUT_DIR = path.join(__dirname, 'heroes');

const prompt = `Create ONE horizontal 16:9 website hero design reference, but DO NOT use a conventional website hero layout.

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

Make it feel like an Awwwards-level architectural magazine homepage, structurally different from a normal SaaS hero.`;

async function main() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR);

  console.log('Submitting to OpenAI gpt-image-2 (size 1536x1024 = 16:9)...');
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, prompt, size: '1536x1024', n: 1 })
  });

  const text = await res.text();
  if (!res.ok) { console.error('✗ API error', res.status, ':', text.slice(0, 600)); process.exit(1); }

  const data = JSON.parse(text);
  const item = data.data?.[0];
  if (!item) { console.error('✗ No data[0]:', text.slice(0, 400)); process.exit(1); }

  let buf;
  if (item.b64_json) {
    buf = Buffer.from(item.b64_json, 'base64');
  } else if (item.url) {
    const img = await fetch(item.url);
    buf = Buffer.from(await img.arrayBuffer());
  } else {
    console.error('✗ No b64_json or url in response item. Keys:', Object.keys(item));
    process.exit(1);
  }

  const outPath = path.join(OUT_DIR, 'atelier.png');
  fs.writeFileSync(outPath, buf);
  console.log(`\n✓ DONE — saved ${(buf.length/1024).toFixed(0)} KB to heroes/atelier.png`);
}

main().catch(e => { console.error('\n✗ ERROR:', e.message); process.exit(1); });
