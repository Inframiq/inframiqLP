# Phase 3: Websites, Operations and Services Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the two service lines their own pages, `/websites` and `/operations`, and turn `/services` into a "two doors" hub. This replaces the legacy `ServicesContent`.

**Architecture:**
- Same approach as phases 1 and 2.
- The facts for both lines (service names, descriptions, points, coverage facts, FAQs) move into one pure module, `src/lib/services.ts`. The homepage chapters and the three pages all read from it, so the copy can't drift.
- Existing pieces are reused:
  - `WebsitePlate` (browser plus overlapping phone wireframe) for the website spreads
  - `CoverageBand`, gaining a `size="hero"`, for the operations hero
- New operations mockups show the *structure* of the work, never numbers.

**Tech Stack:** as in phase 2. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-07-site-redesign-design.md`, §3 (Websites and Operations facts), §6.4 (header crops: Websites shows the bowl, Operations the stem), §9.6–9.8 and §13.

**User decisions this phase (2026-12-07):** go-ahead given without a separate plan review. The plan is executed directly after writing.

## Global Constraints

- All phase 2 global constraints apply: tokens only, cobalt for interactive and live states only, one easing curve, reduced motion, one `h1`, `pageMetadata()`, `Section` with `data-nav-theme`, commits only when the user asks.
- **No invented facts and no numbers** in service copy or mockups, except "24/7" and "tier 1 / tier 2". Mockups carry the label `ILLUSTRATIVE`. The website layouts keep their "example layout, not client work" labelling.
- The experiment contract is unchanged. Headline group `services` and CTA group `services` move from the legacy services page to the `/operations` hero (the only page about the support line).
- `/operations` is dark throughout: every section uses `tone="night"`, so the nav inverts.
- Keep `/services` working (existing links and SEO), with its current metadata title and description.

## Review Focus

1. **Nav active state:** on `/websites` only "Websites" is marked current; on `/operations` only "Operations"; on `/services` neither. → Task 5 QA script.
2. **Clock hydration on `/operations`:** the hero clocks render `--:--` in server HTML and real times after mount, with no hydration warning. → Task 4 verification (curl the server HTML for `--:--`, check the console).
3. **Dark-page contrast:** body text on `/operations` stays at or above `text-white/65`, and labels at or above `text-white/40` only for mono eyebrows. Same rule as the homepage night chapter. → Task 4 code review step.
4. **Two doors on touch and keyboard:** both halves are full links, stacked below `lg`. The hover widening is CSS only and absent under reduced motion. Focus shows a visible ring. → Task 5 verification.
5. **Old links:** `/services` still renders and links to both pages, and the homepage "How we build websites" and "See how operations work" links go to the new pages. → Task 5 QA script.

---

## File structure

```
src/lib/services.ts                     websiteKinds, websitePoints, operationsServices, coverageFacts,
                                         websitesFaq, operationsFaq                              (pure, new)
tests/services.test.mjs                 new
src/components/ui/FaqList.tsx           editorial Q&A (generalised from products/ProductFaq)
src/components/home/CoverageBand.tsx    + size: "default" | "hero"
src/components/operations/OpsMock.tsx   structural mockups: voice | chat | tech | team   (server, new)
src/app/websites/page.tsx               new
src/app/operations/page.tsx             new
src/app/services/page.tsx               rewritten: two doors
Modified: src/lib/site.ts (routes.websites/operations), src/components/home/{WebsitesChapter,OperationsChapter}.tsx
          (read from services.ts), src/app/products/page.tsx (FaqList), src/app/sitemap.ts, src/app/globals.css, CLAUDE.md
Deleted:  src/components/ServicesContent.tsx, src/components/FaqSection.tsx (if no other importer),
          src/components/products/ProductFaq.tsx
```

### Task 1: Service facts in one pure module

**Files:** Create `src/lib/services.ts` and `tests/services.test.mjs`. Modify `WebsitesChapter.tsx` and `OperationsChapter.tsx` to import from it.

**Produces:**

```ts
export type WebsiteKind = "hotel" | "school" | "restaurant";
export const websiteKinds: readonly { kind: WebsiteKind; name: string; line: string }[];
export const websitePoints: readonly string[];   // ["Custom design, not a theme", "Booking & enquiry forms built in", "Fast, mobile-first, SEO-ready"]
export interface OpsService { key: "voice" | "chat" | "tech" | "team"; name: string; body: string; points: readonly string[] }
export const operationsServices: readonly OpsService[];  // the four, verbatim from OperationsChapter SERVICES
export const coverageFacts: readonly { label: string; value: string }[];  // the four "Account Specs" rows from ServicesContent
export interface FaqItem { question: string; answer: string }
export const operationsFaq: readonly FaqItem[];  // servicesFaq Q2, Q3, Q4 verbatim, and Q1 with the website clause removed
export const websitesFaq: readonly FaqItem[];
```

**`websiteKinds` lines:** built from §3 only. Name the business and the real point that matters most to it:
- hotel: "A custom site for a hotel, with booking and enquiry forms built in."
- school: "A custom site for a school, fast and mobile-first, so parents can find what they need."
- restaurant: "A custom site for a restaurant, mobile-first and SEO-ready, so it's found when people search."

**`websitesFaq`:**
- Q: "What kinds of websites does Inframiq build?" A: "Custom websites for hotels, schools, restaurants and other local businesses, designed and developed by our team."
- Q: "Do you use templates or themes?" A: "No. Each site is designed for the business, not assembled from a theme, with booking and enquiry forms built in where they're needed, and built fast, mobile-first and SEO-ready."

- [ ] **Step 1:** Write the tests:
  - `four operations services with three points each`
  - `no invented numbers`: across every string in all exports, after removing `24/7`, `tier 1` and `tier 2` (case-insensitive), `/\d/` doesn't match
  - `websites copy names only real points`: every `websitePoints` entry appears verbatim in §3 phrasing, so the test pins the three exact strings
  - `operations FAQ keeps the one-business-day answer verbatim`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL (module missing).
- [ ] **Step 3:** Implement. Then switch `WebsitesChapter` (its POINTS) and `OperationsChapter` (its SERVICES) to the imports, with no visual change.
- [ ] **Step 4:** Run `npm test` and `npm run lint`. Expected: all pass.

### Task 2: Shared pieces

**Files:**
- Create `src/components/ui/FaqList.tsx`.
- Modify `src/app/products/page.tsx` to use it, and delete `ProductFaq.tsx`.
- Modify `CoverageBand.tsx`.

**Produces:**
- `FaqList({ items: readonly FaqItem[]; heading: string; tone?: "white" | "paper" | "night"; id: string })`. It's the editorial two-column Q&A from `ProductFaq`, with a night variant (white text, `white/65` answers, `white/10` rules).
- `CoverageBand({ size?: "default" | "hero" })`. `hero`: clock values `text-[clamp(44px,5.4vw,84px)]`, bar height `h-10`. Everything else is unchanged.

- [ ] **Step 1:** Build `FaqList`. `/products` renders exactly as before (same markup classes for the `white` tone).
- [ ] **Step 2:** Add the `CoverageBand` size.
- [ ] **Step 3:** Run `npm run lint && npm test`.

### Task 3: `/websites`, "the specimen book"

**Files:** Create `src/app/websites/page.tsx`.

1. **Header** (`tone="paper"`). A large cropped `IqMark parts={["bowl"]} mode="outline"` off the right edge.
   - `PillarGlyph line="websites"` with the eyebrow "Websites".
   - `h1`: **"Websites made for the business, not from a template."** (the homepage chapter headline).
   - Lede: "Custom websites for hotels, schools, restaurants and other local businesses, designed and developed by our team."
   - CTA: `Button href="/#demo"` "Talk to us about a site", plus `TextLink` "See the layouts" to `#spreads`.
2. **Spreads** (`tone="white"`, id `spreads`). One spread per `websiteKinds` entry, alternating sides at `lg`:
   - a large `WebsitePlate kind flip` (7/12)
   - text (5/12): a mono index, the name in display type, `line`, and the three `websitePoints` as a hairline list with the point named in `line` set in ink and the others in graphite
   - after the last spread: "Illustrative layouts: examples of the kinds of sites we build, not client work."
3. **"Not from a template"** (`tone="paper-2"`). `h2` "Not from a template." Two server-drawn SVG figures side by side, captioned "A theme" and "Made for the business":
   - left: a generic equal three-card grid in `rule-strong` hairlines
   - right: an asymmetric layout with a large image block, an offset headline bar and a booking-form block, in navy hairlines
   - one line beneath: "Custom-built for each business, designed and developed by our team."
4. `FaqList items={websitesFaq} heading="About websites" tone="white" id="websites-faq"`
5. A closing band (`tone="paper"`): "Have a business that needs a site?" with the `Button` "Talk to us" pointing to `/#demo`. Then `SiteFooter`.

**Metadata:** title "Websites". Description: "Custom websites for hotels, schools, restaurants and other local businesses, designed and developed by Inframiq. Booking and enquiry forms built in; fast, mobile-first and SEO-ready." Path `/websites`.

- [ ] **Step 1:** Build the page.
- [ ] **Step 2: Verify** with build and start, then puppeteer at 360, 390, 768, 1024, 1440 and 1920. Check: no overflow, one `h1`, three spreads present. Look at screenshots at 1440 and 390.
- [ ] **Step 3:** `npm run lint && npm test`.

### Task 4: `/operations`, "night shift"

**Files:** Create `src/components/operations/OpsMock.tsx` and `src/app/operations/page.tsx`.

**`OpsMock({ kind: OpsService["key"] })`** (server). A dark card (`bg-white/[0.04]`, `ring-1 ring-white/10`, `rounded-[14px]`) with a title bar and the mono label `ILLUSTRATIVE`. There are no figures, times, counts or IDs.
- **voice**, "Voice desk": a routing path of three nodes joined by a line: "Inbound call", then "Your dedicated agent", then "Escalation & handoff". Under it, a row reading "Outbound follow-up" with a queued state dot.
- **chat**, "Chat desk": a thread with a customer bubble ("Hi, my order hasn't shipped yet.") and an agent bubble ("Found it. It ships today, and you'll get tracking by email."). A footer reads "Website & in-app chat · Human agent, not a bot".
- **tech**, "Technical desk": three ticket rows with states Resolved / In progress / Escalated to tier 2 (issues: "Login fails after reset", "Payment declined at checkout", "App crashes on upload"). Then a two-node path: "Tier 1" to "Tier 2".
- **team**, "Your team": four initial-less avatar circles labelled "Dedicated to your account". A line "Not a shared, rotating pool". A row "Direct oversight" joined to a "Team lead" node.

**Page** (every section `tone="night"`):
1. **Hero:** full viewport (`min-h-[100svh]`), `night-grid` background.
   - Eyebrow: `PillarGlyph line="operations"` and "Operations".
   - `h1`: `HeadlineVariant group="services"`.
   - Lede: "Real people on voice, live chat and technical support: a dedicated team assigned to your business, around the clock."
   - `CtaLink group="services"` as primary; `TextLink` "How it works" to `#services`.
   - `CoverageBand size="hero"` below.
   - The line "Someone's on. In every timezone." as the band's caption.
   - A large cropped `IqMark parts={["stem"]} mode="outline"` at `white/10`, off the right edge.
2. **Four services** (id `services`): one full-width row per `operationsServices` entry. At `lg`: name and body (5/12), `OpsMock` (7/12), with the points under the body as mono uppercase lines.
3. **Coverage facts:** `h2` "The account, in four lines." Then `coverageFacts` as a typographic spec table (label in mono `white/45`, value in large white type, `white/10` rules).
4. `FaqList items={operationsFaq} heading="About operations" tone="night" id="operations-faq"`
5. A closing band: "Need a team behind your support line?" with "Tell us about your call and chat volume, and we'll tell you honestly what coverage you need and whether we're the right fit." (verbatim from the legacy page) and `CtaLink group="services"`. Then `SiteFooter`.

**Metadata:** title "Operations". Description: "Inframiq runs voice, live chat and technical support 24/7 with dedicated, trained agents assigned to your business." Path `/operations`.

- [ ] **Step 1:** Build `OpsMock` and the page.
- [ ] **Step 2: Verify** with build and start. Check:
  - `curl -s localhost:3123/operations | grep -c -- "--:--"` is at least 3
  - puppeteer at six widths: no overflow, one `h1`, no console errors or hydration warnings, the nav header has the dark styling at the top of the page
  - `?services=c` gives that headline variant
  - `?cta-services=d` gives "See If We're a Fit"

  Look at screenshots at 1440 and 390.
- [ ] **Step 3:** Contrast review: grep the page and `OpsMock` for `text-white/` values below 65 used on non-eyebrow text. Expected: none.
- [ ] **Step 4:** `npm run lint && npm test`.

### Task 5: `/services` two doors, wiring, cleanup, QA

**Files:** Rewrite `src/app/services/page.tsx`. Modify `site.ts`, `sitemap.ts`, `globals.css` and `CLAUDE.md`. Delete `ServicesContent.tsx`, plus `FaqSection.tsx` if `grep` finds no importer.

**Two doors:**
- `main` is a `flex` row at `lg` (`min-h-[100svh]`, `pt-[var(--nav-h)]`) and stacked below `lg`.
- **Left `Link` → `/websites`:** paper, `data-nav-theme="light"`. `PillarGlyph line="websites"`, the name in `t-display-xl`, the two-line summary "Custom websites for local businesses, designed by our team rather than assembled from a theme.", the `websitePoints` list, then "See websites →".
- **Right `Link` → `/operations`:** `bg-navy-deep text-white`, `data-nav-theme="dark"`. `PillarGlyph line="operations"`, the name, the summary "Voice, live chat and technical support, run 24/7 by dedicated teams assigned to your business.", the `operationsServices` names, then "See operations →".
- **Visually hidden `h1`:** "Services: websites and operations".
- **CSS:** `.doors > a { flex: 1 1 0; transition: flex-grow .6s var(--ease) }`. Inside `@media (min-width:1024px) and (hover:hover) and (prefers-reduced-motion:no-preference)`: `.doors > a:hover { flex-grow: 1.35 }`. Visible focus ring: `focus-visible:outline-2 outline-offset-[-6px] outline-cobalt`.
- **Metadata:** keep the current title "Services" and description.

**Wiring:**
- `routes.websites = "/websites"`, `routes.operations = "/operations"`.
- Sitemap: add `/websites` and `/operations` (priority 0.9, monthly).
- CLAUDE.md routing table: add the two routes, and describe `/services` as the two doors.
- Delete the legacy files once `grep` shows no importers.

- [ ] **Step 1:** Build the page and do the wiring and deletions.
- [ ] **Step 2: QA:** lint, test and build clean. Then the QA script over `/`, `/websites`, `/operations`, `/services`, `/products` at 360, 390, 768, 1024, 1440 and 1920. Check:
  - no overflow, one visible `h1`
  - no console errors except Vercel insights, no hydration warnings
  - Review Focus 1: nav `aria-current` per page
  - Review Focus 5: links
  - reduced-motion pass: no hidden text
  - keyboard: Tab reaches both doors with a visible outline
- [ ] **Step 3:** Ledger notes; report with screenshots. Commit only if asked.
