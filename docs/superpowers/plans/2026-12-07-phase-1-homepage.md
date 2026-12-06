# Phase 1 — Visual System + Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the new Precision Editorial visual system, navigation, footer and a finished homepage. The homepage must look exceptional even with the hero animation hidden.

**Architecture:**
- Server Components carry layout and copy. Small client islands handle motion and interaction: the hero canvas, nav, demos, clocks, scroll effects and forms.
- One geometry module defines the iq mark. The SVG mark, the static hero poster and the canvas animation all read from it, so they can never drift apart.
- Pure logic (variant resolution, mark sampling, stream math, timezone maths) lives in import-free `.ts` modules, tested with Node's built-in test runner.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind v4 (`@theme` in `globals.css`), Framer Motion 12, Geist + Geist Mono via `next/font/google`, Canvas 2D. No new runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-12-07-site-redesign-design.md` (approved). Read §6, §7, §9.1 and §11a before starting.

**Phases after this one** (planned separately, after the user reviews the homepage):
- 2: product pages
- 3: `/websites`, `/operations`, `/services`
- 4: `/about`, `/contact`, `/privacy` + deleting legacy code
- 5: full QA

## Global Constraints

- Colour tokens exactly as spec §6.1: paper `#F6F7F9`, paper-2 `#EDEFF3`, ink `#0E1424`, navy `#1C2A47`, navy-deep `#0B1220`, graphite `#4A5163`, mute `#8A91A1`, rule `rgba(14,20,36,0.10)`, cobalt `#3461F0`, cobalt-soft `rgba(52,97,240,0.10)`. No other accent colours.
- Cobalt is used only for interactive and live states.
- One easing curve: `[0.22, 1, 0.36, 1]`. Entrances play once.
- No scroll hijacking, no splash screen, no looping background motion outside the hero canvas.
- `prefers-reduced-motion` turns every entrance into its end state, and the hero shows its static poster.
- No invented statistics, testimonials, clients, team facts or product capabilities. Facts come from spec §3 only.
- The Mail Shield and Simulyn demos are labelled `ILLUSTRATIVE`, and both products are marked `IN DEVELOPMENT`.
- Experiment contract is unchanged:
  - query params `main`, `mail-shield`, `simulyn`, `services`, `cta-*`
  - variant IDs `a`–`d`
  - event names `headline_variant_seen`, `cta_variant_seen`, `cta_variant_clicked`, `feedback_survey_*`, `pain_point_card_*`
- The `/#demo` anchor must land on the homepage contact form. The `?product=` prefill keeps working.
- Routes `/products`, `/services`, `/about` and `/contact` must still render (they're redesigned in later phases).
- Body text is at least AA contrast. There's one `h1` per page.
- **Commits:** only when the user asks (repo rule). Each task ends with a checkpoint instead.
- Before any Next-specific API, read the matching guide in `node_modules/next/dist/docs/`.

## Review Focus

1. **Visitor arrives with `?main=a` (or b–d):** they still see that exact headline, and `headline_variant_seen` fires with that id. A visitor with no param sees variant `e`. → Task 1 test.
2. **Clocks at DST boundaries:** New York and London shift by an hour in March and October/November, and the coverage band must not misalign or show the wrong local hour. → Task 10 tests with fixed dates on both sides of a DST change.
3. **Hydration:** the server-rendered HTML must not contain time-dependent text. Clocks render a placeholder until they've mounted. → Task 10 test asserts the placeholder render; QA step checks the console for hydration warnings.
4. **Narrow phones (360px) and very wide screens (1920px+):** no horizontal overflow, the hero headline doesn't break mid-word, and the mark doesn't collide with the headline. → Task 12 QA script asserts `scrollWidth <= innerWidth` at 360/390/768/1024/1440/1920.
5. **Keyboard-only and touch users:** the Products dropdown opens with Enter/Space, closes on Esc and returns focus. On touch it opens on tap, not hover. → Task 4 manual check list plus QA script keyboard check.

---

## File structure

```
src/lib/site.ts                     routes + nav config (single place later phases update)
src/lib/headlineVariants.ts         + variant "e", defaultId, resolveVariant()
src/lib/iq/geometry.ts              iq mark primitives, SVG path builders, point sampler (pure)
src/lib/hero/streams.ts             stream paths, element layout, budget, seeded RNG (pure)
src/lib/time/zones.ts               zone hour maths, night detection, band offsets (pure)
src/lib/useNow.ts                   client hook: Date | null, ticks on interval
src/components/ui/                  Section.tsx Eyebrow.tsx Display.tsx Button.tsx TextLink.tsx
                                    StatusDot.tsx Rule.tsx Reveal.tsx BrowserFrame.tsx
src/components/brand/IqMark.tsx     SVG mark (full / dot / stem / bowl, solid / outline / unfinished)
src/components/brand/PillarGlyph.tsx  mini glyph per line
src/components/nav/SiteNav.tsx      sticky bar + scroll state + dark inversion
src/components/nav/ProductsMenu.tsx dropdown panel
src/components/nav/MobileSheet.tsx
src/components/footer/SiteFooter.tsx
src/components/home/Hero.tsx        server: copy + poster + canvas island
src/components/home/HeroPoster.tsx  server SVG static composition
src/components/home/HeroCanvas.tsx  client canvas engine
src/components/home/Statement.tsx   client scroll word reveal
src/components/home/Lines.tsx       the three lines triptych
src/components/home/ProductsChapter.tsx
src/components/home/PipelineDemo.tsx   client Mail Shield mini demo
src/components/home/SimulynMini.tsx    client simulator
src/components/home/WebsitesChapter.tsx
src/components/home/WebsitePlate.tsx   illustrative wireframes
src/components/home/OperationsChapter.tsx
src/components/home/CoverageBand.tsx   client live clocks band
src/components/home/WhyInframiq.tsx
src/components/home/Closing.tsx
src/components/contact/ContactForm.tsx client, mailto handoff + FeedbackSurvey
public/products/career-copilot/*.webp  real captures
tests/*.test.mjs                    node:test suites
```

---

### Task 1: Test runner + headline variant `e`

**Files:**
- Create: `tests/headlineVariants.test.mjs`
- Modify: `package.json` (script `"test": "node --no-warnings --test tests/"`), `src/lib/headlineVariants.ts`, `src/lib/useHeadlineVariant.ts`, `src/components/HeadlineVariant.tsx`

**Interfaces:**
- Produces:
  - `HeadlineVariant.id: "a"|"b"|"c"|"d"|"e"`
  - `HeadlineGroup.defaultId?: HeadlineVariant["id"]`
  - `resolveVariant(group: HeadlineGroup, requested: string | null): HeadlineVariant`
  - `<HeadlineVariant group as className />`, where `play` is accepted for compatibility

- [ ] **Step 1: Write failing tests** (`node:test` + `node:assert/strict`, import from `../src/lib/headlineVariants.ts`):
  - `resolveVariant(main, null).id === "e"` and its headline is exactly `"Products, websites, and the people who answer."`
  - `resolveVariant(main, "a").headline === "We don't describe our software. We open it."`, and likewise b, c, d return their existing strings unchanged
  - `resolveVariant(main, "zzz").id === "e"`
  - For `mail-shield`, `simulyn` and `services` (no `defaultId`): `resolveVariant(g, null).id === "a"`
- [ ] **Step 2:** `npm test` → FAIL (`resolveVariant` not exported).
- [ ] **Step 3: Implement.**
  - Add `{ id: "e", angle: "three-lines", headline: "Products, websites, and the people who answer." }` at the **end** of `main.variants`, so the existing indices are untouched.
  - Set `defaultId: "e"` on `main`.
  - `resolveVariant` does: requested match → `defaultId` match → `variants[0]`.
  - `useHeadlineVariant` and the `HeadlineVariant` Suspense fallback both call it, with `null` for the fallback.
  - `HeadlineVariant` renders through the new `RevealText` from Task 2 (a temporary plain `<as>` is fine until Task 2 lands).
- [ ] **Step 4:** `npm test` → PASS; `npx tsc --noEmit` → no errors.
- [ ] **Checkpoint.**

### Task 2: Visual system foundation

**Files:**
- Create: `src/lib/site.ts`, `src/components/ui/{Section,Eyebrow,Display,Button,TextLink,StatusDot,Rule,Reveal,BrowserFrame}.tsx`
- Modify: `src/lib/fonts.ts`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/template.tsx`, `src/components/EntryLoaderProvider.tsx`
- Delete: `src/components/ThemeToggle.tsx`, `src/components/SplashLoader.tsx`

**Interfaces:**
- Produces:
  - **`site.ts`:**
    - `routes = { home:"/", products:"/products", websites:"/services", operations:"/services", about:"/about", contact:"/contact", careerCopilot:"https://resumebuilder.inframiq.com", mailShield:"/products", simulyn:"/products" }`. The interim targets get updated in phases 2–3.
    - `contact = { email:"support@inframiq.com", linkedin:"https://www.linkedin.com/company/inframiqsolutions", legalName:"Inframiq Solutions Pvt. Ltd." }`
  - **`Section`:** `{ id?, tone?: "paper"|"paper-2"|"white"|"night", navTheme?: "light"|"dark", className?, children }` renders a `<section data-nav-theme>`.
  - **`Eyebrow`:** `{ index?: string, children }` renders the mono label `01 / PRODUCTS`.
  - **`Display`:** `{ as?: "h1"|"h2"|"h3", size: "xl"|"lg"|"md", children, className? }`
  - **`RevealText`** (exported from `Reveal.tsx`):
    - `{ text: string, as?, className?, delay? }` reveals line-masked words, staggered 60ms, rising 14px.
    - `Reveal` is `{ children, delay?, y?=16 }` (fade + rise on view, once).
    - Both are client components and respect reduced motion via `useReducedMotion()`.
  - **`Button`:** `{ href, variant: "primary"|"secondary"|"ghost-light", external?, children, onClick? }`. The arrow nudges 3px on hover. `external` adds `target="_blank" rel="noopener"` and a `↗`.
  - **`TextLink`:** `{ href, children, external? }`, with an underline that draws in from the left.
  - **`StatusDot`:** `{ state: "live"|"dev", label?: string }`. Live is a filled cobalt dot with a slow 2.4s pulse (static under reduced motion); dev is a hollow 1.5px ink ring.
  - **`Rule`:** `{ draw?: boolean }`, a hairline that scales X from 0→1 on view.
  - **`BrowserFrame`:** `{ url: string, children, className? }`, a white frame with three neutral dots and a mono url.

- [ ] **Step 1: Fonts.** In `fonts.ts`, export `geist = Geist({ subsets:["latin"], variable:"--font-geist", display:"swap" })` and `geistMono = Geist_Mono({ subsets:["latin"], variable:"--font-geist-mono", display:"swap" })`. Keep exporting `inter` until phase 4 (old pages import it).
- [ ] **Step 2: Tokens.**
  - In `globals.css`, add the spec tokens under `:root`. In `@theme inline`, map `--color-paper`, `--color-ink` and the rest, plus `--font-sans: var(--font-geist)` and `--font-mono: var(--font-geist-mono)`.
  - Delete the `[data-theme="dark"]` block.
  - **Keep** the legacy tokens (`--bg`, `--lw-*` etc.) and the legacy utility classes until phase 4: the old pages still use them.
  - Set the body to `--paper` / `--ink`, with `text-rendering: optimizeLegibility`.
  - Add `::selection { background: var(--cobalt-soft) }`.
- [ ] **Step 3: Layout.**
  - Remove `themeInitScript` and `suppressHydrationWarning` (unless something else still needs it), plus `pb-16 md:pb-0`.
  - Apply `geist.variable geistMono.variable` on `<html>`.
  - `EntryLoaderProvider` becomes a passthrough whose `useEntryRevealed()` always returns `true`. It's deleted in phase 4.
  - Remove the `ThemeToggle` import from `Navbar` (`Navbar` itself is replaced in Task 4).
- [ ] **Step 4: Page transition.** `template.tsx` becomes an opacity 0→1 + y 8→0 fade over 0.35s. Delete the route-order slide logic.
- [ ] **Step 5: UI primitives.** Implement them per the Interfaces above. Each is under 60 lines. Server components unless they need motion.
- [ ] **Step 6: Verify.**
  - `npm run lint` and `npx tsc --noEmit` are clean.
  - `npm run dev`, then load `/products`, `/services`, `/about` and `/contact`: they render (old styling, Geist font), with no console errors.
- [ ] **Checkpoint.**

### Task 3: iq mark geometry, `IqMark`, `PillarGlyph`

**Files:**
- Create: `src/lib/iq/geometry.ts`, `src/components/brand/IqMark.tsx`, `src/components/brand/PillarGlyph.tsx`, `tests/iqGeometry.test.mjs`

**Interfaces:**
- Produces:
  - `type Part = "dot" | "stem" | "bowl"`
  - `const VIEWBOX = { w: 245, h: 393 }` (the `public/inframiq-mark.png` pixel box)
  - `const MARK: { dot: { cx, cy, r }, stem: { d: string, width: number }, bowl: { d: string, width: number } }`. The stem and bowl are **centrelines** drawn as round-capped strokes.
  - `samplePart(part: Part, count: number, seed: number): { x: number; y: number }[]` returns points inside the part (in viewBox units), deterministic for a given seed.
  - `partOfLine = { products: "dot", websites: "bowl", operations: "stem" } as const`
  - **`<IqMark>`:**
    - props: `{ parts?: Part[], mode?: "solid"|"outline"|"unfinished", className?, title? }`
    - `outline` uses a hairline stroke.
    - `unfinished` draws the bowl at a 70% dash.
    - It sets `role="img"` with a title when given, and `aria-hidden` otherwise.
  - `<PillarGlyph line="products"|"websites"|"operations" size? />`
  - `<BowlDivider tone?: "light"|"dark" />` is a full-width hairline that follows the bowl's arch (taken from `MARK.bowl`, stretched horizontally) and draws itself as you scroll past. It's used **only twice** on the homepage: Lines→Products and Why→Closing (spec §6.4.5, kept sparing per the user).
  - Spec §6.4.8's cursor dot follower is **omitted** (builder's call per §14: the user asked for the mark not to become decorative everywhere).

- [ ] **Step 1: Trace the mark.**
  - Write a throwaway node script (in the scratchpad) using `sharp` from `node_modules` to threshold `public/inframiq-mark.png` alpha, then print the stem and bowl column/row extents.
  - Fit the centrelines: the stem is the left vertical + bottom curve, and the bowl is the top arch + right descender. Express each as one SVG path of `M/V/H/A` commands, plus a stroke width.
  - Commit the numbers into `MARK`.
- [ ] **Step 2: Write failing tests.**
  - `samplePart("dot", 200, 1)`: every point is within `r` of `(cx, cy)`.
  - `samplePart("stem", 500, 1)` / `("bowl", 500, 1)`: every point is within `width/2 + 0.5` of its centreline. The test computes the distance by flattening the path with an exported `flattenPath(d, step=2): {x,y}[]`.
  - The same seed gives deep-equal output; a different seed gives different output.
  - All points lie inside `0..245 × 0..393`.
- [ ] **Step 3: Implement** `flattenPath` (supports `M`, `V`, `H`, `L` and circular `A` only), a seeded `mulberry32` RNG, and `samplePart`. The sampler picks a random position along the flattened centreline and a random perpendicular offset within ±width/2; for the dot, it samples uniformly inside the circle.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5: Visual fidelity check.**
  - Render `<IqMark mode="solid">` at 393px tall over the PNG at 50% opacity in a scratch page or puppeteer `setContent`.
  - Screenshot it. The edges must sit within about 3px of the PNG.
  - Adjust `MARK` until they do.
- [ ] **Checkpoint.**

### Task 4: Navigation

**Files:**
- Create: `src/components/nav/{SiteNav,ProductsMenu,MobileSheet}.tsx`
- Modify: `src/app/layout.tsx` (render `<SiteNav />` in place of `<Navbar />`)
- Delete: `src/components/Navbar.tsx`

**Interfaces:**
- Consumes: `routes`, `contact` (Task 2); `IqMark`, `StatusDot` (Tasks 2–3)
- Produces: `<SiteNav />`, which reads `[data-nav-theme]` sections. Every later section sets `navTheme` through `Section`.

- [ ] **Step 1: The bar.**
  - Fixed, 64px tall, `max-w-[1440px]`. Left: `IqMark` (22px) + an "Inframiq" wordmark (Geist 600, −0.02em).
  - Centre-left: Products ▾ · Websites · Operations · About. Right: `Button primary` "Talk to us" → `routes.contact`.
  - States:
    - **at top:** transparent, no border
    - **`scrollY > 24`:** `bg-[rgba(246,247,249,0.85)] backdrop-blur-md`, hairline bottom border, 200ms transition
    - **dark:** when an element with `data-nav-theme="dark"` crosses the 32px line (IntersectionObserver, `rootMargin: "-32px 0px -95% 0px"`), the colours invert to navy-deep at 80% opacity with white text
  - Active link: an ink colour plus a 4px cobalt dot under it. This is the dot motif, used for the active state only.
- [ ] **Step 2: Products menu.**
  - A disclosure button with `aria-expanded` and `aria-controls`. It opens on pointer hover after 120ms (only when `matchMedia("(hover:hover)")`), on click, and on Enter/Space.
  - It closes on Esc (returning focus to the button), on outside click, and on route change.
  - The panel is 560px wide. Left: three rows (name · one-line tagline from spec §3 · `StatusDot`). Career Copilot is `live` with an external link; Mail Shield and Simulyn are `dev` and link to `routes.mailShield` / `routes.simulyn`.
  - Right: a 200px preview of the hovered or focused row. Career Copilot shows its capture (Task 9). The others show `IqMark mode="unfinished"`.
  - Footer row: "All products →" `routes.products`.
  - Motion: opacity + y 6→0, 180ms.
- [ ] **Step 3: Mobile (< 1024px).**
  - Show the mark, wordmark and a 44px menu button.
  - `MobileSheet` is a full-height paper sheet with links at 32px Geist and the products listed with status dots. "Talk to us" is pinned to the bottom.
  - It locks body scroll while open, closes on Esc and on link click, and traps focus.
- [ ] **Step 4: Verify.**
  - Lint and tsc are clean.
  - In the browser, at 1440 and 390: hover, click and keyboard all open the menu, and Esc returns focus.
  - The menu opens on tap on touch emulation.
  - Inversion happens over a temporary `data-nav-theme="dark"` div.
- [ ] **Checkpoint.**

### Task 5: Footer

**Files:**
- Create: `src/components/footer/SiteFooter.tsx`
- Modify: every page that imports `Footer` (`src/app/{page,products/page,services/page,about/page,contact/page}.tsx`) to import `SiteFooter`
- Delete: `src/components/Footer.tsx`

- [ ] **Step 1: Implement.** A navy-deep background (`navTheme="dark"`).
  - **Top band:** the closing line "Inframiq builds products, websites and the support lines behind them." in white at display-md, with `Button` "Talk to us".
  - **Columns** (mono column heads in mute):
    - Company: About, Contact
    - Products: Career Copilot ↗, Mail Shield, Simulyn
    - Services: Websites, Operations
    - Contact: email and LinkedIn
  - **Bottom row:** `© {year} Inframiq Solutions Pvt. Ltd.` The year is computed on the server at build time, which is acceptable for a static page.
  - **The mark:** an oversized `IqMark mode="outline"` at about 900px tall, cropped at the bottom-right, stroke `rgba(255,255,255,0.06)`, `aria-hidden`.
  - No privacy link until phase 4.
- [ ] **Step 2: Verify** with screenshots at 1440 and 390: the columns stack 2×2 and then 1, and nothing overflows.
- [ ] **Checkpoint.**

### Task 6: Hero — copy, layout and static poster

This is built **first and finished without the canvas**, as the user's benchmark requires.

**Files:**
- Create: `src/components/home/{Hero,HeroPoster}.tsx`, `src/lib/hero/streams.ts` (path part only), `tests/streams.test.mjs` (path part)
- Modify: `src/app/page.tsx` (render `<Hero />` first; other sections are added by later tasks)

**Interfaces:**
- Produces:
  - `heroLayout(w: number, h: number): { mark: { x, y, scale }, origins: Record<Line, {x,y}>, paths: Record<Line, Bezier> }`, where `type Line = "products"|"websites"|"operations"` and `type Bezier = [P,P,P,P]` (cubic).
  - `bezierPoint(b: Bezier, t: number): P`
  - `bezierTangent(b: Bezier, t: number): P`

- [ ] **Step 1: Write failing tests.**
  - For `heroLayout(1440, 900)`: the origins sit at x ≤ 40 and in vertical order products < websites < operations. Each path starts at its origin and ends inside the mark's bounding box at `mark.scale`. The mark's right edge ≤ 1440 − 64.
  - For `heroLayout(390, 760)`: the mark is centred horizontally (±8px) within the top 46% of the height.
  - `bezierPoint(b, 0)` equals `b[0]`, and `bezierPoint(b, 1)` equals `b[3]`.
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** Implement. **Step 4:** `npm test` → PASS.
- [ ] **Step 5: `HeroPoster`.**
  - A server component rendering an SVG sized to the hero with `preserveAspectRatio="xMidYMid slice"`, using two precomputed layouts (desktop 1440×900, mobile 390×760) switched by a CSS media query.
  - Per line:
    - **products:** a path with `stroke-dasharray="0 7"` and round caps (a dotted particle stream), 3 offset copies, opacity tapering
    - **websites:** 5 parallel offset strokes at 0.75px, 4px apart
    - **operations:** one polyline sampling the bezier with a perpendicular sine (amplitude 6→0 toward the mark, wavelength 28px), at 1.25px
  - All streams are ink at 35–60% opacity.
  - The mark is `IqMark solid` in navy. Each part fades in where its stream arrives (the stream/part pairing comes from `partOfLine`).
  - Behind everything: a faint 12-column hairline grid and one large soft cobalt-to-transparent radial wash at about 6% opacity behind the mark. This is the only gradient on the page.
- [ ] **Step 6: `Hero` layout.**
  - Height `min-h-[100svh]`, max 980px. Paper background. Under 1024px, 92px top padding for the nav.
  - **Left column (cols 1–7):**
    - `Eyebrow` "INFRAMIQ SOLUTIONS — PRODUCTS · WEBSITES · OPERATIONS"
    - `<HeadlineVariant group="main" as="h1">`, at `clamp(48px, 7.4vw, 124px)`, weight 560, tracking −0.04em, leading 0.94, max 11ch per line
    - Lede (max 46ch, graphite, 19px): "We build software products, design custom websites for local businesses, and run 24/7 voice and chat support with dedicated teams."
    - CTAs:
      - `CtaLink group="main"` styled as the primary button (keeps the experiment; control label "Request a Demo" → `/#demo`)
      - `Button secondary` "Explore what we do" → `#lines`
  - **Bottom-left:** three mono labels aligned with the poster's stream origins (`● PRODUCTS`, `═ WEBSITES`, `∿ OPERATIONS`), each with its `PillarGlyph`.
  - **Mobile:** the poster sits in the top 46%, then the headline (`clamp(44px, 12vw, 56px)`), lede and stacked full-width CTAs.
  - The headline must be the LCP element: no client-only gating, and `RevealText` animates transform/opacity only from a visible SSR state (no `opacity:0` in the server HTML when JS is disabled; use the `.js` class gate pattern).
- [ ] **Step 7: Verify.**
  - Screenshots at 1440, 1024, 768, 390 and 360. Do a design review against the benchmark ("exceptional with no animation"): headline/mark balance, the labels aligned to the stream starts, no collisions.
  - Iterate until it passes.
  - Check with JS disabled (puppeteer `setJavaScriptEnabled(false)`): the headline is visible.
- [ ] **Checkpoint.**

### Task 7: Hero canvas — the convergence

**Files:**
- Modify: `src/lib/hero/streams.ts` (element model), `tests/streams.test.mjs`
- Create: `src/components/home/HeroCanvas.tsx`
- Modify: `src/components/home/Hero.tsx` (mount the island over the poster)

**Interfaces:**
- Consumes: `heroLayout`, `bezierPoint`, `bezierTangent` (Task 6); `samplePart`, `partOfLine`, `MARK` (Task 3)
- Produces:
  - `particleBudget(width: number, isCoarsePointer: boolean): Record<Line, number>`. Desktop totals 1400 (products 520, websites 480, operations 400 = 20 strands × 20 points). Coarse pointer or width < 768 totals 520 in the same ratio.
  - `buildElements(layout, budget, seed): Element[]`, where `Element = { line, target: P, path: Bezier, delay: number (0–1.8s), lane: number, strand?: number }`. Each element's path is its line's bezier with its endpoint replaced by its own target from `samplePart`, with the control points nudged by its lane offset.
  - `positionAt(el: Element, tMs: number): P`. The intro is eased with the spec curve over 1.6s after `delay`; after arrival the point sits at the target plus a breathing drift (≤ 0.6px, period 6–9s, phase from seed).

- [ ] **Step 1: Write failing tests.**
  - `particleBudget(1440,false)` totals 1400; `(390,true)` totals 520.
  - `buildElements` returns the budget's count per line, and every `target` falls within its part's bounds (scaled by `layout.mark`).
  - `positionAt(el, 0)` equals the path start. `positionAt(el, (el.delay + 1.6) * 1000 + 1)` is within 0.6px of the target. The output is deterministic for a given seed.
- [ ] **Step 2:** FAIL. **Step 3:** Implement. **Step 4:** PASS.
- [ ] **Step 5: `HeroCanvas`** (client).
  - **Mount:** dynamically imported (`next/dynamic`, `ssr:false`) and started in `requestIdleCallback` (falling back to `setTimeout(200)`) after first paint.
  - **Setup:**
    - `canvas` absolutely covers the poster. DPR is capped at 2, and it resizes via `ResizeObserver`, which rebuilds the layout and elements.
    - On the first drawn frame the canvas fades in (300ms) while the poster's stream layer fades out. The poster's mark stays as the static base under the canvas mark, so there's no pop.
  - **Rendering:**
    - **products:** `fillRect` 1.6px squares with rounded alpha
    - **websites:** short 6px dashes aligned to `bezierTangent`, and to the stroke direction once settled
    - **operations:** each strand drawn as a connected `lineTo` path through its 20 points (a continuous waveform; the sine amplitude decays as the strand converges)
    - Colour is ink. Alpha ramps up along the travel. Settled elements draw in navy so the mark reads solid.
  - **Life after convergence:** 12% of the products/websites elements recycle every 3–6s: they fade at the target, respawn at the origin, and travel again. This keeps a slow current running in the streams. The mark itself never dissolves.
  - **Cursor:**
    - pointer position in canvas space, eased at 0.15 per frame
    - elements within 120px get displaced by `(1 - d/120)^2 × 18px` away from the pointer, with a spring back (stiffness 0.08, damping 0.82)
    - only when `(hover:hover)`
  - **Budget guard:** track average frame time over 30 frames. Above 20ms, drop recycling and halve the stream (non-mark) elements once.
  - **Pause/stop:** pause when the hero is off-screen (IntersectionObserver) or `document.hidden`.
  - **Reduced motion:** the island never mounts, so the poster remains.
  - **Allocation:** reuse a `Float32Array` for positions and velocities.
- [ ] **Step 6: Verify.**
  - Use Performance in Chrome DevTools via puppeteer tracing, or manually: steady state under 6ms scripting per frame at 1440 on this machine.
  - The canvas doesn't change LCP (LCP stays the h1).
  - Screenshots at t=0.5s, 1.5s and 4s confirm the streams converge into the mark in the correct parts.
  - Emulated reduced motion shows only the poster.
  - At 390 with touch emulation there's no cursor logic, and the reduced budget is in effect.
- [ ] **Checkpoint.**

### Task 8: Statement + the three lines

**Files:**
- Create: `src/components/home/{Statement,Lines}.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: `Statement`** (client, paper, `py` 18–28vh).
  - Text, set at `clamp(32px, 4.4vw, 68px)`, weight 500, leading 1.08, tracking −0.03em, max 22ch per line on desktop: "We build software products, design websites for local businesses, and run the support lines that keep customers answered."
  - Words map their opacity 0.18→1 over `useScroll({ target, offset: ["start 80%", "end 45%"] })`.
  - "software products", "websites" and "support lines" get a 2px underline drawn in their stream texture: dotted, double hairline, and a wave via an inline SVG background.
  - Under reduced motion, every word renders at full opacity.
- [ ] **Step 2: `Lines`** (`id="lines"`, paper).
  - Three columns divided by full-height hairlines, which continue the hero streams as vertical lines in each texture down the column's left edge.
  - **Each column:**
    - mono `01`/`02`/`03` and the `PillarGlyph`
    - the name at display-md
    - two lines of definition
    - a `TextLink` to `routes.products` / `routes.websites` / `routes.operations`
  - **Definitions:**
    - Products: "Software we design and ship ourselves. Career Copilot is live; Mail Shield and Simulyn are in development."
    - Websites: "Custom websites for hotels, schools, restaurants and other local businesses, designed by our team rather than assembled from a theme."
    - Operations: "Voice, live chat and technical support, run 24/7 by dedicated teams assigned to your business."
  - **Hover (fine pointer):** that column's vertical stream animates a slow travel (CSS `stroke-dashoffset`), and the other columns' text dims to graphite.
  - **Mobile:** stacked bands with a horizontal hairline between them; the stream texture runs along the top edge.
- [ ] **Step 3: Verify** with screenshots at 1440, 768 and 390, scrolled to mid-statement and to the end; check reduced motion.
- [ ] **Checkpoint.**

### Task 9: Products chapter

**Files:**
- Create: `public/products/career-copilot/{hero,ats,tailor}.webp` (real captures), `src/components/home/{ProductsChapter,PipelineDemo,SimulynMini}.tsx`
- Consumes: `mailJourneys` (`src/lib/mailShieldJourneys.ts`); `SEATS_MIN`/`MAX`/`DEFAULT` and the scenario function in `src/lib/simulynPricing.ts` (read its exports, don't duplicate the maths)

- [ ] **Step 1: Capture Career Copilot.**
  - Use a puppeteer-core script (scratchpad; install puppeteer-core temporarily per the memory note, then remove it) against `https://resumebuilder.inframiq.com`.
  - Capture the public landing page at 1440×900 @2×, plus any feature views reachable **without signing in**.
  - Convert with `sharp` to WebP at quality 82 and max 2400px wide.
  - Review every capture for personal data before keeping it.
  - If fewer than 3 useful public views exist, use only what exists (minimum: the landing hero) and do not mock the rest.
- [ ] **Step 2: `ProductsChapter` layout** (white background, `Eyebrow index="01"` "PRODUCTS").
  - **Career Copilot feature (largest block on the page after the hero):**
    - Left, cols 1–5:
      - `StatusDot live` "LIVE · FREE TIER"
      - Headline (display-lg): "Career Copilot"
      - Sub: "Land your dream job with AI — tailoring, ATS scoring, and interview prep in one place." (existing tagline)
      - Four capability lines from spec §3, in a numbered mono list
      - `Button primary external` "Open Career Copilot" → `routes.careerCopilot`
    - Right: `BrowserFrame url="resumebuilder.inframiq.com"` holding the hero capture via `next/image` (`priority={false}`, `sizes`), bleeding to the viewport's right edge, with ≤ 40px scroll parallax (Framer `useScroll`/`useTransform`; off under reduced motion).
  - **"In the workshop" row:**
    - `Eyebrow` "IN DEVELOPMENT", then an asymmetric grid: Mail Shield cols 1–7 and Simulyn cols 8–12.
    - Each block has the `IqMark mode="unfinished" parts={["bowl"]}` glyph (28px), `StatusDot dev` "IN DEVELOPMENT", the name, the existing tagline, its demo, and a `TextLink` to its route.
- [ ] **Step 3: `PipelineDemo`** (client, really interactive).
  - Tabs list the five sample emails (from, subject). Selecting one steps a marker down the five stages (SPF, DKIM, DMARC, Link & Attachment Analysis, Domain Reputation), 350ms per stage.
  - Each stage shows pass/fail/flag with its `detail`, and the run stops at `stoppedAt` with the verdict and `verdictDetail`.
  - Tabs follow the ARIA tablist pattern with arrow keys.
  - The first email auto-plays once when the block scrolls into view.
  - Caption: `ILLUSTRATIVE — sample emails showing how Mail Shield is designed to check each message.`
- [ ] **Step 4: `SimulynMini`** (client, really interactive).
  - A range input from `SEATS_MIN` to `SEATS_MAX`, starting at `SEATS_DEFAULT`, with a labelled value.
  - An SVG chart (about 320×180) with the revenue S-curve, a straight reference line, a break-even marker and a cursor at the current seats.
  - Readouts for revenue, margin and break-even come from the existing scenario function.
  - `aria-valuetext` on the slider.
  - Caption: `ILLUSTRATIVE MODEL — hypothetical cost structure. Simulyn is in development.`
- [ ] **Step 5: Verify.**
  - Click every email, and confirm each run ends at the right stage per `mailShieldJourneys.ts`.
  - Drag the slider to min and max; the readouts must match the scenario function's output.
  - Keyboard: tabs move with the arrow keys, and the slider moves with the arrow keys.
  - Screenshots at 1440, 768 and 390.
- [ ] **Checkpoint.**

### Task 10: Operations chapter + time maths

**Files:**
- Create: `src/lib/time/zones.ts`, `src/lib/useNow.ts`, `tests/zones.test.mjs`, `src/components/home/{OperationsChapter,CoverageBand}.tsx`
- Consumes: the service facts from spec §3 (written inline here; ServicesContent is legacy)

**Interfaces:**
- Produces:
  - `ZONES = [{ city:"New York", tz:"America/New_York" }, { city:"London", tz:"Europe/London" }, { city:"Singapore", tz:"Asia/Singapore" }] as const`. Add `{ city:"India (our team)", tz:"Asia/Kolkata" }` as `TEAM_ZONE`, which is used on the Contact page in phase 4.
  - `zoneClock(now: Date, tz: string): { h: number; m: number; label: string }`, where the label is `HH:MM`, 24h, via `Intl.DateTimeFormat("en-GB", { timeZone, hour:"2-digit", minute:"2-digit", hourCycle:"h23" })`
  - `utcOffsetHours(now: Date, tz: string): number`
  - `isNight(h: number): boolean` (`h >= 22 || h < 6`)
  - `nowFraction(now: Date): number` (UTC minutes / 1440)
  - `useNow(intervalMs = 1000): Date | null` returns `null` on the server and on first client render, then ticks.

- [ ] **Step 1: Write failing tests.**
  - `zoneClock(new Date("2026-01-15T12:00:00Z"), "America/New_York").label === "07:00"`, and `"2026-07-15T12:00:00Z"` → `"08:00"` (DST)
  - London: Jan `"12:00"`, Jul `"13:00"`
  - Singapore: `"20:00"` in both
  - Across the DST change: `utcOffsetHours(new Date("2026-03-08T06:59:00Z"),"America/New_York") === -5` and `new Date("2026-03-08T07:01:00Z")` → `-4`
  - `isNight(22)`, `isNight(5)` and `!isNight(6)`
  - `nowFraction(new Date("2026-01-01T06:00:00Z")) === 0.25`
- [ ] **Step 2:** FAIL. **Step 3:** Implement (pure, no imports). **Step 4:** PASS.
- [ ] **Step 5: `OperationsChapter`** (`Section tone="night" navTheme="dark"`, `Eyebrow index="03"` "OPERATIONS").
  - **Day to night:** a wrapper `useScroll` over the 30vh before the section maps the page background from `--paper` to `--navy-deep`. The text colour switches at 50%. Under reduced motion it's an instant dark section.
  - **Headline** (white, display-lg): "Someone's on. In every timezone." Sub: "Real people on voice, live chat and technical support — a dedicated team assigned to your business, around the clock."
- [ ] **Step 6: `CoverageBand`** (client).
  - A full-width 24-column UTC axis with mono hour ticks every 3h.
  - **One row per zone:**
    - the city
    - a large live `zoneClock` label (tabular numbers)
    - a 24h bar shifted by `utcOffsetHours`, with the zone's night hours (via `isNight`) shaded `rgba(255,255,255,0.06)` and day hours `rgba(255,255,255,0.14)`
  - A final row, "Inframiq desk", has a continuous bar filled fully in cobalt at 70% with the label "24/7".
  - A vertical cobalt "now" line at `nowFraction` crosses all rows, with a dot on top (the dot motif), and moves live.
  - **Before mount** (`useNow() === null`): the clocks show `--:--`, the now-line is hidden, and the bars render at a server-computed neutral (offset 0) layout, with the shift applied after mount via a CSS transform transition. The server HTML contains no time.
  - The clocks update each second; the line moves continuously.
  - **Mobile:** the rows stack, each bar spans the full width, and the hour ticks reduce to 0/6/12/18.
  - `aria-hidden` on the bars, with an sr-only sentence listing the city times.
- [ ] **Step 7: Services index** (below the band).
  - Four rows (Voice support · Live chat support · Technical support · 24/7 dedicated teams). Each row has the name (display-md, white), the one-line description, and three mono points, all verbatim from spec §3 / the existing `services` array.
  - A waveform stream hairline runs down the left edge.
  - `TextLink` "See how operations work" → `routes.operations`.
- [ ] **Step 8: Verify.**
  - Load in the browser and check the console has no hydration warnings.
  - The clocks match the system time for each zone, verified with `zoneClock` in the console.
  - The nav inverts over the section.
  - Screenshots at 1440 and 390, plus reduced motion.
- [ ] **Checkpoint.**

### Task 11: Websites, Why Inframiq, Closing + contact form

**Files:**
- Create: `src/components/home/{WebsitesChapter,WebsitePlate,WhyInframiq,Closing}.tsx`, `src/components/contact/ContactForm.tsx`
- Modify: `src/components/FeedbackSurvey.tsx` (restyle only: classes and markup; the events, POST body and logic are unchanged)

- [ ] **Step 1: `WebsitesChapter`** (`tone="paper-2"`, `Eyebrow index="02"` "WEBSITES"; it sits between Products and Operations).
  - **Left (sticky on desktop):** the headline "Websites made for the business, not from a template.", then a sub with the three real points as large numbered lines:
    - "Custom design, not a theme"
    - "Booking & enquiry forms built in"
    - "Fast, mobile-first, SEO-ready"
  - Then `TextLink` → `routes.websites`.
  - **Right:** three `WebsitePlate` (`kind: "hotel"|"school"|"restaurant"`). Each is a `BrowserFrame` with a coded wireframe in structured-line texture (ink hairlines on white: nav bar, hero block, the kind-specific module — a booking date-picker row for hotel, an admissions enquiry form for school, a menu + reservation block for restaurant), plus an overlapping phone frame at about 38% width.
  - The lines draw in on view (SVG `pathLength` 0→1, staggered).
  - Caption under the stack: `ILLUSTRATIVE LAYOUTS — examples of the kinds of sites we build, not client work.`
- [ ] **Step 2: `WhyInframiq`** (paper; the background eases back from night to paper, mirroring Task 10).
  - The four values from `src/lib/values.ts`. Each is a full-width row:
    - the mono tag (`SECURITY`, `TRUST`, `FOCUS`, `LONGEVITY`)
    - the title at display-lg, two words per line where natural
    - the description at 18px max 52ch, alternating left/right alignment across the grid
  - Rows are separated by drawing `Rule`s.
- [ ] **Step 3: `ContactForm`** (client).
  - The same fields, validation, `?product=` prefill and `buildConsultationMailto` handoff as the current `DemoSection`, with the same success state that shows `FeedbackSurvey`.
  - New presentation: underline-style inputs (16px on mobile to avoid iOS zoom), visible labels, a cobalt focus underline, and a submit `Button primary` "Send request".
  - Below it: "Prefer email? support@inframiq.com".
  - The four "what happens next" checklist lines come from `DemoSection.checklist`.
- [ ] **Step 4: `Closing`** (`id="demo"`, white).
  - **Left:** `IqMark mode="outline"` at about 420px tall, which **draws itself** on view (`pathLength` 0→1 over 1.6s, with the dot appearing last), then the headline "Have an idea? Let's build what comes next." (display-xl).
  - **Right:** `ContactForm`.
  - **Mobile:** the mark shrinks to 160px above the headline.
- [ ] **Step 5: Verify.**
  - Submit the form: the `mailto:` URL contains the subject/body exactly as before (compare against `buildConsultationMailto` output in the console).
  - The survey appears, and its POST body is unchanged (watch the Network tab).
  - `/?product=Simulyn#demo` scrolls to the form with the message prefilled.
  - `/contact` still renders `DemoSection` (legacy until phase 4).
  - Screenshots at 1440 and 390.
- [ ] **Checkpoint.**

### Task 12: Assemble, clean up, document, QA

**Files:**
- Modify: `src/app/page.tsx` (final order: Hero → Statement → Lines → ProductsChapter → WebsitesChapter → OperationsChapter → WhyInframiq → Closing → SiteFooter), `src/app/layout.tsx` (metadata unchanged except where spec copy affects it), `CLAUDE.md` (stack: Geist; design-system tokens; homepage section list; tokens over literal hex; `npm test`)
- Delete: the homepage-only legacy components not imported anywhere after assembly — check with `grep` before each delete: `HeroSection`, `TheSplit`, `TheStandard`, `ProductsShowcase`, `PainPointSection` (only if unused by `/products`), `TheNumbers`, `TheCrew` (only if unused by `/about`), `ClosingStatement`

- [ ] **Step 1: Assemble.** Then run `npm run lint`, `npx tsc --noEmit`, `npm test` and `npm run build`; all must be clean.
- [ ] **Step 2: QA script** (scratchpad, puppeteer-core per the memory note, run against `npm run start`). For each width (360, 390, 768, 1024, 1440, 1920):
  - Scroll the page slowly to trigger reveals, then capture viewport slices.
  - Assert `document.documentElement.scrollWidth <= innerWidth`.
  - Collect console errors and warnings (must contain no hydration warnings).
- [ ] **Step 3: Extra runs.**
  - `emulateMediaFeatures([{name:"prefers-reduced-motion", value:"reduce"}])` at 1440 and 390: the poster is shown, there's no canvas, all content is visible.
  - **Canvas hidden** (`display:none` on the canvas) at 1440: the benchmark review.
  - **Keyboard:** Tab from the top reaches the nav links → Products disclosure (Enter opens, Esc closes and returns focus) → hero CTAs.
  - **Experiments:** `?main=a` shows "We don't describe our software. We open it." and `?cta-main=b` shows "Talk to Sales".
- [ ] **Step 4: Design review pass.**
  - Go through every screenshot against spec §6/§9.1 and the user's bar ("one continuous, art-directed experience"; "exceptional with the animation hidden"): rhythm between sections, the type scale, alignment to the grid, the transitions between tones, and the mark used only in the places spec §6.4 lists.
  - Fix and re-shoot until there's nothing left to fix.
- [ ] **Step 5:** Remove puppeteer-core from `package.json` if it was installed. Then **stop for user review** of the homepage.
