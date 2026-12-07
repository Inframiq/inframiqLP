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

Tests run on Node's built-in runner with native TypeScript type-stripping, so the modules they import (`src/lib/iq/geometry.ts`, `src/lib/hero/streams.ts`, `src/lib/time/zones.ts`, `headlineVariants.ts`, `mailShieldJourneys.ts`, `simulynPricing.ts`) must stay pure: no `@/` imports. Relative imports between them use the `.ts` extension (`allowImportingTsExtensions` is on).

## Stack

- **Next.js 16** (App Router) — this is a newer version; read `node_modules/next/dist/docs/` before writing any Next-specific code
- **React 19**
- **Tailwind CSS v4** — imported via `@import "tailwindcss"` in `globals.css`, not via `tailwind.config`; tokens are mapped in its `@theme inline` block; v4 has breaking changes from v3
- **Geist / Geist Mono** via `next/font/google` (`src/lib/fonts.ts`)
- **Framer Motion 12** — used sparingly (parallax, route fade); most motion is CSS
- **Lucide React** — icon library
- **TypeScript strict mode** — `@/*` maps to `src/*`

## Architecture

### Routing & pages

| Route | File | Content component |
|---|---|---|
| `/` | `src/app/page.tsx` | Assembles the homepage sections in order |
| `/products` | `src/app/products/page.tsx` | `ProductCatalog` (legacy until the products phase) |
| `/services` | `src/app/services/page.tsx` | `ServicesContent` (legacy) |
| `/about` | `src/app/about/page.tsx` | `AboutContent` (legacy) |
| `/contact` | `src/app/contact/page.tsx` | `DemoSection` (legacy) |

`SiteNav` is rendered once in `src/app/layout.tsx`; each page renders its content plus `<SiteFooter />`. Page-level `metadata` exports live in the route file. Where things link to lives in `src/lib/site.ts` (`routes`, `contact`, `productList`): change targets there, not in components.

### Homepage sections

`src/app/page.tsx` stacks these in order (all in `src/components/home/`):
1. `Hero` — headline (A/B via `HeadlineVariant group="main"`), the three streams converging into the iq mark: a server-rendered SVG poster (`HeroPoster`) that is complete on its own, plus a canvas (`HeroCanvas`, mounted after idle by `HeroCanvasLoader`, never under reduced motion) that animates the same streams
2. `Statement` — the thesis; words light up on scroll via CSS scroll-driven animation
3. `Lines` (id="lines") — the three lines of work as a triptych
4. `ProductsChapter` (id="products") — KripaX showcase; Mail Shield (`PipelineDemo`) and Simulyn (`SimulynMini`) as labelled illustrations
5. `WebsitesChapter` (id="websites") — illustrative wireframes (`WebsitePlate`)
6. `OperationsChapter` (id="operations") — night section with a live `CoverageBand` (clocks render only after mount: `useNow()` is `null` on the server)
7. `WhyInframiq` — the four values from `src/lib/values.ts`
8. `Closing` (id="demo") — closing line + `ContactForm`

`ContactForm` (and the legacy `DemoSection`) hands off to the visitor's mail app with `buildConsultationMailto` (`src/lib/mailTemplates.ts`) — there is no backend for requests. The success state shows `FeedbackSurvey`, which POSTs to `/api/feedback`.

### Adding a product page

Products are driven by the `products` array in `src/components/products/ProductCatalog.tsx`. Each entry has a `hasPage: boolean` flag:

- `hasPage: false` → no "Visit Product" button (a product with `externalUrl`, like KripaX, gets a primary "Try <name>" button instead and no demo request)
- `hasPage: true` → button links to `/products/<slug>`

**To add a new product:**
1. Add an entry to the `products` array with `hasPage: false`
2. Create the route at `src/app/products/<slug>/page.tsx` (content + `<SiteFooter />`)
3. Flip `hasPage: true` in the array entry, and point the product's `routes` entry in `src/lib/site.ts` at it

Do not create the route file and leave `hasPage: false`, and do not set `hasPage: true` before the route file exists.

### Navigation

`SiteNav` (`src/components/nav/`) is a fixed 64px bar: transparent at the top, frosted after scrolling, and inverted over any element with `data-nav-theme="dark"`. Give every full-width section a `data-nav-theme` (`Section` does this from its `tone`). `ProductsMenu` is a disclosure (hover intent, click, Esc returns focus); `MobileSheet` is the full-screen menu below `lg`.

### Design system

Tokens live in `:root` in `src/app/globals.css` and are mapped to Tailwind colours (`bg-paper`, `text-ink`, `border-rule`, `bg-cobalt`, ...):

```
--paper #f6f7f9      page background        --ink #0e1424        primary text
--paper-2 #edeff3    alternate section      --graphite #4a5163   secondary text
--navy #1c2a47       the logo's navy        --mute #8a91a1       tertiary text
--navy-deep #0b1220  night sections         --cobalt #3461f0     the one accent
--rule / --rule-strong  hairlines           --ease               cubic-bezier(0.22,1,0.36,1)
```

Use the tokens (Tailwind classes or `var(--…)`) rather than literal hex in new components. Type: `.t-hero`, `.t-display-xl/lg/md`, `.t-lede`, `.t-eyebrow`. Layout: `.frame` (the 1440px content frame, exposes `--frame-pad`), `.col-guides`.

Motion is a CSS reveal system: put `data-reveal` on a container and `.fade-up` / `.fade-in` / `.stroke-draw` / `.rw` (via `RevealText`) on children; `RevealObserver` sets `data-inview` and the animations play. Stagger with the `--d` custom property. Content is visible without JS (the paused state only applies under `html.js`), and `prefers-reduced-motion` is honoured globally.

The iq mark is data (`src/lib/iq/geometry.ts`); render it with `IqMark` (solid / outline / unfinished, optional self-drawing), `PillarGlyph` (one part per line: products = dot, websites = bowl, operations = stem) or `BowlDivider`. Use it deliberately, not as decoration on every section.

Legacy v8 tokens (`--bg`, `--text-1`, `--lw-*`, …) remain only for the legacy pages and are removed when those pages are rebuilt.
