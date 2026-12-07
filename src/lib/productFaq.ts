// Products FAQ and feature lists for the products in development. Moved
// from the legacy ProductCatalog; every answer restates a claim made on the
// product pages - nothing new is asserted. Pure (no @/ imports).

export interface FaqItem {
  question: string;
  answer: string;
}

export const productsFaq: readonly FaqItem[] = [
  {
    question: "What does KripaX do?",
    answer:
      "KripaX tailors your résumé to a specific job posting and shows you every change. It finds the tools, methods and phrases an ATS is likely to screen for and which ones your résumé is missing, suggests rewrites you switch on one at a time, and writes interview questions grounded in the posting and your résumé.",
  },
  {
    question: "Is KripaX available now?",
    answer:
      "Yes. KripaX is in public beta at kripax.inframiq.com and is free to start, with no card needed. It's the first Inframiq product available to the public.",
  },
  {
    question: "What does Mail Shield do?",
    answer:
      "Mail Shield integrates directly into Gmail and analyzes each email's links, attachments, and content the moment it's opened - flagging phishing, domain spoofing, and lookalike-domain attacks. It also enforces DMARC, DKIM, and SPF, and keeps an immutable audit log for compliance.",
  },
  {
    question: "Is Mail Shield available now?",
    answer:
      "Mail Shield is in development and not released yet. You can request a demo to be notified as soon as it's available, or talk to our team about your email security needs today.",
  },
  {
    question: "What does Simulyn do?",
    answer:
      "Simulyn is a pricing simulation tool for founders, finance teams, and sales leaders. It models margin, break-even, and growth scenarios in real time - for subscription, seat-based, or usage pricing - so you can see the outcome of a pricing decision before committing to it.",
  },
  {
    question: "Is Simulyn available now?",
    answer:
      "Simulyn is in development and not released yet. The pricing simulator on the Simulyn page is an interactive illustration - try dragging the seat count to see how the model responds.",
  },
  {
    question: "Which platforms does Mail Shield integrate with?",
    answer: "Mail Shield integrates natively with Gmail and Google Workspace, plus Microsoft 365.",
  },
];

export const productFeatures = {
  "mail-shield": [
      "ML-powered phishing and spoofing detection",
      "Real-time analysis of links, attachments, and content the moment an email is opened",
      "DMARC, DKIM, and SPF enforcement",
      "Immutable audit log for compliance",
      "Native integration with Gmail and Google Workspace, plus Microsoft 365",
  ],
  simulyn: [
      "Real-time pricing and revenue scenario modeling",
      "Break-even and margin analysis built in",
      "Side-by-side scenario comparison for sales and finance",
      "Shareable, exportable reports for stakeholders",
      "Works for subscription, seat-based, and usage pricing",
  ],
} as const satisfies Record<"mail-shield" | "simulyn", readonly string[]>;
