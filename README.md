# Hubbly: marketing & legal website

The public website for **Hubbly**, a happy little home for your family's day.
Built as a fast, static, accessible site with [Astro](https://astro.build) +
[Tailwind CSS v4](https://tailwindcss.com). Deploys to **gethubbly.app**.

---

## Quick start

```bash
npm install      # install dependencies
npm run dev      # local dev server → http://localhost:4321
npm run build    # type-check + production build into dist/ + link check
npm run preview  # preview the production build locally
```

Requires **Node 20+** (see `.nvmrc`).

---

## Project structure

```
hubbly/
├─ astro.config.mjs          ← site URL, integrations, Tailwind
├─ public/                   ← static assets served as-is
│  ├─ CNAME                  ← gethubbly.app (GitHub Pages custom domain)
│  ├─ favicon.svg, hubbly-icon.png, og-image.png, robots.txt, site.webmanifest
├─ scripts/generate-og.mjs   ← regenerates the Open Graph share image
└─ src/
   ├─ assets/                ← images optimised by Astro (the app icon)
   ├─ components/
   │  ├─ ui/                 ← primitives: Button, Card, Section, Icon, Logo, …
   │  ├─ layout/             ← Nav, Footer
   │  ├─ home/               ← one file per home-page section
   │  ├─ legal/Callout.astro ← callout boxes used inside legal pages
   │  └─ seo/                ← Seo + JsonLd meta components
   ├─ content/               ← CONTENT COLLECTIONS (edit these to change copy)
   │  ├─ features/*.md       ← one Markdown file per feature card
   │  └─ faqs/*.md           ← one Markdown file per FAQ
   ├─ content.config.ts      ← content-collection schemas
   ├─ data/                  ← typed TS data: site, nav, pricing, social, …
   ├─ layouts/               ← BaseLayout + LegalLayout
   ├─ lib/schema.ts          ← JSON-LD structured-data builders
   ├─ pages/                 ← routes: index, 404, privacy/terms/cookies/support (MDX)
   └─ styles/global.css      ← Tailwind + brand design tokens
```

---

## Editing content (no code needed)

| To change… | Edit… |
|---|---|
| A feature card | a file in `src/content/features/`: add a file to add a feature |
| An FAQ | a file in `src/content/faqs/` |
| Nav / footer links | `src/data/nav.ts` |
| **Pricing tiers** | `src/data/pricing.ts` |
| "For families" cards | `src/data/audiences.ts` |
| Company / contact / store links | `src/data/site.ts` |
| Social links | `src/data/social.ts` |
| Legal pages | `src/pages/privacy.mdx`, `terms.mdx`, `cookies.mdx`, `delete-account.mdx` |
| Support page | `src/pages/support.mdx` |
| Brand colours / fonts | `src/styles/global.css` (`@theme` block) |

After changing the OG image inputs, regenerate it: `node scripts/generate-og.mjs`.

---

## Before launch: remaining items

Company details, pricing, socials and governing law are all confirmed and wired
in. Both store links remain, pending the app listings going live. Launch is
Android and iOS together, UK first (owner decision 2026-12-09), so the home page
shows both badges with a "Soon" ribbon. On launch day set `androidLive` and
`iosLive` in `src/data/site.ts` and fill in the App Store URL.

1. **Play Store link**: `STORES.android` points at the expected listing URL
   (`com.perfectday.hubbly`); confirm once the Play listing is live.

### Confirmed details

- **Company**: PerfectDay Technologies Ltd, registered in England & Wales,
  company no. **16952922**, registered office 71-75 Shelton Street, Covent
  Garden, London WC2H 9JQ. Wired into `src/data/site.ts`; flows into the footer
  and legal pages.
- **Pricing**: a **30-day free trial** (no card), then one household
  subscription: **£4.99/month or £44.99/year**. Founders rate **£2.99/month or
  £29.99/year** for the first 100 households. No packs or extras are sold at
  launch, and the site must not type a saving percentage. Source of truth is the
  app repo's `docs/PRICING.md`. Edit in `src/data/pricing.ts`.
- **Socials**: `@gethubbly` on Instagram, Facebook and X.
- **Markets**: UK first, on Android and iOS. Other countries are planned, not on
  sale. Review local law before entering other markets.

### Decisions already taken
- The brief referenced `hubbly-icon.jpg`; the real asset is the app's
  `assets/icon.png`, copied here as `hubbly-icon.png`.
- The feature cards live in `src/content/features/`. Each card has a `span`
  (2, 3 or 4) and the spans in each row must add up to 6, so check the grid
  when adding or removing a card. Only list features that are released and not
  behind a flag in the app (see the app's `src/sync/featureFlags.ts`). The home
  page adds an "And more on the way" tile after the cards.
- The website itself ships with **no analytics and no tracking cookies**. The
  *app's* Sentry + PostHog analytics are disclosed in the privacy/cookie pages.

---

## Deployment

### Option A: GitHub Pages (configured)

A workflow at `.github/workflows/deploy.yml` builds and deploys on every push to
`main`. To go live:

1. **Create the GitHub repo** and push this project to it.
2. **Enable Pages**: repo *Settings → Pages → Build and deployment →
   Source = GitHub Actions*.
3. **Point DNS at GitHub Pages** at your domain provider for `gethubbly.app`:
   - Apex domain: four `A` records to `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153` (and/or `AAAA` records for IPv6).
   - Or a `CNAME` for `www` → `<your-user>.github.io`.
   The `public/CNAME` file already tells Pages to serve `gethubbly.app`.
4. Push to `main`: the Action builds and publishes. Tick *Enforce HTTPS* in
   Pages settings once the certificate is issued.

### Option B: Vercel (one-click)

Astro is auto-detected by Vercel: no config required.

1. Go to **vercel.com/new** and import the repository (or use a deploy button:
   `https://vercel.com/new/clone?repository-url=<your-repo-url>`).
2. Framework preset: **Astro**. Build command `npm run build`, output `dist`.
3. Add `gethubbly.app` under *Project → Settings → Domains* and follow Vercel's
   DNS instructions.

If you deploy to Vercel instead of Pages, you can delete
`.github/workflows/deploy.yml` and `public/CNAME`.

---

## Tech notes

- **Astro static output**: zero JavaScript shipped except one small bundle
  (scroll-reveal, sticky nav, mobile menu, FAQ accordion, count-up).
- **Tailwind v4** via `@tailwindcss/vite`; design tokens live in `@theme` in
  `src/styles/global.css`, ported from the app's `theme/tokens.ts`.
- **Fonts** (Fredoka + Nunito) are self-hosted via `@fontsource-variable/*`: no
  Google Fonts CDN request, so the site makes zero third-party calls.
- **Animation**: scroll-reveal, parallax, pointer-tilt and CSS keyframes, all
  gated behind `prefers-reduced-motion`.
- **Page transitions**: native cross-document View Transitions (CSS only).
- **SEO**: per-page title/description, Open Graph + Twitter cards, JSON-LD
  (`Organization`, `SoftwareApplication`, `FAQPage`, `WebPage`), `sitemap-index.xml`
  and `robots.txt`.
- **Accessibility**: semantic landmarks, skip link, focus-visible styling,
  labelled controls, WCAG-AA-minded colour contrast.
