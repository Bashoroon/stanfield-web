# Stanfield Comprehensive Academy — website

Next.js 16 (App Router, Tailwind CSS 4) site for stanfieldschool.com, deployed to
Cloudflare Workers with [OpenNext](https://opennext.js.org/cloudflare).

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
```

## Preview on the Workers runtime

```bash
npm run preview      # builds with OpenNext and serves with wrangler
```

## Deploy

```bash
npx wrangler login   # once
npm run deploy
```

Config lives in `wrangler.jsonc` (Worker name, compatibility flags, static assets)
and `open-next.config.ts`. Every page is prerendered, so the incremental cache is
read from Workers static assets: no R2 bucket or KV namespace is needed. To serve
on the school's domain, uncomment the `routes` block in `wrangler.jsonc`.

## Editing content

All copy lives in `src/lib/`:

- `site.ts`: contact details, hero slides, stats, testimonials, FAQs, dress code, programmes
- `content.ts`: blog posts and events
- `gallery.json`: gallery photos (slug, category, alt text, size)

Photos are pre-optimised WebP in `public/images/photos/` (`<slug>.webp` full size,
`<slug>-sm.webp` thumbnail).
