# Inframiq website redesign — "Precision Editorial"

Status: **approved** · 2026-12-07

## 1. Intent

Replace the entire visual and UX layer of inframiq.com with an agency-quality experience. The site should present Inframiq as one engineering company with three real lines of business, which are **Products, Websites and Operations**. The "iq" mark from the logo is the visual signature that ties them together.

The current UI is not a constraint: layouts, section structures, components, type and spacing are all replaced. What carries over is **content and behaviour**: accurate business facts, working integrations, routes, SEO.

## 2. Goals, non-goals, anti-goals

**Goals**
- Someone landing on the homepage understands the three business lines within one screen of scrolling.
- The iq mark becomes recognizable across every page, not only in the hero.
- Each page has its own composition and identity inside one coherent system.
- Mobile gets the same level of design care as desktop.
- Good Core Web Vitals; the hero animation never blocks reading or the LCP.

**Non-goals**
- New business claims, services, product features or statistics.
- New backend, CRM or form-submission service.
- A CMS.

**Anti-goals (it fails if…)**
- It reads as a SaaS template: icon-and-text grids, rows of identical cards, purple gradients.
- Motion gets in the way of reading: scroll hijacking, constantly moving backgrounds, a splash screen.
- Coming Soon products look disabled or unfinished.
- Any number, logo, testimonial or screenshot implies something that isn't true.

## 3. Facts the design must respect (source of truth: the current site)

| Line | Facts |
|---|---|
| **Career Copilot** | Live at `https://resumebuilder.inframiq.com`. AI job-application assistant: ATS compatibility score against a job description, bullet tailoring with a humanize slider, interview questions grounded in the JD + resume, keyword/format/readability checks, free tier (no card). |
| **Mail Shield** | Coming Soon. Gmail-integrated; scans links, attachments and content the moment an email is opened; ML phishing/spoofing detection; DMARC/DKIM/SPF enforcement; immutable audit log; Gmail / Google Workspace + Microsoft 365. |
| **Simulyn** | Coming Soon. **Pricing simulator** for founders, finance and sales leaders: margin, break-even and growth scenarios; side-by-side comparison; shareable reports; subscription / seat / usage pricing. |
| **Websites** | Custom websites for hotels, schools, restaurants and other local businesses. Custom design rather than themes; booking and enquiry forms; fast, mobile-first, SEO-ready. |
| **Operations** | Voice support (inbound, outbound follow-up/retention, escalation), live chat (website/in-app, order/account, multi-channel), technical support (tier 1 & 2, structured escalation), 24/7 dedicated teams (consistent assigned agents, every timezone, direct oversight). |
| **Company** | Inframiq Solutions Pvt. Ltd. Values: security-first engineering, transparency with clients, minimal focused products, long-term thinking. Team roster in `src/lib/team.ts`. Contact `support@inframiq.com`, LinkedIn `/company/inframiqsolutions`. |

Existing **invented KPIs** inside the dashboard mockups ("212 calls today", "40+ sites launched", "99.9% uptime", "CSAT 97%", and similar) are **removed**. The illustrative product demos stay (the Mail Shield journey stepper and the Simulyn simulator) and are labelled as illustrative.

## 4. Functionality to preserve

- **Routes:** `/`, `/products`, `/services`, `/about`, `/contact`, `/api/feedback`, plus `robots.ts`, `sitemap.ts` and `opengraph-image.tsx`. The `/#demo` anchor keeps working.
- **Analytics:** Vercel Analytics and Speed Insights; PostHog (`src/lib/posthog.ts`, `PostHogProvider`, manual `$pageview`).
- **Experiments:** headline A/B variants (`headlineVariants.ts`, `useHeadlineVariant`, `HeadlineVariant`) and CTA variants (`ctaVariants.ts`, `useCtaVariant`, `CtaLink`). The rendering is re-skinned, but the query params, variant IDs and event names stay identical.
- **Events:** `feedback_survey_*` and `pain_point_card_*` keep firing from their redesigned counterparts.
- **Contact flow:** the form hands off to the visitor's mail client via `src/lib/mailTemplates.ts`. Behaviour is unchanged.
- **Feedback survey:** posts to `/api/feedback`, which sends through Resend. Behaviour is unchanged.
- **SEO:** per-page `metadata`, canonical URLs, OG/Twitter cards and the JSON-LD in `layout.tsx` are preserved and extended to the new pages.

**Removed on purpose (approved by user 2026-12-07):**
- `SplashLoader` / `EntryLoaderProvider`, because the brief says no unnecessary loading animations.
- The dark-mode toggle (`ThemeToggle`, `[data-theme="dark"]`). The new system uses deliberate dark chapters instead, and a site-wide dark theme would work against the day-to-night story.
- `AuroraGrain`, `SectionAurora`, `KineticText`, and every homepage section component.

## 5. Approaches considered

| | Direction | Trade-off |
|---|---|---|
| **A** | **Precision Editorial**: cool paper, logo-navy ink, large Geist type, visible hairline grid, three streams converging into the iq mark. | Gives the three lines equal weight; identity comes from the real logo; motion is concentrated where it pays off. |
| B | Around the clock: the whole site is a day-to-night journey with a live 24h dial. | Memorable, but makes Operations the main story and the products secondary. |
| C | Blueprint: technical-drawing language with isometric 3D. | Distinctive, but reads as an architecture firm; WebGL costs performance. |

**Picked: A**, with B's day-to-night device borrowed only for Operations (user decision, 2026-12-07).

## 6. Visual system

### 6.1 Colour
Derived from the logo mark (dominant pixels sampled at about `rgb(24–32, 40–48, 64–72)`).

| Token | Value | Use |
|---|---|---|
| `--paper` | `#F6F7F9` | page background (cool, never beige) |
| `--paper-2` | `#EDEFF3` | recessed bands, plates |
| `--white` | `#FFFFFF` | raised surfaces, mockup frames |
| `--ink` | `#0E1424` | headlines and body text (near-black navy) |
| `--navy` | `#1C2A47` | **brand navy from the mark**: the mark, dark chapters |
| `--navy-deep` | `#0B1220` | Operations "night" background |
| `--graphite` | `#4A5163` | secondary text on paper (AA on `--paper`) |
| `--mute` | `#8A91A1` | labels and metadata only (large/mono, not body) |
| `--rule` | `rgba(14,20,36,0.10)` | hairlines and grid |
| `--cobalt` | `#3461F0` | **only** interactive and "live" states: links on hover, CTA fill, the live dot |
| `--cobalt-soft` | `rgba(52,97,240,0.10)` | focus rings, selection |

No other accent colours. Success/error states in forms use ink with icons; red is used only for actual form errors.

### 6.2 Typography
- **Geist Sans** for display and body, and **Geist Mono** for labels, section numbers, statuses, timestamps and data. Both via `next/font` (self-hosted, `display: swap`).
- **Display:** fluid `clamp()` sizes. Hero about 64–128px desktop and 44–56px mobile, weight 500–600, tracking −0.035em, leading 0.95–1.0.
- **Body:** 17–19px, leading 1.6, measure capped at 62ch.
- **Mono labels:** 11–12px uppercase, +0.08em tracking, `--mute`. Format `01 / PRODUCTS`.

### 6.3 Grid
- 12 columns, 1440px max. Gutters 24px on desktop and 16px on mobile.
- Hairline column guides are **visible** as a design element: very faint vertical rules at section edges and the column lines that each composition aligns to. Images and type deliberately break the grid at chosen moments.

### 6.4 The iq signature system
The mark is vectorized into a single SVG component (`<IqMark />`, built as separate `dot`, `stem` and `bowl` paths hand-traced from `public/inframiq-mark.png`). The mark's three parts map onto the three business lines, and each line gets a **stream texture**: a line character, not a colour.

| Line | Mark part | Stream texture |
|---|---|---|
| **Products** | the **dot**: discrete things you use | a stream of fine particles / dotted line |
| **Websites** | the **bowl**: the frame, the container | parallel structured lines, evenly spaced, like a layout grid |
| **Operations** | the **stem**: the continuous line, always on | one continuous waveform / signal line |

Where the signature appears:
1. **Hero:** the three streams, each in its own texture, flow in and converge into the mark.
2. **Pillar markers:** every section, page header and nav item belonging to a line carries that line's mini-glyph (dot, bowl or stem) instead of a generic icon.
3. **The dot as the "live" indicator** everywhere. A filled cobalt dot means live or available (Career Copilot, the current time, the active nav item). A **hollow** dot means in development.
4. **The unfinished bowl:** Coming Soon products show the q-bowl stroke drawn about 70% of the way round. "In progress" becomes a brand motif instead of a disabled state.
5. **Section transitions:** the q-bowl curve is used as the shape of the large section dividers, a single hairline that draws itself as you scroll past.
6. **Footer:** an oversized, cropped iq mark in hairline outline behind the footer columns.
7. **Page headers:** each page's header crops the mark differently. Products shows the dot, Websites the bowl, Operations the stem, About the whole mark, Contact the dot alone.
8. **Small surfaces:** favicon, OG image and the hover cursor on mockups (a small dot follower on desktop only).

### 6.5 Components (new design system, `src/components/ui/`)
`Section` (with mono eyebrow + number), `Display` and `Lede` type components, `Button` (primary is a cobalt fill, secondary an ink outline; hover moves the arrow and shifts the fill), `TextLink` (underline that draws in), `StatusDot` (live/dev), `BrowserFrame`, `PhoneFrame`, `PillarGlyph`, `IqMark`, `Rule` (animated hairline), `Marquee`-free.

## 7. Motion system

- **Easing:** one curve, `[0.22, 1, 0.36, 1]`. Durations from 0.4s (UI) to 0.9s (compositions).
- **Entrances:** lines of a headline rise 12–16px from a clipped mask, staggered 60ms. Blocks fade and rise 16px. Each plays once.
- **Scroll-linked (never hijacked):** the statement word-reveal, the day-to-night background on Operations, the hairline dividers drawing in, light parallax on mockups (≤ 40px).
- **Hover:** links draw an underline; mockups tilt slightly (≤ 3°) and follow the cursor on desktop; the product index shows a cursor-following preview.
- **Off:** no splash, no looping background motion outside the hero canvas, no marquees, no scroll-jacked pinning.
- **`prefers-reduced-motion`:** every entrance resolves instantly, scroll-linked effects become static end states, and the hero renders its final composed frame as static SVG.

### 7.1 Hero canvas (custom, Canvas 2D, no dependencies)
- Three origin points along the left edge, one per line. Each emits elements along a curved bézier path in its texture: particles, parallel strokes, or a single waveform.
- The paths converge right of centre, where the elements settle into target points sampled from the `IqMark` geometry. The dot, stem and bowl are each fed by their own stream, so the mark is literally built from the three lines.
- After it forms, the mark stays alive. A slow, low-amplitude drift runs along each stream, and the cursor pushes nearby elements aside on a spring (radius about 120px), after which they ease back.
- **Performance:**
  - DPR is capped at 2 and the particle budget is adaptive (about 1,400 on desktop, about 500 on mobile, reduced if frame time is over 20ms).
  - It pauses when off-screen (IntersectionObserver) or when the tab is hidden.
  - Target points are precomputed once. Only `fillRect`/`arc` is used in the hot loop, with no per-frame allocation.
  - It is loaded via a client island **after** the headline paints, so the headline is the LCP rather than the canvas.
- **Mobile / touch:** fewer elements, no cursor interaction, and a gentle one-time convergence on load. The mark sits above or behind the headline instead of to its right.
- **Reduced motion / no JS:** the static SVG composition (streams + mark) is server-rendered.

## 8. Information architecture

```
/                      Home
/products              Product index
/products/career-copilot   Career Copilot (live → resumebuilder.inframiq.com)
/products/mail-shield      Mail Shield (in development)
/products/simulyn          Simulyn (in development)
/websites              Websites line                    (new)
/operations            Operations line                  (new)
/services              Services hub: two doors → Websites / Operations (kept for existing links and SEO)
/about                 About
/contact               Contact (form + direct details)
/privacy               Privacy Policy (phase 4)
```

- **Nav (sticky, compact, 64px):** iq mark + wordmark · **Products ▾** · Websites · Operations · About · **[Talk to us]** → `/contact`. Contact is reached through the CTA and the footer.
  - The bar is transparent over the hero. After 24px of scroll it becomes paper at 85% opacity with a blur and a hairline bottom border. Over dark chapters the nav inverts to navy.
  - **Products dropdown:** a custom panel, not a native menu. It lists the three products in rows (name, one-line description, status dot) with a preview of the hovered product on the right. Keyboard-navigable, opens on hover after a short delay and on click/Enter, closes on Esc.
  - **Mobile:** a full-height sheet with large type, the products listed with their status dots, and the CTA pinned to the bottom.
- **Footer:**
  - Columns: Company, Products, Services (Websites, Operations), Contact, plus email, LinkedIn and the legal entity name with copyright.
  - The oversized cropped mark sits behind the columns.
  - Legal: link to `/privacy` (built in phase 4). Until then the link is omitted, so nothing points to a missing page.
- Per the CLAUDE.md rule, the product pages are created first and `hasPage: true` is then flipped for each.
- The sitemap is updated with the new routes.

## 9. Page designs

Each page names its **identity**, meaning the one composition idea nobody else uses.

### 9.1 Home: "The convergence"
1. **Hero (paper):**
   - Left: mono eyebrow `INFRAMIQ SOLUTIONS`, then the headline (from the A/B system; see §11 for the proposed control), a lede, and two buttons: [Explore what we do] scrolls to the lines, [Talk to us] goes to `/contact`.
   - Right: the convergence canvas.
   - Bottom edge: three mono labels, `● PRODUCTS  ═ WEBSITES  ∿ OPERATIONS`, sitting exactly where each stream enters.
2. **Statement (typography-led, full width):**
   - One sentence across the full measure at display size, e.g. "We build software products, design websites for local businesses, and run the support lines that keep customers answered."
   - Words fade from 20% to 100% ink as you scroll. The three line-names carry their stream texture as a thin underline.
3. **The three lines (triptych):**
   - The three hero streams continue down the page as vertical hairlines and split the screen into three columns, separated by rules rather than cards.
   - Each column has a large numeral (01–03), the line name, its glyph, two lines of definition and a text link.
   - Hovering a column animates its stream. On mobile the columns become stacked bands.
4. **Products (paper → white):**
   - **Career Copilot feature:** a large real screenshot in a `BrowserFrame` bleeding off the right edge, with the headline, four capabilities, a live dot and [Open Career Copilot ↗] on the left.
   - **"In the workshop"** below it: Mail Shield and Simulyn in an asymmetric pair. Mail Shield is wide, with its pipeline stepper as an interactive mini-demo. Simulyn is narrow and tall, with the seat slider and curve.
   - Both pair a hollow dot with the unfinished bowl and a mono label `IN DEVELOPMENT`, each linking to its product page.
5. **Websites (paper-2 band):**
   - A specimen-sheet composition. Left: a sticky headline, "Websites made for the business, not from a template."
   - Right: three illustrative layout plates (Hotel, School, Restaurant), each drawn in the structured-line texture as wireframes that build in on scroll. **They are labelled as illustrative, not as client work.**
   - The three real points are set as large numbered lines. Link to `/websites`.
6. **Operations (dark chapter):**
   - **Scroll-linked day-to-night:** the page background eases from paper to `--navy-deep` as the section enters, and the nav inverts.
   - **Centrepiece:** a full-width **24-hour coverage band**, a horizontal timeline with New York, London and Singapore. Each city has its **real live local time** and its night hours shaded, and a cobalt "now" line crosses all three. Headline: "Someone's on. In every timezone."
   - Below it, the four services as an editorial index (name · one line · three points) in the waveform texture. Link to `/operations`.
7. **Why Inframiq (paper again, night to day):**
   - The four real values as large typographic statements, each two words in display size plus a short paragraph.
   - Alignment alternates left and right across the grid, separated by drawing hairlines.
8. **Closing + contact (`id="demo"`):**
   - The mark draws itself as a single hairline, at large size, next to the closing headline (see §11).
   - The redesigned contact form sits on the right, with the existing mailto handoff behaviour. This keeps the `/#demo` anchor working.
9. **Footer.**

### 9.2 `/products`: "The index"
- **Header:** the cropped dot glyph, with "Three products. One live, two in the workshop."
- **Editorial product index:** a large three-row table with the columns `No. · Product · What it does · Status · →`.
- On desktop, hovering a row shows a **cursor-following preview** of the product: the screenshot for Career Copilot, the illustrative UI for the others. On touch, each row expands inline to show the preview.
- Below that, the products FAQ as a two-column Q&A in an editorial style, not accordion cards.

### 9.3 `/products/career-copilot`: "Live"
- **Hero:** a full-bleed real screenshot under a short headline. A live dot with `LIVE · FREE TIER` and [Open Career Copilot ↗].
- **Scroll walkthrough (no pinning hijack):** the features list on the left scrolls normally while a sticky screenshot on the right swaps to the matching capture for each feature (ATS score, tailoring + humanize slider, interview questions, checks).
- A closing CTA band with the external link. *Screenshots are captured from the live public site; see §10.*

### 9.4 `/products/mail-shield`: "The pipeline"
- **Hero:** a vertical pipeline diagram (SPF → DKIM → DMARC → Link & attachment analysis → Domain reputation) running down the right edge, with the unfinished bowl, `IN DEVELOPMENT` and the headline.
- **Interactive journeys:** the five existing sample emails (`mailShieldJourneys.ts`). Picking one animates it down the pipeline and shows where it stops and why. Labelled as an illustrative demonstration.
- **Pain points:** the existing `painPoints["mail-shield"]` content as large pull-quotes with their cost and fix. The `pain_point_card_*` events stay.
- **Integrations line:** Gmail / Google Workspace · Microsoft 365, as text marks, not invented logos.
- **"Get notified"**, using the same mailto handoff pattern as the contact form (no backend).

### 9.5 `/products/simulyn`: "The instrument"
- **Hero:** the simulator *is* the hero. A large instrument panel with the seat slider and an S-curve against a straight reference line, with margin and break-even readouts (existing `simulynPricing.ts`). Marked `ILLUSTRATIVE MODEL`.
- **Capability sections:** an alternating text and chart composition for the scenario comparison, reports, and the pricing models supported.
- Simulyn pain points if any exist in `painPoints.simulyn` (they do), plus "Get notified".

### 9.6 `/websites`: "The specimen book"
- **Header:** the cropped bowl, with a big headline about custom websites for local businesses.
- **Three spreads (Hotels · Schools · Restaurants)**, each an editorial spread: a large illustrative layout in a `BrowserFrame` with a `PhoneFrame` overlapping it, plus what that kind of business typically needs, framed only by the real points (booking & enquiry forms, mobile-first, SEO-ready, custom design).
- **"Not from a template":** a typography-led section contrasting a generic theme grid with a custom layout, drawn with lines. FAQ (the website questions from `servicesFaq`) and a CTA.

### 9.7 `/operations`: "Night shift" (the whole page is dark)
- **Hero:** a full-viewport **world coverage band**. New York, London and Singapore as large live clocks with a 24h bar each. A sweeping "now" line, and the message that the hours somebody's on add up to every hour.
- **Four services:**
  - Each service is a full-width row with a large name, a description and its points.
  - Each row also has its redesigned dashboard mockup (voice / chat / ticketing / coverage) with all invented figures removed. The mockups show the *structure* of the work: queues, conversation threads, escalation paths.
- **Coverage facts:** the existing real facts (24/7, voice & chat, dedicated trained agents, enquiries & technical support) as a typographic spec table.
- FAQ (operations questions) and a CTA. The nav and footer render in their dark variants.

### 9.8 `/services`: "Two doors"
- A split screen. The left half is paper, with **Websites** and the bowl glyph; the right half is navy, with **Operations** and the stem glyph.
- Hovering widens one side (on mobile they stack).
- Each half shows a two-line summary and the list of what's included, linking to its page. Metadata is kept.

### 9.9 `/about`: "The magazine"
- **Opening:** an editorial spread with the whole mark large and cropped, the existing story copy set as a drop-cap lede, and the "Built for people who expect things to just work" headline.
- **Timeline:** the existing Founded → First product → Today, as a horizontal hairline timeline.
- **Values:** shown in a different treatment from the home page, as a 2×2 of quotations with mono tags.
- **The crew:** a typographic **roster ledger** (Name · Role · ID), set like a masthead in two columns on desktop. It uses the real roster from `team.ts`, with no photos, since none exist.
- CTA.

### 9.10 `/contact`: "The desk"
- A calm, mostly typographic page. Left: a large headline and the redesigned form (existing mailto handoff + `FeedbackSurvey`).
- Right: direct details (support@inframiq.com, LinkedIn) and the existing "what happens next" checklist.
- A small live dot shows the current IST time ("Our team is in India · 14:32 IST"). Confirmed by the user.

## 10. Assets

- **iq mark:** vectorized by hand from `public/inframiq-mark.png` into an SVG component. The PNGs remain as fallbacks.
- **Career Copilot screenshots:** captured from the public `resumebuilder.inframiq.com` with puppeteer at 2× (the method is in memory notes), cropped, exported as AVIF/WebP via `next/image`. No private or account data appears in the captures.
- **Mail Shield / Simulyn:** no real screenshots exist. The redesigned coded UIs are used, marked illustrative, and show only documented features.
- **Websites plates:** coded line-art layouts, labelled illustrative.
- **No stock photography.**

## 11. Messaging (approved by user 2026-12-07)

1. **Hero control headline:** "Products, websites, and the people who answer." The current control is "We don't describe our software. We open it." The existing variants stay in the A/B system, and this one is added as the new control.
2. **Closing headline:** "Have an idea? Let's build what comes next."
3. **Nav naming:** "Websites" and "Operations" as top-level items instead of "Services", matching how the business lines are described.

All three approved. The new hero headline becomes variant **`e`** in the `main` group, served as the default when no variant is assigned. Existing variants `a`–`d`, the `?main=` param, existing assignments and event names stay unchanged.

## 11a. Further user decisions (2026-12-07)
- **Career Copilot is now KripaX.** `resumebuilder.inframiq.com` redirects to `https://kripax.inframiq.com`, where the product is called "KripaX by Inframiq" and marked Beta. The redesign uses **KripaX, Beta**, links to kripax.inframiq.com, and takes its capability copy from the live KripaX page:
  - it pulls the phrases an ATS is likely to screen for and shows which are missing
  - every rewrite has a switch and shows the points it adds
  - it flags numbers, reasons and skills the user didn't write (these start switched off)
  - interview questions come from the posting and the résumé, including gaps
  - one-click clean PDF saved per job
  - free to start, no card needed
- The team is in India: the Contact page shows the live IST time, rendered only on the client after mount, with a stable placeholder on the server.
- **Privacy Policy** is added to the roadmap as `/privacy`, linked from the footer. Its content must reflect only the real data handling: Vercel Analytics/Speed Insights, PostHog (pageviews + listed events, `identified_only` profiles), the mailto contact handoff (no server storage), the feedback survey sent via Resend to support@inframiq.com, and the anonymous survey responses (email is optional). No invented legal claims; it's written plainly and marked with its last-updated date. Built in phase 4.
- Career Copilot gets the strongest product showcase. The three business lines are visually balanced but not identical in layout, and the products are not given equal prominence.
- The iq mark is used deliberately: it should build recognition without being decorative everywhere (limit it to the uses listed in §6.4).
- Demos, clocks and animations must actually work.
- **Homepage bar:** phase 1 delivers a finished homepage (system, nav, footer, responsive, motion, every section), and it must look exceptional **with the hero animation hidden**. The homepage reads as one continuous, art-directed piece.

## 12. Technical approach

- **Framework:** Next.js 16 App Router (read `node_modules/next/dist/docs/` before Next-specific code), React 19, Tailwind v4, and Framer Motion 12 for component motion.
- **Server first:** pages and static sections are Server Components. Client islands are limited to the hero canvas, nav, dropdown, clocks, demos, scroll-linked effects, forms and the experiment components.
- **Dependencies:**
  - Remove `animejs` if it's unused after the rebuild.
  - Add **no** new runtime dependencies; Geist comes through `next/font/google`.
- **Tokens:** defined in `globals.css` (`@theme` + CSS variables), and components use the tokens. CLAUDE.md's "use literal hex" rule is stale and will be updated along with its design-system and homepage sections.
- **Accessibility:**
  - Semantic landmarks, one `h1` per page, visible focus, and AA contrast on all text.
  - The canvas is `aria-hidden` with a text equivalent.
  - The live clocks use `aria-live="off"`, with a static readable time.
  - The dropdown follows the disclosure pattern.
- **Hydration:** the clocks and anything time-based render on the client only after mount, with a stable server placeholder.

## 13. Delivery and QA

- **Delivery phases:**
  1. Visual system, nav and footer, then the homepage. **This is the review checkpoint with the user.**
  2. Product pages.
  3. Websites, Operations and Services.
  4. About and Contact.
  5. A full QA pass.
- **Every phase:** `npm run lint` + `npm run build` clean, then puppeteer screenshots at 1440 / 1024 / 768 / 390 widths, checked for overflow, clipping, spacing and alignment.
- **Also checked:** reduced-motion rendering, keyboard navigation of the nav and dropdown, the experiment query params (`?main=b` etc.), the mailto handoff, and the feedback survey POST.

## 14. Left to the builder

Exact copy lengths within the facts above, the exact particle counts and spring constants, the breakpoint-specific crops of the mark, and the micro-interaction details within the motion rules in §7.
