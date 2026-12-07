// The privacy policy for inframiq.com, as data. Every statement describes
// what the code does (read 2026-12-07): layout.tsx (Vercel Analytics, Speed
// Insights), src/lib/posthog.ts + PostHogProvider (PostHog), the mailto
// contact form (src/lib/mailTemplates.ts), and FeedbackSurvey ->
// /api/feedback (Resend). When any of those change, change this too and
// bump PRIVACY_UPDATED. No legal claims beyond that. Pure: tested by
// tests/privacy.test.mjs.

export const PRIVACY_UPDATED = "2026-12-07";

export interface PolicySection {
  id: string;
  heading: string;
  body: readonly string[];
}

export const privacySections: readonly PolicySection[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    body: [
      "This website is run by Inframiq Solutions Pvt. Ltd. (\"Inframiq\", \"we\"). This page explains, in plain terms, what information the site collects when you visit it, and what happens to it.",
    ],
  },
  {
    id: "scope",
    heading: "What this covers",
    body: [
      "This policy covers inframiq.com only. KripaX runs on its own site, kripax.inframiq.com, and is covered by the information given there.",
    ],
  },
  {
    id: "analytics",
    heading: "Analytics",
    body: [
      "We use Vercel Web Analytics and Vercel Speed Insights to count page visits and to measure how quickly pages load. They report aggregate figures to us.",
      "We also use PostHog to understand how the site is used. It records the pages you view (including the page address), clicks and other interactions with the page, and a few named events: which headline or button version you were shown or clicked, which product cards you viewed, hovered or clicked, and whether you were shown, skipped or submitted the feedback survey. It does not record what you type into form fields.",
      "PostHog stores a random identifier in a cookie and in your browser's local storage, so that visits from the same browser can be counted together. We don't link this identifier to your name or email address.",
    ],
  },
  {
    id: "contact-form",
    heading: "The contact form",
    body: [
      "The contact form does not send anything to us or store anything on our side. When you press send, it opens your own email app with your message filled in; nothing reaches us unless you send that email yourself. Emails you send us arrive at support@inframiq.com.",
    ],
  },
  {
    id: "feedback-survey",
    heading: "The feedback survey",
    body: [
      "After you use the contact form, you may be shown a short, optional survey. If you submit it, your answers are emailed to support@inframiq.com through Resend, an email delivery service, together with the email address you entered in the contact form (so we can reply) and the product you asked about, if any.",
      "You can skip the survey; nothing is sent if you do.",
    ],
  },
  {
    id: "hosting",
    heading: "Hosting",
    body: [
      "The site is hosted on Vercel. Like any web host, Vercel processes the technical information your browser sends when it loads a page, such as your IP address, in order to serve the site to you.",
    ],
  },
  {
    id: "contact",
    heading: "Questions",
    body: [
      "If you have a question about this policy or about information you have sent us, email support@inframiq.com.",
    ],
  },
];
