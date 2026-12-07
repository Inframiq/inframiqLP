// The two service lines, Websites and Operations, as data. The copy is
// verbatim from the site's existing pages (spec §3): no figures beyond
// "24/7" and "tier 1 / tier 2". The homepage chapters, /websites,
// /operations and /services all read from here, so the copy can't drift.
// Pure: no `@/` imports (tested by tests/services.test.mjs).

export interface FaqItem {
  question: string;
  answer: string;
}

// ---- Websites -------------------------------------------------------------

export type WebsiteKind = "hotel" | "school" | "restaurant";

export const websitePoints = [
  "Custom design, not a theme",
  "Booking & enquiry forms built in",
  "Fast, mobile-first, SEO-ready",
] as const;

/** `point` is the index in `websitePoints` that matters most to this kind. */
export const websiteKinds: readonly { kind: WebsiteKind; name: string; line: string; point: number }[] = [
  { kind: "hotel", name: "Hotels", line: "A custom site for a hotel, with booking and enquiry forms built in.", point: 1 },
  {
    kind: "school",
    name: "Schools",
    line: "A custom site for a school, fast and mobile-first, so parents can find what they need.",
    point: 2,
  },
  {
    kind: "restaurant",
    name: "Restaurants",
    line: "A custom site for a restaurant, mobile-first and SEO-ready, so it's found when people search.",
    point: 2,
  },
];

export const websitesFaq: readonly FaqItem[] = [
  {
    question: "What kinds of websites does Inframiq build?",
    answer: "Custom websites for hotels, schools, restaurants and other local businesses, designed and developed by our team.",
  },
  {
    question: "Do you use templates or themes?",
    answer:
      "No. Each site is designed for the business, not assembled from a theme, with booking and enquiry forms built in where they're needed, and built fast, mobile-first and SEO-ready.",
  },
];

// ---- Operations -----------------------------------------------------------

export interface OpsService {
  key: "voice" | "chat" | "tech" | "team";
  name: string;
  body: string;
  points: readonly string[];
}

export const operationsServices: readonly OpsService[] = [
  {
    key: "voice",
    name: "Voice support",
    body: "Real people answering real calls. Trained agents handle inbound and outbound voice for your business, 24/7, in your brand's voice.",
    points: ["Inbound customer enquiries", "Outbound follow-up & retention", "Call escalation & handoff"],
  },
  {
    key: "chat",
    name: "Live chat support",
    body: "Human agents on chat and messaging, not a bot script. Fast, accurate responses across your website and support channels.",
    points: ["Website & in-app live chat", "Order & account enquiries", "Multi-channel messaging support"],
  },
  {
    key: "tech",
    name: "Technical support",
    body: "Trained agents who can actually troubleshoot, walking customers through issues instead of routing every ticket upward.",
    points: ["Tier 1 & tier 2 troubleshooting", "Product & account issue resolution", "Structured ticket escalation"],
  },
  {
    key: "team",
    name: "24/7 dedicated teams",
    body: "A consistent team of agents assigned to your business, not a shared, rotating pool, covering every timezone your customers are in.",
    points: ["Dedicated, trained agent teams", "Round-the-clock coverage", "Direct oversight, not a call-center queue"],
  },
];

export const coverageFacts: readonly { label: string; value: string }[] = [
  { label: "Coverage", value: "24 hours a day, every day" },
  { label: "Channels", value: "Voice & live chat" },
  { label: "Agents", value: "Trained, dedicated to your account" },
  { label: "Handles", value: "Enquiries & technical support" },
];

export const operationsFaq: readonly FaqItem[] = [
  {
    question: "What support services does Inframiq offer?",
    answer:
      "Inframiq provides 24/7 voice support, live chat support, technical support (tier 1 and tier 2), and dedicated round-the-clock agent teams.",
  },
  {
    question: "Are Inframiq's support agents real people?",
    answer:
      "Yes. Every call and chat is handled by a trained human agent, not a bot or an automated script. Agents are dedicated to your account, so customers get a consistent team instead of a different stranger every time.",
  },
  {
    question: "How quickly will Inframiq respond to a request?",
    answer: "We'll reach out within one business day to talk through your support needs - no obligation, no sales pressure.",
  },
  {
    question: "Does Inframiq offer 24/7 coverage?",
    answer:
      "Yes - Inframiq staffs dedicated agent teams around the clock, covering every timezone your customers are in, across voice, chat, and technical support.",
  },
];
