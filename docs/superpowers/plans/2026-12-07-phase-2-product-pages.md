# Phase 2: Product Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the legacy `/products` catalogue with the redesigned product index and give each product its own page: `/products/kripax`, `/products/mail-shield`, `/products/simulyn`.

**Architecture:**
- Same approach as phase 1. Server Components carry layout and copy. Client islands are limited to the demos, the KripaX feature walkthrough, the product index's cursor preview and the pain-point cards (for analytics).
- The two homepage demos (Mail Shield pipeline, Simulyn simulator) move to `src/components/demos/`, so the homepage and the product pages share one implementation.
- A new interactive KripaX review card joins them. It's a coded version of the "try the switches" card on the KripaX landing page, driven by a pure data module.
- Pure logic lives in import-free `.ts` modules tested with `node --test`: review score, pain-point event payloads, notify mailto, FAQ data.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind v4 tokens, Framer Motion 12 (only where already used), `next/image`, puppeteer-core (ad hoc, `--no-save`) for asset capture and QA. No new runtime dependencies.

**Spec:** `docs/superpowers/specs/2026-12-07-site-redesign-design.md`. Read §3, §6.4, §9.2–9.5, §10, §11a and §13. Where §9.3 conflicts with §11a, follow §11a: the product is **KripaX, Beta**, at `https://kripax.inframiq.com`, with copy from the live KripaX page.

**User decisions this phase (2026-12-07):**
- KripaX gets its own page on inframiq.com. Keep it short, with **Try KripaX ↗** visible in the first screen.
- The KripaX hero is a working, responsive review card (switches move the score), like the one on the KripaX landing page. It replaces the static screenshot the spec planned.

## Global Constraints

- Tokens only (`bg-paper`, `text-ink`, `bg-cobalt`, `var(--…)`). Cobalt is reserved for interactive and live states. One easing curve: `cubic-bezier(0.22,1,0.36,1)`. Entrances play once.
- No scroll hijacking and no pinning that blocks scrolling (sticky positioning is fine).
- `prefers-reduced-motion`: every entrance shows its end state, demos skip their animation steps, and there's no cursor follower.
- **No invented facts.**
  - KripaX copy comes only from §11a and the live-page excerpts quoted in Task 4.
  - Mail Shield and Simulyn copy comes only from the existing feature lists (moved into `src/lib/productFaq.ts`) and `src/lib/painPoints.ts`.
  - No logos, customer names or numbers beyond the demos' labelled example data.
- The Mail Shield and Simulyn demos are labelled **ILLUSTRATIVE**. Both products are marked **IN DEVELOPMENT** with a hollow status dot and the unfinished bowl. KripaX uses the filled cobalt dot and the label **Beta**.
- The experiment contract is unchanged:
  - Headline groups `mail-shield` and `simulyn` render the product page `h1`.
  - CTA groups `mail-shield` and `simulyn` render the primary CTA.
  - Event names `headline_variant_seen`, `cta_variant_seen`, `cta_variant_clicked`, and `pain_point_card_viewed|hovered|clicked` with props `{ product, card, position }`.
  - Hover fires after a 400ms dwell, once. Views fire once, at 60% visible.
- Links that must keep working: `/products#mail-shield`, `/products#simulyn`, `/products#kripax` (shipped in commit 48c4327), `/?product=<Name>#demo` and `/#demo`.
- One `h1` per page. AA contrast. Each page exports `metadata` (title, description, canonical, openGraph, twitter) in the same shape as the existing route files.
- Every new full-width section sets `data-nav-theme` (use `Section`).
- **Commits:** only when the user asks (repo rule). Each task ends with a checkpoint (`npm run lint && npm test` green) instead.
- Before any Next-specific API, read the matching guide in `node_modules/next/dist/docs/01-app/`.

## Review Focus

1. **Experiment params on the new pages:** `/products/mail-shield?mail-shield=c` shows that variant as the `h1`, and `/products/simulyn?cta-simulyn=d` shows "Explore the Simulator". No param shows control `a`. → Task 9 QA script asserts both.
2. **Old anchors:** `/products#mail-shield`, `#simulyn` and `#kripax` land on that product's row on the new index, not the top of the page or nowhere. → Task 8 gives rows those ids; the Task 9 QA script asserts each row's top lies within `[nav-h, nav-h + 120]`.
3. **Keyboard and screen-reader use of the review card:**
   - Each switch is reachable by Tab, toggles with Space/Enter and reports `aria-checked`.
   - The score change is announced.
   - The flagged rewrite starts off.
   - → Task 1 tests the score logic. Task 3 has a keyboard check in its verification step.
4. **Touch on the product index:** with no hover, previews open through a disclosure button, and no floating preview is left on screen after a tap or scroll. → Task 8 verification emulates touch (`hasTouch`, `isMobile`) and asserts no `[data-preview-follower]` is visible.
5. **Reduced motion and no JS:**
   - The KripaX walkthrough shows every feature's image inline, so none are hidden behind the sticky swap.
   - The demos render their end state.
   - The index has no cursor follower.
   - → Task 4 and Task 8 verification steps, plus Task 9's reduced-motion pass.

---

## File structure

```
src/lib/kripaxReview.ts                 example review data, reviewScore(), coveredTerms()          (pure, new)
src/lib/productFaq.ts                   products FAQ + Mail Shield / Simulyn feature lists            (pure, new)
src/lib/painPoints.ts                   + painPointEvent()                                            (pure)
src/lib/mailTemplates.ts                + buildNotifyMailto()                                         (pure)
src/lib/mailShieldJourneys.ts           export STAGE_LABELS                                           (pure)
src/lib/site.ts                         product page routes; productList.href → internal pages
src/components/demos/PipelineDemo.tsx    moved from home/ (unchanged behaviour)
src/components/demos/SimulynSimulator.tsx  SimulynMini generalised: variant "mini" | "full"
src/components/demos/ReviewDemo.tsx      interactive KripaX review card (client)
src/components/products/PainPoints.tsx   pull-quote pain points + events (client)
src/components/products/NotifyBand.tsx   "Get notified" mailto band (server)
src/components/products/DevHero.tsx      shared header for in-development products (server)
src/components/products/ProductIndex.tsx  index table, cursor preview, touch disclosure (client)
src/components/products/ProductPreview.tsx  preview content per product (server)
src/components/products/ProductFaq.tsx   two-column editorial Q&A (server)
src/components/products/kripax/FeatureWalkthrough.tsx  sticky image swap (client)
src/app/products/page.tsx                rewritten
src/app/products/kripax/page.tsx         new
src/app/products/mail-shield/page.tsx    new
src/app/products/simulyn/page.tsx        new
public/products/kripax/{terms,honest,numbers,interview,pdf}.webp   captured
tests/productPages.test.mjs              new
Deleted: src/components/products/ProductCatalog.tsx, ProductWindows.tsx,
         src/components/PainPointSection.tsx, src/components/home/PipelineDemo.tsx,
         src/components/home/SimulynMini.tsx
```

---

### Task 1: Pure data and logic for the product pages

**Files:**
- Create: `src/lib/kripaxReview.ts`, `src/lib/productFaq.ts`, `tests/productPages.test.mjs`
- Modify: `src/lib/painPoints.ts`, `src/lib/mailTemplates.ts`, `src/lib/mailShieldJourneys.ts` (export `STAGE_LABELS`)

**Interfaces (produces):**

```ts
// kripaxReview.ts — values transcribed from the live KripaX hero card (public/products/kripax/home.webp)
export interface ReviewRewrite {
  id: "roadmap" | "cicd" | "kubernetes";
  kind: "reworded" | "adds-term";
  points: number;
  term: string;          // the job term this rewrite covers
  after: string;         // new bullet; `term` appears verbatim inside it
  before: string;        // original bullet (rendered struck through)
  defaultOn: boolean;
  warning?: string;
}
export const REVIEW_ROLE = "Senior Backend Engineer";
export const REVIEW_BASE_SCORE = 58;
export const reviewRewrites: readonly ReviewRewrite[];
export function defaultSelection(): Record<ReviewRewrite["id"], boolean>;
export function reviewScore(on: Record<ReviewRewrite["id"], boolean>): number;   // base + Σ points of switched-on rewrites
export function coveredTerms(on: Record<ReviewRewrite["id"], boolean>): string[]; // terms of switched-on rewrites, in rewrite order

// painPoints.ts
export type PainPointAction = "viewed" | "hovered" | "clicked";
export function painPointEvent(action: PainPointAction, product: "mail-shield" | "simulyn", card: string, position: number):
  [name: `pain_point_card_${PainPointAction}`, props: { product: string; card: string; position: number }];

// mailTemplates.ts
export function buildNotifyMailto(product: "Mail Shield" | "Simulyn"): string;
// subject `Notify me when ${product} launches`; body: greeting, `Please let me know when ${product} is available.`, blank line, "Name:", "Company:"

// productFaq.ts
export interface FaqItem { question: string; answer: string }
export const productsFaq: readonly FaqItem[];
export const productFeatures: { "mail-shield": readonly string[]; simulyn: readonly string[] };
```

The rewrite data, verbatim from the live card:

| id | kind | points | term | after | before | on | warning |
|---|---|---|---|---|---|---|---|
| roadmap | reworded | 6 | roadmap prioritisation | Partnered with product on roadmap prioritisation for quarterly engineering plans | Worked with the product team to plan quarterly engineering priorities | yes | none |
| cicd | reworded | 5 | CI/CD pipelines | Automated releases with CI/CD pipelines, cutting release time from 2 hours to 15 minutes | Set up automated deployment pipelines that cut release time from 2 hours to 15 minutes | yes | none |
| kubernetes | adds-term | 7 | Kubernetes | Migrated services onto Kubernetes for the new cluster | Moved our services onto the new cluster | **no** | Kubernetes isn't on your résumé. Switch this on only if it's true. |

**`productsFaq`:** move it from `ProductCatalog.tsx` as it is today (already KripaX-correct as of commit 48c4327), with one change. In the Simulyn answer, replace "The pricing simulator on this page is an interactive illustration" with "The pricing simulator on the Simulyn page is an interactive illustration".

**`productFeatures`:** the Mail Shield and Simulyn `features` arrays from `ProductCatalog.tsx`, verbatim.

- [ ] **Step 1: Write the failing tests** in `tests/productPages.test.mjs` (import with `.ts` extensions, like the existing tests):
  - `review card opens at the live card's score`: `reviewScore(defaultSelection()) === 69`, and `69 - REVIEW_BASE_SCORE === 11` (the "+11 with your picks" line).
  - `flagged rewrite starts off`: `defaultSelection().kubernetes === false`, and every rewrite with a `warning` has `defaultOn === false`.
  - `all on / all off`: all on gives 76, all off gives 58.
  - `covered terms follow the switches`: the defaults give `["roadmap prioritisation", "CI/CD pipelines"]`.
  - `every rewrite contains its term`: `r.after.includes(r.term)` for all.
  - `pain point events keep the analytics contract`: `painPointEvent("hovered","simulyn","sales-finance-mismatch",1)` deep-equals `["pain_point_card_hovered", { product: "simulyn", card: "sales-finance-mismatch", position: 1 }]`.
  - `notify mailto`: it starts with `mailto:support@inframiq.com?subject=`, and `decodeURIComponent` of the subject equals `Notify me when Mail Shield launches`.
  - `faq has no stale names`: no answer or question contains `Career Copilot`, `resumebuilder` or `Coming Soon`.
- [ ] **Step 2:** Run `npm test`. Expected: the new tests FAIL (module not found).
- [ ] **Step 3:** Implement the interfaces above. No `@/` imports in any of these files.
- [ ] **Step 4:** Run `npm test`. Expected: all tests pass (40 existing + new).
- [ ] **Step 5: Checkpoint:** `npm run lint` is clean.

---

### Task 2: Capture the KripaX feature images

**Files:** Create `public/products/kripax/{terms,honest,numbers,interview,pdf}.webp`. The capture script lives in the session scratchpad and is not committed.

The public landing page (signed out, no account data) has sections `#how`, `#honest` and `#beyond`. Capture **element screenshots** with puppeteer at `deviceScaleFactor: 2`, `type: "webp"`, `quality: 85`, viewport 1440×900. Use the **visual card only**, without the section's headline text:

| File | What it must show |
|---|---|
| `terms.webp` | `#how` step 1 visual: the job-post terms with ✓/✕ marks |
| `honest.webp` | `#honest` "AI REWRITE" card with its three flags |
| `numbers.webp` | `#beyond` "Add numbers" card |
| `interview.webp` | `#beyond` "INTERVIEW PREP · FROM YOUR GAPS" card |
| `pdf.webp` | `#how` step 3 visual (`résumé.pdf · Saved to this job`) |

- [ ] **Step 1:** Write the script. Find each card's selector by inspecting the DOM (`page.evaluate` listing candidate elements inside the section). Scroll each into view and wait 800ms before capturing, so the landing page's own reveal animations finish.
- [ ] **Step 2:** Run it. Expected: five files, each ≤ 250 KB.
- [ ] **Step 3:** Open each image (Read tool) and confirm: correct card, not clipped, no half-faded reveal state, no personal data. Re-crop if any check fails.
- [ ] **Step 4:** Record each image's pixel size. Task 4 needs the `width`/`height` for `next/image`.

---

### Task 3: Interactive review card, and moving the demos

**Files:**
- Create: `src/components/demos/ReviewDemo.tsx`
- Move: `src/components/home/PipelineDemo.tsx` to `src/components/demos/PipelineDemo.tsx`. Behaviour unchanged.
- Move and generalise: `src/components/home/SimulynMini.tsx` to `src/components/demos/SimulynSimulator.tsx`
- Modify: `src/components/home/ProductsChapter.tsx`

**Interfaces:**
- Consumes: `kripaxReview.ts` (Task 1).
- Produces:
  - `ReviewDemo({ markers?: boolean; className?: string })`
  - `SimulynSimulator({ variant?: "mini" | "full" })` (default `"mini"`, which renders exactly what `SimulynMini` renders today)
  - `PipelineDemo()`

**`ReviewDemo` (client):** a coded version of the KripaX hero card (`public/products/kripax/home.webp`, right side), in this site's tokens.
- **Title bar:** `Review · {REVIEW_ROLE}` and an `EXAMPLE` eyebrow.
- **Left column:**
  - A score ring: an SVG arc of `score/100` with the score number and "ATS SCORE" under it.
  - "Was 58".
  - `+{score-58} with your picks`, in `text-navy` (no green: the palette has one accent).
  - A "JOB TERMS" list. A covered term gets a filled check; an uncovered one gets a hollow circle.
- **Right column:** one card per rewrite.
  - A badge: "Reworded" (pass) or "Adds a JD term" (warning tone).
  - `+N pts`.
  - The `after` text with its `term` highlighted (`bg-cobalt-soft`).
  - The `before` text, struck through and muted.
  - The `warning` callout, if there is one.
  - The switch: `<button role="switch" aria-checked aria-label={`Use rewrite: ${after}`}>`.
- **Caption:** "Try the switches. The score follows your choices, like the real review."
- **Accessibility and motion:**
  - A visually hidden `aria-live="polite"` line reads `ATS score {score}`.
  - The arc and number transition over 500ms with the site easing. With reduced motion there's no transition.
- **Layout:**
  - Two columns from `sm`. Stacked below `sm`, with the score row horizontal (ring left, terms right).
  - No horizontal overflow at 360px.
- **`markers`:** when true, render the homepage's numbered markers (`.kx-marker[data-cap=n]`, same classes as today) on:
  1. the job-terms list
  2. the first rewrite's switch
  3. the warning callout

  Position them `absolute` relative to each target, so they follow the layout at every width.

**Homepage:** in `ProductsChapter.tsx`, replace the `<Image src="/products/kripax/review.webp">` block and its percentage-placed markers with `<ReviewDemo markers />`. Remove the `at` coordinates from `CAPABILITIES` and keep a boolean `marker` for items 1–3. Change the figcaption to "Example review, recreated from the KripaX landing page". The `.kx` hover linking in `globals.css` must keep working.

- [ ] **Step 1:** Move `PipelineDemo` and `SimulynMini`. Update the imports in `ProductsChapter.tsx`. Run `npm run build`. Expected: success.
- [ ] **Step 2:** Add `variant` to `SimulynSimulator`.
  - `"full"`: chart viewBox 640×300 with mono axis labels.
  - Four readouts: Revenue / mo, Monthly profit, Margin, Payback. Payback = `breakEvenMonths`, per the phase 1 ruling.
  - The footer label reads `ILLUSTRATIVE MODEL · hypothetical cost structure`.
  - `"mini"` is unchanged.
- [ ] **Step 3:** Build `ReviewDemo` and wire it into `ProductsChapter`.
- [ ] **Step 4: Verify** with `npm run build`, then `next start`, then the puppeteer script at 1440 and 390 on `/#products`. Check:
  - the score reads 69
  - pressing Tab to the third switch, then Space, gives 76 and `aria-checked="true"`
  - hovering capability 2 highlights marker 2
  - `scrollWidth <= innerWidth` at 360

  Look at the screenshots.
- [ ] **Step 5: Checkpoint:** `npm run lint && npm test`.

---

### Task 4: `/products/kripax`

**Files:**
- Create: `src/app/products/kripax/page.tsx`, `src/components/products/kripax/FeatureWalkthrough.tsx`

**Interfaces:**
- Consumes: `ReviewDemo` (Task 3); `routes.kripax` (external app) and `productList[0]` from `site.ts`; images from Task 2.

**Page, top to bottom:**

1. **Hero** (`Section tone="paper"`, padded below the nav). Two columns at `lg`: copy at 5/12, card at 7/12. Below `lg`, copy first.
   - `StatusDot state="live" label="Beta · Free to start"`
   - `h1`: **"Tailored to every job. True to you."**
   - Lede: **"Paste a job description. KripaX rewrites your résumé in the job's own language, shows your match score rising with every change you accept, and holds back new numbers and new skills until you confirm them."**
   - `<Button href={routes.kripax} external>Try KripaX</Button>`, then the eyebrow "No card needed · You approve every change".
   - Right column: `<ReviewDemo />`.
   - The Try button must be in the first viewport at 1440×900 and 390×844.
2. **Walkthrough** (`Section tone="white"`). Eyebrow "How it works". `h2` **"From job post to tailored PDF in minutes."** `FeatureWalkthrough` gets these five items, each `{ id, title, body, image: { src, width, height, alt } }`:

   | id | title | body |
   |---|---|---|
   | terms | Paste the job | We pull out the tools, methods and phrases an applicant tracking system is likely to screen for, and which ones your résumé is missing. |
   | honest | Strict about facts | Every rewrite is checked for numbers you didn't write, endings you never gave, and stock phrasing. Anything that fails reaches you switched off, with the reason. No check catches everything, so read what you keep. |
   | numbers | Real numbers, from you | For each bullet without a number, KripaX asks the question a recruiter would. You add the number you actually know. |
   | interview | Interview questions for this job | Grounded in the posting and your own résumé, including the gaps, so you're not caught out by the obvious follow-up. |
   | pdf | Export and apply | One click to a clean PDF whose text reads in order when software extracts it, saved against the job, so each application keeps its own version. |

   Caption under the sticky image: "From the KripaX landing page".
3. **Closing band** (`Section tone="paper-2"`). Line: **"Your next application, tailored properly."** Then `Try KripaX ↗`, and a `TextLink` "All products" pointing to `/products`.
4. `<SiteFooter />`

**Metadata:**
- title "KripaX"
- description "KripaX by Inframiq tailors your résumé to each job and shows you every change. In public beta, free to start."
- canonical `/products/kripax`

**`FeatureWalkthrough` (client):**
- At `lg` and up: text column on the left (each item is a block at least 70vh tall); on the right a `sticky top-[calc(var(--nav-h)+48px)]` frame showing the active item's image. The active item is the one whose block centre is nearest the viewport centre, tracked with an `IntersectionObserver` using `rootMargin: "-45% 0px -45% 0px"`. Images cross-fade over 300ms; there's no fade under reduced motion.
- Below `lg`, under reduced motion and without JS: no sticky frame. Each item shows its own image inline under its text.
  - Render the inline images in the server HTML.
  - Hide the inline images only via a `lg:[html.js_&]:hidden`-style class, applied only when JS is on and motion is allowed. Match how `html.js` gating works in `globals.css`.

- [ ] **Step 1:** Read `node_modules/next/dist/docs/01-app/` on route segments and metadata. Create the page and the walkthrough.
- [ ] **Step 2: Verify** with build and start, then the puppeteer script at 1440, 1024, 768 and 390. Check:
  - at 1440, scrolling to each block switches the sticky image (`data-active` attribute on the frame)
  - at 390, all five images are visible inline
  - with `emulateMediaFeatures([{name:"prefers-reduced-motion",value:"reduce"}])` at 1440, all five images are inline and there's no sticky frame
  - no overflow at 360

  Look at the screenshots.
- [ ] **Step 3: Checkpoint:** `npm run lint && npm test`.

---

### Task 5: Shared in-development components

**Files:** Create `src/components/products/DevHero.tsx`, `src/components/products/PainPoints.tsx`, `src/components/products/NotifyBand.tsx`

**Interfaces (produces):**

```ts
DevHero({ product: "mail-shield" | "simulyn"; name: string; lede: string; aside: ReactNode; children?: ReactNode })
// server. `children` slots extra content under the CTAs. Renders:
//  - eyebrow: <IqMark parts={["bowl"]} mode="unfinished"/>, StatusDot dev "In development", and the product name
//  - h1: <HeadlineVariant group={product} as="h1" className="t-display-xl" />
//  - lede: the `lede` prop (not the tagline: control headline "a" already is the tagline)
//  - CTAs: <CtaLink group={product} className={buttonClass("primary")} icon={<ButtonArrow/>}/> and a secondary link "Get notified" → #notify
//  - `aside` on the right at lg (7/12)

PainPoints({ product: "mail-shield" | "simulyn" })
// client. Eyebrow "What it solves". Each card in painPoints[product] is a large pull-quote: `pain` in display type, then
// two labelled lines, "The cost" and "The fix". Fires the three events via trackEvent(...painPointEvent(...)), with the
// same timing as the legacy PainPointSection (400ms hover dwell, once each; view once at amount 0.6; click every time).
// Use IntersectionObserver rather than Framer for the view event.

NotifyBand({ product: "Mail Shield" | "Simulyn" })
// server, id="notify", Section tone="paper-2". Line: `${product} is in development.`
// Sub-line: "Leave your email with us and we'll tell you when it's ready."
// Button `Get notified` → buildNotifyMailto(product) (a plain <a>, not next/link).
// Small print: "Opens your email app. Nothing is stored on our side."
```

- [ ] **Step 1:** Build the three components. `PainPoints` is the only client one.
- [ ] **Step 2: Checkpoint:** `npm run lint && npm test`. They're verified visually in Tasks 6 and 7.

---

### Task 6: `/products/mail-shield`

**Files:** Create `src/app/products/mail-shield/page.tsx`

**Interfaces:**
- Consumes: `DevHero`, `PainPoints`, `NotifyBand` (Task 5); `PipelineDemo` (Task 3); `STAGE_LABELS` and `productFeatures["mail-shield"]` (Task 1).

**Page:**

1. `DevHero product="mail-shield" name="Mail Shield" lede="Mail Shield integrates directly into Gmail and analyzes each email the moment it's opened, without the noise of traditional rule-based filters."`. The `aside` is a vertical pipeline: the five `STAGE_LABELS` top to bottom on a dotted (products-texture) line, each a hollow node with a mono index `01`–`05`, ending at "Inbox". Server-rendered and static. `aria-label="Mail Shield's checks, in order"`.
2. **Journeys** (`Section tone="white"`, id `journeys`). Eyebrow "Five sample emails". `h2` "Pick one and watch where it stops." Then `<PipelineDemo />` full width, with the label "ILLUSTRATIVE DEMONSTRATION · sample emails, not real traffic".
3. **Features** (`Section tone="paper"`). The five `productFeatures["mail-shield"]` as a numbered hairline list, like the homepage Websites points.
4. `<PainPoints product="mail-shield" />`
5. **Integrations line:** "Works with" followed by "Gmail / Google Workspace · Microsoft 365" in large text marks. No logos.
6. `<NotifyBand product="Mail Shield" />`, then `<SiteFooter />`.

**Metadata:**
- title "Mail Shield"
- description: "Mail Shield, in development at Inframiq: scans links, attachments and content the moment an email is opened in Gmail."
- canonical `/products/mail-shield`

- [ ] **Step 1:** Build the page.
- [ ] **Step 2: Verify** with build and start, then the puppeteer script at 1440, 1024, 768 and 390. Check:
  - the `h1` text equals the control headline
  - `?mail-shield=b` gives the variant b text
  - picking "Urgent: password reset" runs the pipeline to its stop
  - `#notify`'s button `href` starts with `mailto:support@inframiq.com`
  - no overflow at 360

  Look at the screenshots.
- [ ] **Step 3: Checkpoint:** `npm run lint && npm test`.

---

### Task 7: `/products/simulyn`

**Files:** Create `src/app/products/simulyn/page.tsx`

**Interfaces:**
- Consumes: `DevHero`, `PainPoints`, `NotifyBand` (Task 5); `SimulynSimulator` (Task 3); `computeScenario` and `formatCurrency`; `productFeatures.simulyn` (Task 1).

**Page:**

1. `DevHero product="simulyn" name="Simulyn" lede="A pricing simulation tool for founders, finance teams and sales leaders: model plans, seats and discounts, and see the outcome before you commit."`. The `aside` is `<SimulynSimulator variant="full" />`, so the simulator is the hero.
2. **Capabilities** (`Section tone="white"`). Three alternating text-and-figure rows. Each row's text is the matching `productFeatures.simulyn` entry plus one sentence from the legacy description. Figures are server-rendered, captioned "Illustrative".
   - **Side-by-side scenarios:** two columns, "Scenario A · 100 seats" and "Scenario B · 300 seats". Each shows Revenue / mo, Margin and Payback from `computeScenario`.
   - **Shareable reports:** a report sheet with a title line, the Scenario A numbers and three hairline rows. No buttons.
   - **Pricing models:** three text marks, "Subscription · Seat-based · Usage".
3. `<PainPoints product="simulyn" />`
4. `<NotifyBand product="Simulyn" />`, then `<SiteFooter />`.

**Metadata:**
- title "Simulyn"
- description: "Simulyn, in development at Inframiq: a pricing simulator. Know your numbers before you set your price."
- canonical `/products/simulyn`

- [ ] **Step 1:** Build the page.
- [ ] **Step 2: Verify** with build and start, then the puppeteer script at the four widths. Check:
  - dragging the slider (keyboard: focus the range, press `End`) shows the 750-seat readouts
  - `?cta-simulyn=d` shows "Explore the Simulator"
  - the figures' numbers equal `computeScenario(100)` and `computeScenario(300)`, formatted
  - no overflow at 360

  Look at the screenshots.
- [ ] **Step 3: Checkpoint:** `npm run lint && npm test`.

---

### Task 8: `/products` index, wiring and cleanup

**Files:**
- Rewrite: `src/app/products/page.tsx`
- Create: `src/components/products/ProductIndex.tsx`, `ProductPreview.tsx`, `ProductFaq.tsx`
- Modify: `src/lib/site.ts`, `src/app/sitemap.ts`, `src/components/home/ProductsChapter.tsx`, `CLAUDE.md`
- Delete: `src/components/products/ProductCatalog.tsx`, `src/components/products/ProductWindows.tsx`, `src/components/PainPointSection.tsx`

**Interfaces:**
- Consumes: `productList`; `productsFaq` (Task 1); `checkpointStatus` and `mailJourneys`; `computeScenario`.
- Produces:
  - `routes.kripaxPage = "/products/kripax"`
  - `routes.mailShield = "/products/mail-shield"`
  - `routes.simulyn = "/products/simulyn"`
  - `routes.kripax` stays the external app URL.
  - In `productList`, every `href` points to its internal page and `external` is `false`.

**Page:**

1. **Header** (`Section tone="paper"`). A large cropped `IqMark parts={["dot"]}` on the right edge (spec §6.4 item 7). `h1` **"Three products. One live, two in the workshop."** Lede: "Software we design and ship ourselves."
2. **`ProductIndex` (client).** Takes `rows: { key, no, name, what, status: "live" | "dev", statusLabel, href, preview: ReactNode }[]`. `preview` is the server-rendered `<ProductPreview product={key} />`, passed through as children data.
   - **Desktop (`lg`+):** a table-like list with the columns `No. · Product · What it does · Status · →`. Each row is an `<li id={key}>` with `scroll-mt-[calc(var(--nav-h)+24px)]`.
   - **Row link:** the product name is a `Link` whose `::after` stretches over the row.
   - **Hover preview:** on `(hover:hover) and (pointer:fine)` without reduced motion, hovering a row shows a 280px preview card (`data-preview-follower`, `position:fixed`, `pointer-events:none`). It follows the cursor, offset 24px, smoothed with a rAF lerp at factor 0.18. It hides on row leave and on scroll.
   - **Touch, coarse pointers and reduced motion:** each row gets a `Preview` disclosure button (`aria-expanded`, `aria-controls`) at `z-10`, above the stretched link. It expands the preview inline under the row.
3. **`ProductPreview` (server):**
   - KripaX: `next/image` of `review.webp`.
   - Mail Shield: the five stages with the "fakebank" journey's statuses, as small rows.
   - Simulyn: a 200×110 S-curve thumbnail drawn from `computeScenario`.
   - Every preview carries a mono label: `Example` or `Illustrative`.
4. **`ProductFaq` (server).** Eyebrow "Questions". The `productsFaq` items as a two-column editorial Q&A at `lg` (question in display type, answer beside it), stacked below `lg`. No accordions.
5. `<SiteFooter />`. Metadata: keep the current description (it's already correct as of 48c4327).

**Wiring:**
- In `ProductsChapter.tsx`: the "More on Mail Shield / Simulyn" links come from `productList`, so they pick up the new hrefs. Add a `TextLink` "About KripaX" pointing to `routes.kripaxPage` next to Try KripaX.
- In `sitemap.ts`: add the three product URLs (priority 0.8, monthly).
- In `CLAUDE.md`:
  - Replace "Adding a product page" with how products work now: `productList` in `src/lib/site.ts` is the single list, each entry's `href` is its `/products/<key>` page, and the route is created before the entry is added.
  - Add the new routes to the routing table.
  - Remove the `ProductCatalog` / `hasPage` references.
- Delete the three legacy files. Then run `grep -r "ProductCatalog\|ProductWindows\|PainPointSection\|home/PipelineDemo\|home/SimulynMini" src`. Expected: no output.

- [ ] **Step 1:** Build `ProductPreview`, `ProductFaq`, `ProductIndex` and the page.
- [ ] **Step 2:** Do the wiring and deletions.
- [ ] **Step 3: Verify** with build and start, then the puppeteer script. Check:
  - at 1440, hovering the Mail Shield row shows `[data-preview-follower]` with the Mail Shield preview, and leaving the list hides it
  - `/products#simulyn` puts the Simulyn row's top within `[64, 184]`
  - with touch emulation at 390, no follower appears, the `Preview` button expands its panel, and the name link navigates to `/products/simulyn`
  - the nav Products menu links go to the three internal pages
  - no overflow at 360

  Look at the screenshots.
- [ ] **Step 4: Checkpoint:** `npm run lint && npm test`.

---

### Task 9: Phase QA

- [ ] **Step 1:** Run `npm run lint`, `npm test` and `npm run build`. Expected: clean, all tests pass, the build lists `/products`, `/products/kripax`, `/products/mail-shield` and `/products/simulyn` as static.
- [ ] **Step 2:** QA script on `next start`, covering `/`, `/products` and the three product pages at 360, 390, 768, 1024, 1440 and 1920:
  - `scrollWidth <= innerWidth`
  - exactly one `h1`
  - no console errors except the Vercel insights 404s
  - no hydration warnings
  - viewport-slice screenshots, not `fullPage`
- [ ] **Step 3:** Review Focus checks 1 and 2: the experiment params and the old anchors, as specified there.
- [ ] **Step 4:** Reduced-motion pass on all four product routes. Content is visible, the demos show their end state, the walkthrough images are inline and there's no follower.
- [ ] **Step 5:** Keyboard pass. Tab order on `/products/kripax`: skip link → nav → Try KripaX → the three switches. Products menu Enter/Esc behaviour is unchanged.
- [ ] **Step 6:** Write the phase 2 notes in `.superpowers/sdd/2026-12-07-phase-2-product-pages/progress.md` (rulings and anything deferred), then report to the user with screenshots. Commit only if asked.
