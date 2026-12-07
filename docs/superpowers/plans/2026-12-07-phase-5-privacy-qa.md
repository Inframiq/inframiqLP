# Phase 5: Privacy Policy, Follow-ups and Final QA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Finish the redesign:
- the `/privacy` page the spec assigned to phase 4 (missed then), with its footer link
- the open follow-ups from phases 3 and 4
- the spec's phase 5 full QA pass

**Architecture:**
- The policy text is data in a pure module, `src/lib/privacy.ts`, so a test can pin it to the code's real behaviour: the services named, the survey email, the cookie.
- The page renders it as a plain document.
- The follow-ups are small edits to existing components.
- QA is one puppeteer script over every route plus the interaction checks §13 lists.

**Tech Stack:** as before. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-07-site-redesign-design.md`, §4, §8 (footer legal link), §11a (Privacy Policy), §12 (accessibility) and §13 (delivery and QA).

**User decisions this phase (2026-12-07):** "yes do it": build the privacy page, fix the small items during QA, then run the final pass.

## Global Constraints

- **Policy content is limited to what the code does** (read 2026-12-07):
  - Vercel Web Analytics and Speed Insights (`layout.tsx`).
  - PostHog, when a key is configured (`posthog.ts`):
    - manual pageviews with the path and query string
    - the custom events `headline_variant_seen`, `cta_variant_seen`, `cta_variant_clicked`, `pain_point_card_*` and `feedback_survey_*`
    - default autocapture of clicks and interactions, which does not capture what is typed into fields
    - `person_profiles: "identified_only"`, with no `identify` call anywhere, so no named profiles
    - PostHog stores an anonymous identifier in a cookie and local storage
  - The contact form opens the visitor's own email app (`mailto:`). Nothing is sent to or stored by the site.
  - The feedback survey POSTs to `/api/feedback`, which emails the answers through Resend to support@inframiq.com. It includes the email typed into the contact form, as the reply-to.
- No legal claims the code can't support: no regulation names, retention periods or "we never" promises. Session recording isn't mentioned (it's a PostHog project setting the code can't confirm), and the user is told.
- Everything else from the earlier phases applies.

## Review Focus

1. **The spec says survey answers are "anonymous (email optional)", but the code attaches the contact-form email.** The policy follows the code, and the user is told. → Task 1 test.
2. **The hero has two `Copy` blocks.** Rendering it once must not change the hero's look at any width, and must halve the `headline_variant_seen` / `cta_variant_seen` firings. → Task 2: before/after screenshots at 1440 and 390 and a count of elements carrying the experiment.
3. **The `/contact` form without the "Prefer email?" link still has the address in the details column.** The homepage `Closing` keeps the link. → Task 2.
4. **Keyboard:**
   - The Products menu opens on Enter, arrows or Tab move through it, and Esc closes it and returns focus to the button.
   - The mobile sheet opens, and Esc closes it.

   → Task 3.
5. **The survey POST reaches `/api/feedback` with `{ context, email, attention, confusion, intent, missing }`.** Locally, without `RESEND_API_KEY`, the route answers 500 and the UI still shows thanks (best-effort by design). → Task 3.

---

### Task 1: `/privacy`

**Files:**
- Create `src/lib/privacy.ts`, `tests/privacy.test.mjs` and `src/app/privacy/page.tsx`.
- Modify `SiteFooter.tsx` (a "Privacy" link beside the copyright line), `sitemap.ts` (`/privacy`, priority 0.3, yearly) and `routes.privacy`.

**Produces:**
```ts
export const PRIVACY_UPDATED = "2026-12-07";
export interface PolicySection { id: string; heading: string; body: readonly string[] } // paragraphs
export const privacySections: readonly PolicySection[];
```

**Sections:**
1. Who we are
2. What this covers (this website only; KripaX runs on its own site)
3. Analytics (Vercel; PostHog with its events, autocapture and the cookie/local storage identifier)
4. The contact form (mailto)
5. The feedback survey (Resend, the answers and the contact email)
6. Hosting (Vercel processes request data such as IP addresses to serve the site)
7. Contact

- [ ] **Step 1:** Write the tests:
  - `names every service the code uses`: the joined text includes "Vercel", "PostHog", "Resend" and "support@inframiq.com"
  - `survey section says the contact email is included`: the survey section text matches `/email address you entered/`
  - `no claims the code can't back`: no match for `/GDPR|CCPA|never sell|retain(ed)? for|session record/i`
  - `PRIVACY_UPDATED is an ISO date`
- [ ] **Step 2:** Run `npm test`. Expected: FAIL (module missing).
- [ ] **Step 3:** Implement the module, the page (paper, `frame`, `max-w-[68ch]` prose; `h1` "Privacy Policy"; "Last updated 7 December 2026"; a section list linking to `#id`s), the footer link and the sitemap entry.
- [ ] **Step 4:** `npm test` and lint.

### Task 2: Follow-ups

- **Hero:** render `Copy` once.
  - The desktop stage stays `hidden lg:block`, absolutely positioned behind the copy.
  - The mobile visual stays `lg:hidden` above it.
  - Verify: screenshots before and after at 1440 and 390 are visually unchanged, and there's one `h1` element in the DOM.
- **`ContactForm`:** the message placeholder becomes "What are you working on? A product, a website, or your support line." Add a `showEmailLink` prop (default `true`); `/contact` passes `false`.
- **`/services`, below `lg`:**
  - the glyph is hidden below `md` (it overlapped the summary)
  - the Operations door gets a `border-b border-white/10` below `lg`, so it doesn't run into the footer

- [ ] **Step 1:** Make the edits.
- [ ] **Step 2:** Lint, test, build, then the screenshot comparison.

### Task 3: Final QA (spec §13)

One script over `/`, the four product routes, `/websites`, `/operations`, `/services`, `/about`, `/contact` and `/privacy`, at 360, 390, 768, 1024, 1440 and 1920. Checks:
- no overflow, one `h1`
- no console errors except Vercel insights, no hydration warnings
- reduced motion: no in-view text hidden
- `?main=a`…`?main=e` each render their headline; no param renders `e`
- Products menu keyboard (Review Focus 4); mobile sheet open/Esc
- survey POST payload (Review Focus 5)
- `sitemap.xml` lists every route; `robots.txt` serves
- every internal link on every page resolves (`HEAD` request, status 200)

- [ ] **Step 1:** Write and run the script.
- [ ] **Step 2:** Fix anything it finds, as its own step with its own rerun.
- [ ] **Step 3:** Ledger; report. Commit only if asked.
