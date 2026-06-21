# ES Playground — Editorial Design Studio

A single static site that pairs **design prompts** with their **rendered visuals**. Three tabs:

| Tab | Left (copy-paste prompt) | Right (visual) |
|-----|--------------------------|----------------|
| **Hero Library** | 10 editable hero prompts | 10 pre-generated 16:9 hero images (`heroes/`) |
| **Full Landing Page** | Founder Letter DesignMD (`.md`) | Live scrollable editorial website (`founder-letter.html`) |
| **Carousel Gen** | Cobalt Carousel build prompt (`.md`) | Live 10-slide deck with JPEG export (`cobalt-carousel.html`) |

## Files

- `index.html` — the studio hub (open this)
- `founder-letter.html` — full editorial landing page demo
- `cobalt-carousel.html` — 10-slide carousel with "Export all as JPEG"
- `prompts.js` — the two `.md` prompts embedded as JS so they load under `file://` too
- `heroes/*.png` — the 10 generated hero reference images
- `generate.js` / `test-one.js` — offline image generation via OpenAI `gpt-image-2`
  (reads `OPENAI_API_KEY` from the environment; no keys are committed)
- `*.md` — the source design prompts

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Regenerate hero images

```bash
export OPENAI_API_KEY=sk-...
node generate.js          # skips images that already exist in heroes/
```

## Regenerate `prompts.js` after editing a `.md`

```bash
node -e 'const fs=require("fs");const esc=s=>JSON.stringify(s).replace(/<\/script>/g,"<\\/script>");fs.writeFileSync("prompts.js","window.FOUNDER_MD="+esc(fs.readFileSync("Founder Letter — Editorial Authority Homepages DesignMD.md","utf8"))+";\nwindow.COBALT_MD="+esc(fs.readFileSync("Cobalt Carousel — Editorial carousel systems.md","utf8"))+";\n")'
```
