# Phase 4: About, Contact and Legacy Removal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:**
- Rebuild `/about` ("the magazine") and `/contact` ("the desk") in the v9 design system.
- Then remove everything the pre-redesign pages kept alive: legacy components, the Inter font, framer-motion reveal variants, and the v8 tokens and CSS.

**Architecture:**
- Company copy (story, vision, mission, timeline) moves into a pure module, `src/lib/company.ts`. The roster stays in `team.ts`.
- Both pages are server components except two small client islands:
  - the existing `ContactForm`, inside `Suspense`
  - a new `TeamClock`, reusing `useNow` and `zoneClock(TEAM_ZONE)`
- Legacy removal is driven by `grep`: a file or CSS rule goes only when nothing in `src/` references it.

**Tech Stack:** as in phases 2 and 3. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-07-site-redesign-design.md`, §3 (company facts), §9.9, §9.10 and §13.

**User decisions this phase (2026-12-07):** "do the about and contact phase". The plan is executed directly after writing.

## Global Constraints

- All earlier global constraints apply: tokens only, cobalt for interactive and live states only, one `h1`, `pageMetadata()`, `Section` with `data-nav-theme`, commits only when the user asks.
- No new facts. Copy is the existing about/contact copy, except where it is stale against what the site now says (KripaX live in beta; Mail Shield and Simulyn in development). Those lines are restated from facts already on the site and ledgered.
- Keep: `/about` page metadata and the `ItemList`/`Person` JSON-LD; `/contact` metadata; the `?product=` prefill; the mailto handoff; `FeedbackSurvey`.

## Review Focus

1. **Font change from removing v8 tokens:**
   - Cause: the legacy `:root` redefines `--font-geist-mono` (and `--font-geist-sans`) as system stacks. Today every mono label renders in the system monospace, not Geist Mono.
   - Expected after removal: mono labels use Geist Mono, which is wider, so nothing may overflow or wrap badly.
   - Checked in Task 4: computed `font-family` check, plus the overflow sweep over all routes.
2. **Stale company copy:** the old timeline says Mail Shield is the "first product", and "Where we are today" calls Simulyn "next". Neither may survive. → Task 1 test.
3. **Contact clock hydration:** the IST time renders `--:--` on the server and the real time after mount, with no hydration warning. → Task 3 verification.
4. **`?product=` prefill on `/contact`:** `/contact?product=Simulyn` pre-fills "Interested in a demo of Simulyn." → Task 3 verification.
5. **Legacy removal breaks nothing:** lint, type check, build and the full route sweep all pass, with no `var(--bg|--text-|--lw-|--accent…)` left in `src/`. → Task 4.

---

### Task 1: Company copy in one pure module

**Files:** Create `src/lib/company.ts` and `tests/company.test.mjs`. Update the `team.ts` header comment.

**Produces:**
```ts
export const aboutHeadline: string;   // "Built for people who expect things to just work."
export const story: string;           // the existing hero paragraph, verbatim
export const vision: string;          // verbatim from AboutContent docs[0]
export const mission: string;         // verbatim from AboutContent docs[1]
export const timeline: readonly { label: "Founded" | "First product" | "Today"; event: string }[];
export function roleLine(role: string): string; // team roles carry "\n" for the old badge layout; one line here
```

**Timeline:**
- Founded: verbatim.
- First product: "KripaX, the résumé tailor that shows you every change, opens as a public beta."
- Today: "KripaX in public beta, Mail Shield and Simulyn in development, alongside custom websites and round-the-clock support for businesses."

- [ ] **Step 1:** Write the tests:
  - `timeline is Founded, First product, Today`
  - `no stale product claims`: no string in the module matches `/Mail Shield[^.]*first|Simulyn is next|Coming Soon|Career Copilot/i`, and the Today entry contains "KripaX"
  - `roleLine joins the badge's line breaks`: `roleLine("Director\nBusiness Strategies") === "Director, Business Strategies"`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL (module missing).
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npm test` and lint. Expected: pass.

### Task 2: `/about`, "the magazine"

**Files:** Rewrite `src/app/about/page.tsx`.

1. **Opening** (`tone="paper"`, `overflow-hidden`):
   - The whole `IqMark` in outline, large and cropped off the right edge (`text-navy/15`).
   - Eyebrow "About Inframiq".
   - `h1` = `aboutHeadline` (`t-display-xl max-w-[14ch]`).
   - `story` as a drop-cap lede (`.dropcap::first-letter`: Geist, about 3.4em, navy, float left) at `t-lede`, `max-w-[52ch]`.
2. **Vision / Mission** (`tone="white"`): two columns at `lg`, each a mono tag ("Vision", "Mission") over the verbatim text at 20–24px. Ledgered ruling: kept although §9.9 doesn't list it.
3. **Timeline** (`tone="white"`):
   - `h2` "Where we are".
   - A horizontal hairline at `md` with three nodes (dot on the line, label in mono, event below). The Today node is navy-filled, the others outlined.
   - Vertical list below `md`.
4. **Values** (`tone="paper-2"`): `h2` "How we work". A 2×2 grid of `blockquote`s:
   - the mono tag (`values[i].tag`) at the top
   - the title as the quotation's lead in display type
   - the description in graphite
   - hairline borders between cells
5. **The crew** (`tone="paper"`):
   - `h2` "The crew".
   - The ledger: a `dl`/table-like list in two columns at `lg` (CSS columns or a two-column grid in `team` order).
   - Each row: name (ink, 18–20px), `roleLine(role)` (graphite), mono `employeeId` right-aligned (mute), with a hairline under each row.
   - Header row in mono: "Name · Role · ID".
6. **CTA** (`tone="paper"`, hairline above): "Want to work with us?" with a `Button` "Talk to us" to `routes.contact`.
7. `SiteFooter`, plus the JSON-LD script as now.

**Metadata:** `pageMetadata("About", <existing description>, "/about")`.

- [ ] **Step 1:** Build it.
- [ ] **Step 2: Verify** (build, start, puppeteer at six widths): no overflow, one `h1`, 13 roster rows, JSON-LD present with 13 entries. Look at screenshots at 1440 and 390.
- [ ] **Step 3:** Lint and test.

### Task 3: `/contact`, "the desk"

**Files:** Create `src/components/contact/TeamClock.tsx` (client). Rewrite `src/app/contact/page.tsx`.

**`TeamClock`:**
- Renders a live dot (cobalt, the `StatusDot` live style) and the text "Our team is in India · {HH:MM} IST".
- The time comes from `zoneClock(now, TEAM_ZONE.tz).label`. `useNow(30_000)`, so it shows `--:--` until mount.

**Page** (`tone="paper"`, one section, `frame`, `lg` 12 columns):
- **Left (7 columns):**
  - eyebrow "Contact"
  - `h1` "Let's talk." (`t-display-xl`)
  - lede: "Products, websites or a support line: tell us what you need and we'll reach out within one business day."
  - `Suspense` with `ContactForm` and the fallback `ContactFormBase product={null}`
- **Right (4 columns, from column 9), each with a hairline above:**
  - "Write to us": `contact.email` as a mailto link at 20px.
  - "LinkedIn": the link, with "opens in a new tab" for screen readers.
  - `TeamClock`.
  - "What happens next": `requestChecklist`.

**Metadata:** `pageMetadata("Contact", <existing description>, "/contact")`.

- [ ] **Step 1:** Build it.
- [ ] **Step 2: Verify:**
  - `curl` the server HTML for `--:--`
  - puppeteer at six widths: no overflow, one `h1`, no hydration warnings
  - `/contact?product=Simulyn` pre-fills the message
  - fill in and submit: the success state shows the survey (stub `window.location.href` assignment by intercepting navigation to `mailto:`)
  - screenshots at 1440 and 390
- [ ] **Step 3:** Lint and test.

### Task 4: Legacy removal and final QA

**Delete** once `grep -rn` finds no importer outside the deleted set:
- `AboutContent`, `DemoSection`, `TheCrew`, `AuroraGrain`, `SectionAurora`, `EntryLoaderProvider`
- `animations/KineticText`
- `instruments/BrowserWindow`, `instruments/Gauges`
- `src/lib/motionVariants.ts`
- the `inter` export in `fonts.ts`

**CSS:**
- Delete the `LEGACY tokens` block, from its header comment to the end of the legacy section, before `---- KripaX feature walkthrough`.
- Before deleting, list every class selector defined there and `grep` `src/` for each. Keep (and move above the legacy header) any rule a remaining component still uses, and ledger it.
- Afterwards: `grep -rn "var(--\(bg\|surface\|border\|text-[123]\|accent\|lw-\|glow\|trace\|menubar\|mobile-nav\|glass\)" src` returns nothing.

**Docs:** CLAUDE.md:
- routing table: `/about` and `/contact` rows
- delete the "Legacy v8 tokens" paragraph
- `team.ts` and `company.ts` mentions; add `company.ts` to the pure-module list

- [ ] **Step 1:** Do the deletions and CSS removal.
- [ ] **Step 2:** Lint, `npx tsc --noEmit`, test, build.
- [ ] **Step 3: QA** over `/`, `/products`, `/products/kripax`, `/products/mail-shield`, `/products/simulyn`, `/websites`, `/operations`, `/services`, `/about`, `/contact` at 360, 390, 768, 1024, 1440 and 1920. Check:
  - no overflow, one `h1`
  - no console errors except Vercel insights, no hydration warnings
  - mono labels compute to Geist Mono
  - nav `aria-current` correct on `/about`
  - reduced motion: no in-view text hidden
  - screenshots of `/` and `/products` at 1440 to eyeball the font change
- [ ] **Step 4:** Ledger; report. Commit only if asked.
