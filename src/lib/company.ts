// The company's own words for /about: the story, vision and mission verbatim
// from the previous about page, and the timeline restated against what the
// site now says (KripaX live in beta; Mail Shield and Simulyn in
// development). Pure: no `@/` imports (tested by tests/company.test.mjs).

export const aboutHeadline = "Built for people who expect things to just work.";

export const story =
  "Inframiq engineers intelligent software with uncompromising precision - from enterprise-grade security infrastructure to the refined, everyday tools businesses and individuals rely on. Different products. One exacting standard.";

export const vision =
  "To become a globally trusted technology and business operations partner, empowering organizations through innovative digital products, intelligent customer support, and reliable operational excellence that drives long-term business growth.";

export const mission =
  "Our mission is to build innovative digital products while helping businesses deliver exceptional customer experiences through reliable voice and chat support solutions. We partner with organizations to simplify operations, enhance customer satisfaction, and enable sustainable growth through technology, skilled professionals, and operational excellence.";

export const timeline: readonly { label: "Founded" | "First product" | "Today"; event: string }[] = [
  { label: "Founded", event: "Inframiq established with a focus on building intelligent, well-engineered products." },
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
