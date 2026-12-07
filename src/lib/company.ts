// The words for /about: the story, vision and mission from the previous
// about page, restated in plain language with the same meaning (2026-12-07),
// and the timeline against what the site now says (KripaX live in beta; Mail
// Shield and Simulyn in development). Pure: no `@/` imports (tested by
// tests/company.test.mjs).

export const aboutHeadline = "Built for people who expect things to just work.";

export const story =
  "Inframiq builds its own software, designs websites for local businesses, and runs voice and chat support for companies around the clock. KripaX, our résumé tailor, is in public beta; Mail Shield, for email security, and Simulyn, for pricing, are in development. We hold all of it to the same standard.";

export const vision =
  "To be the partner businesses everywhere trust with their software and their customer support, for the long term.";

export const mission =
  "To build software people find useful, and to give businesses voice and chat support their customers can rely on, so the business gets simpler to run as it grows.";

export const timeline: readonly { label: "Founded" | "First product" | "Today"; event: string }[] = [
  { label: "Founded", event: "Inframiq Solutions is founded to build well-made software products." },
  { label: "First product", event: "KripaX, the résumé tailor that shows you every change, opens as a public beta." },
  {
    label: "Today",
    event: "KripaX in public beta, Mail Shield and Simulyn in development, alongside custom websites and round-the-clock support for businesses.",
  },
];

/** Roles in team.ts carry "\n" for the old two-line badge; one line here. */
export function roleLine(role: string): string {
  return role.split("\n").join(", ");
}
