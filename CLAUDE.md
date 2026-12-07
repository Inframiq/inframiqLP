# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # start dev server at localhost:3000
npm run build    # production build
npm run lint     # ESLint (Next.js core-web-vitals + TypeScript rules)
npm run start    # serve production build
npm test         # node --test on tests/*.test.mjs (pure modules in src/lib)
```

Tests run on Node's built-in runner with native TypeScript type-stripping, so the modules they import (`src/lib/iq/geometry.ts`, `src/lib/hero/streams.ts`, `src/lib/time/zones.ts`, `headlineVariants.ts`, `mailShieldJourneys.ts`, `simulynPricing.ts`, `kripaxReview.ts`, `painPoints.ts`, `mailTemplates.ts`, `productFaq.ts`, `services.ts`, `company.ts`, `privacy.ts`, `feedback.ts`) must stay pure: no `@/` imports. Relative imports between them use the `.ts` extension (`allowImportingTsExtensions` is on).

## Stack

- **Next.js 16** (App Router) — this is a newer version; read `node_modules/next/dist/docs/` before writing any Next-specific code
- **React 19**
- **Tailwind CSS v4** — imported via `@import "tailwindcss"` in `globals.css`, not via `tailwind.config`; tokens are mapped in its `@theme inline` block; v4 has breaking changes from v3
- **Red Hat Display** (headlines, `h1`–`h3`, `.t-display-*`), **Red Hat Text** (body) and **Geist Mono** (short data labels) via `next/font/google` (`src/lib/fonts.ts`)
- **Framer Motion 12** — used sparingly (parallax, route fade); most motion is CSS
- **Lucide React** — icon library
- **TypeScript strict mode** — `@/*` maps to `src/*`

## Architecture

### Routing & pages

| Route | File | Content component |
|---|---|---|
| `/` | `src/app/page.tsx` | Assembles the homepage sections in order |
| `/products` | `src/app/products/page.tsx` | `ProductIndex` (rows + previews) and `FaqList` |
| `/products/kripax` | `src/app/products/kripax/page.tsx` | `ReviewDemo` hero, `FeatureWalkthrough`; "Try KripaX" → the external app (`routes.kripax`) |
| `/products/mail-shield` | `src/app/products/mail-shield/page.tsx` | `DevHero`, `PipelineDemo`, `PainPoints`, `NotifyBand` |
| `/products/simulyn` | `src/app/products/simulyn/page.tsx` | `DevHero` with `SimulynSimulator variant="full"`, `PainPoints`, `NotifyBand` |
| `/websites` | `src/app/websites/page.tsx` | Header, one spread per kind (`WebsitePlate`), "Not from a template", `FaqList` |
| `/operations` | `src/app/operations/page.tsx` | Dark throughout: `CoverageBand size="hero"`, four services with `OpsMock`, coverage facts, `FaqList`; carries the `services` headline/CTA experiments |
| `/services` | `src/app/services/page.tsx` | "Two doors": one link to `/websites`, one to `/operations` |
| `/about` | `src/app/about/page.tsx` | Story, vision & mission, timeline, values as quotations, crew ledger from `team.ts`; copy in `src/lib/company.ts`; page-level `Person` JSON-LD |
| `/contact` | `src/app/contact/page.tsx` | `ContactForm` (in `Suspense`, `?product=` prefill), contact details, `TeamClock` (IST, after mount), `requestChecklist` |
| `/privacy` | `src/app/privacy/page.tsx` | The policy as a document; text in `src/lib/privacy.ts` (tested against what the code does: update it when analytics, forms or the survey change) |

`SiteNav` is rendered once in `src/app/layout.tsx`; each page renders its content plus `<SiteFooter />`. Page-level `metadata` exports live in the route file. Where things link to lives in `src/lib/site.ts` (`routes`, `contact`, `productList`): change targets there, not in components.

### Homepage sections

`src/app/page.tsx` stacks these in order (all in `src/components/home/`):
1. `Hero` — headline (A/B via `HeadlineVariant group="main"`) beside the solid iq mark on a soft cobalt wash: a static server-rendered SVG (`HeroPoster`, placed per frame by `heroLayout()` in `src/lib/hero/streams.ts`) at `lg`, a smaller `IqMark` above the copy below `lg`. The streams and their canvas were removed (2026-12-07); the stream helpers in `streams.ts` are unused
2. `Lines` (id="lines") — the overview: our products (from `productList`) first and largest, then Services (websites, support teams). Positioning (2026-12-07): products first, services second; security is only Mail Shield, never a cybersecurity offer
3. `ProductsChapter` (id="products") — KripaX showcase with the working review card (`ReviewDemo markers`); Mail Shield (`PipelineDemo`) and Simulyn (`SimulynSimulator`) as labelled illustrations. The demos live in `src/components/demos/` and are shared with the product pages
4. `WebsitesChapter` (id="websites") — illustrative wireframes (`WebsitePlate`)
5. `OperationsChapter` (id="operations") — night section with a live `CoverageBand` (clocks render only after mount: `useNow()` is `null` on the server)
6. `WhyInframiq` — the four values from `src/lib/values.ts`
7. `Closing` (id="demo") — closing line + `ContactForm`

The copy for the two service lines (service names, points, coverage facts, FAQs) lives in `src/lib/services.ts`; the homepage chapters and the three service pages all read it. Service copy carries no figures beyond "24/7" and "tier 1 / tier 2" (a test enforces it), and the operations mockups (`OpsMock`) show the structure of the work, never numbers.

`ContactForm` (homepage `Closing` and `/contact`) hands off to the visitor's mail app with `buildConsultationMailto` (`src/lib/mailTemplates.ts`) — there is no backend for requests. The success state shows `FeedbackSurvey`, which POSTs to `/api/feedback`.

### Products

`productList` in `src/lib/site.ts` is the single list of products: name, tagline, status, and `href` (the product's page on this site, `/products/<key>`). The nav menu, mobile sheet, footer, homepage and `/products` index all read it. KripaX's app lives elsewhere: link to it with `routes.kripax`, its page with `routes.kripaxPage`.

**To add a product:** create its route at `src/app/products/<key>/page.tsx` first (content + `<SiteFooter />`, metadata via `pageMetadata()` from `src/lib/pageMetadata.ts`), then add its `routes` entry and its `productList` entry, then a preview case in `ProductPreview` and its URL in `src/app/sitemap.ts`. Never add a `productList` entry whose page doesn't exist.

Products in development use `DevHero` (headline + CTA experiments for the product's group), `PainPoints` (keeps the `pain_point_card_*` events via `painPointEvent()`), and `NotifyBand` (mailto via `buildNotifyMailto()`; no backend). Their demos are labelled illustrative.

### Navigation

`SiteNav` (`src/components/nav/`) is a fixed 64px bar: transparent at the top, frosted after scrolling, and inverted over any element with `data-nav-theme="dark"`. Give every full-width section a `data-nav-theme` (`Section` does this from its `tone`). Nav order: Products (menu), Services (lit on `/services`, `/websites`, `/operations`), About. `ProductsMenu` is a disclosure (hover intent, click, Esc returns focus); `MobileSheet` is the full-screen menu below `lg`.

### Design system

Tokens live in `:root` in `src/app/globals.css` and are mapped to Tailwind colours (`bg-paper`, `text-ink`, `border-rule`, `bg-cobalt`, ...):

```
--paper #f6f7f9      page background        --ink #0e1424        primary text
--paper-2 #edeff3    alternate section      --graphite #4a5163   secondary text
--navy #1c2a47       the logo's navy        --mute #666b77       tertiary text
--navy-deep #0b1220  night sections         --cobalt #3461f0     the one accent
--rule / --rule-strong  hairlines           --ease               cubic-bezier(0.22,1,0.36,1)
```

Use the tokens (Tailwind classes or `var(--…)`) rather than literal hex in new components. All text meets WCAG AA: `text-mute` is the lightest text on light sections, and on dark sections nothing below `text-white/55` (body copy `text-white/65` or more). Type: `.t-hero`, `.t-display-xl/lg/md`, `.t-lede`, `.t-eyebrow` (uppercase mono: short data labels only, such as field names, statuses and times), `.t-note` (captions and small print, sentence case). Layout: `.frame` (the 1440px content frame, exposes `--frame-pad`), `.col-guides`.

Motion is a CSS reveal system: put `data-reveal` on a container and `.fade-up` / `.fade-in` / `.stroke-draw` / `.rw` (via `RevealText`) on children; `RevealObserver` sets `data-inview` and the animations play. It is reserved for a few moments (the hero entrance, the KripaX card, the website wireframes drawing, the closing mark): ordinary text and lists do not animate. Stagger with the `--d` custom property. Content is visible without JS (the paused state only applies under `html.js`), and `prefers-reduced-motion` is honoured globally.

The iq mark is data (`src/lib/iq/geometry.ts`); render it with `IqMark` (solid / outline / unfinished, optional self-drawing), `PillarGlyph` (one part per line: products = dot, websites = bowl, operations = stem) or `BowlDivider`. Use it deliberately, not as decoration on every section.

Keep the page from reading as templated: no 01/02/03 counters unless the order means something (the Mail Shield pipeline and the KripaX walkthrough are real sequences), no "X, not Y" sentences, and say each thing once rather than restating it section after section. Sections open with a real heading, not a label-plus-grey-sentence strip, and no label repeats the heading beside it.
