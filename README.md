# JX2 Tech site

Marketing site for JX2 Tech: data and analytics for NetSuite companies that move physical goods.
English at `/`, Portuguese at `/pt`. Fully static (44 prerendered pages), no backend.

The home page is deliberately short: an opening scene and five compact blocks. Depth lives one click away on `/work`, `/offers` and `/about`.

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4 (design tokens in `app/globals.css`)
- framer-motion for the interactive pieces
- `sharp` (dev only) to convert screenshots to WebP

## Run it

```bash
npm install
cp .env.example .env.local   # optional, see below
npm run dev                  # http://localhost:3000
npm run typecheck
npm run build && npm start
```

## Settings (environment variables)

| Variable | What it does | When empty |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical address, used in `og:url`, canonical links and the sitemap | Falls back to `https://jjpeduti.vercel.app` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shows the "Open in your email app" button in the contact section | Button is not rendered |
| `NEXT_PUBLIC_BOOKING_URL` | Shows the "Book a 30-minute call" button | Button is not rendered |

Nothing fake ships: a missing value hides its button instead of showing a placeholder.
The contact section builds a message from three questions and hands it to e-mail, the clipboard or LinkedIn. There is no form endpoint.

## Where things live

```
app/
  (en)/            English routes: /, /work, /work/[slug], /offers, /about
  pt/              The same routes under /pt
  opengraph-image/ Social card (1200x630), generated at build time
  globals.css      Colors, type, reveal and motion utilities
content/
  projects.ts      The 15 projects: copy in EN and PT, pillar, stack, outcome
  work-assets.json Generated list of screenshots (do not edit by hand)
lib/
  i18n/en.ts, pt.ts  All interface and home page copy
  site.ts            Name, LinkedIn, environment-driven settings
  metadata.ts        Title, description, canonical, hreflang, Open Graph
components/
  layout/   Header, footer, page shell
  brand/    Logo (provisional mark)
  home/     Opening scene, compact home blocks, and the full offers, pipeline and about sections
  pages/    /offers and /about
  work/     Gallery, case page, lightbox, video embed
  motion/   Reveal on scroll, count up
public/shots/<project>/  WebP screenshots, 01.webp is the main one
scripts/sync-work-assets.mjs
```

## Common changes

**Opening scene.** `components/home/IntroScene.tsx` moves the same 60 blocks through three layouts (yard, spreadsheet, live screen). Positions live in the `SPEC` object at the top of the file, one set for desktop and one for phones. The three headline lines and the labels are in `intro` in the dictionaries.

**Headline, offers, about, any text.** Edit `lib/i18n/en.ts` and `lib/i18n/pt.ts`. Both files have the same shape, and TypeScript fails the build if one is missing a key.

**A project.** Edit its entry in `content/projects.ts`. `group` decides the pillar it appears under (`warehouse`, `netsuite`, `bi`, `tools`). The project shown as proof for each pillar on the home page is set in `services.items[].project` in the dictionaries.

**Screenshots.** Regenerate the PNG replicas, then run:

```bash
npm run sync:shots -- --replicas <folder with the NetSuite replicas> --drive <folder with the dashboard projects>
```

Only the files listed in `MAP` inside the script are converted and published, so nothing else can end up in `public/`. Captions per image are optional (`captions` in `content/projects.ts`).

**Videos.** Upload the teaser or tour to YouTube as unlisted and set `youtubeId` on the project. The case page then shows a click-to-play player (no YouTube script loads before the click).

**Logo.** Replace the paths in `components/brand/Logo.tsx`, `app/icon.svg` and `app/opengraph-image/route.tsx`.

## Content rules

- Every screen on the site is a replica with fictional data under the brand "DEMO CO.".
- No client names, no real figures, no real screenshots.
- No prices on the offers. Pricing goes in the proposal.

## Motion and accessibility

- Content is visible without JavaScript. Reveal-on-scroll only hides elements after the script has loaded, and a failsafe shows everything if it does not start.
- All animation respects `prefers-reduced-motion`.
- The opening scene plays once and then waits. With reduced motion it starts on the final state.
- The interactive demos (payment batch, stock position, late orders, pipeline run) are keyboard reachable and run on sample data.

## Deploy

Any static-friendly Next.js host works. On Vercel, set the three environment variables in Project Settings before promoting to production.
