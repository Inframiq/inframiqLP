// Single source for where things live: components link through these, so a
// page that moves changes here only.
export const routes = {
  home: "/",
  products: "/products",
  websites: "/websites",
  operations: "/operations",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  /** The KripaX app itself (external). Its page on this site is kripaxPage. */
  kripax: "https://kripax.inframiq.com",
  kripaxPage: "/products/kripax",
  mailShield: "/products/mail-shield",
  simulyn: "/products/simulyn",
} as const;

export const contact = {
  email: "support@inframiq.com",
  linkedin: "https://www.linkedin.com/company/inframiqsolutions",
  legalName: "Inframiq Solutions Pvt. Ltd.",
} as const;

/** "What happens next" after a consultation request (from the current site). */
export const requestChecklist = [
  "Coverage & staffing plan",
  "Walkthrough with a senior team member",
  "Fit assessment for voice, chat, or product needs",
  "No obligation, no sales pressure",
] as const;

export type Line = "products" | "websites" | "operations";

/** The three products, as the site states them (spec §3). Each `href` is
 *  the product's page on this site; create the route before adding one. */
export const productList = [
  {
    // Formerly "Career Copilot"; renamed KripaX and in public beta (user
    // decision 2026-12-07). resumebuilder.inframiq.com redirects here.
    key: "kripax",
    name: "KripaX",
    tagline: "The résumé tailor that shows you every change.",
    status: "live" as const,
    statusLabel: "Beta",
    href: routes.kripaxPage,
    external: false,
  },
  {
    key: "mail-shield",
    name: "Mail Shield",
    tagline: "Scans links, attachments and content the moment an email is opened.",
    status: "dev" as const,
    statusLabel: "In development",
    href: routes.mailShield,
    external: false,
  },
  {
    key: "simulyn",
    name: "Simulyn",
    tagline: "A pricing simulator: know your numbers before you set your price.",
    status: "dev" as const,
    statusLabel: "In development",
    href: routes.simulyn,
    external: false,
  },
] as const;
