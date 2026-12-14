import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import SiteNav from "@/components/nav/SiteNav";
import PostHogProvider from "@/components/PostHogProvider";
import RevealObserver from "@/components/RevealObserver";
import { display, geistMono, text } from "@/lib/fonts";
import { team } from "@/lib/team";
import "./globals.css";

// www is the canonical host - the apex domain redirects to it at the DNS/
// Vercel level, so every URL emitted here (canonical, OG, schema, sitemap)
// needs to match or crawlers see a host mismatch between what's declared
// and what actually served the page.
const SITE_URL = "https://www.inframiq.com";
const SITE_NAME = "Inframiq";
// Kept under ~60 characters so it doesn't truncate in search results -
// the longer version used to live here, but it ran to 81 characters.
const SITE_TITLE = "Inframiq - Software & Support, Built Right";
// Kept within the ~150-160 char range search engines display before
// truncating - a longer, 216-character version used to live here.
const SITE_DESCRIPTION =
  "Inframiq deploys trained human agents for 24/7 voice, live chat, and technical support, alongside intelligent security and business software products.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s - Inframiq",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Inframiq" }],
  creator: "Inframiq",
  publisher: "Inframiq",
  category: "technology",
  // Google Search Console ownership: removing this un-verifies the site.
  verification: {
    google: "GvW55L4DpmFFMhVrNpkZPkBIUdGSJUkyQD2zsbqpFiA",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

// Every team member is surfaced here as a Person tied to the Organization
// (via founder/employee) so that a search for their name has a structured,
// crawlable signal connecting them to Inframiq - not just plain page text.
const founders = team.filter((member) => member.role.toLowerCase().includes("founder"));

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  email: "support@inframiq.com",
  sameAs: ["https://www.linkedin.com/company/inframiqsolutions"],
  founder: founders.map((member) => ({ "@type": "Person", name: member.name })),
  employee: team.map((member) => ({
    "@type": "Person",
    name: member.name,
    jobTitle: member.role.replace(/\n/g, " "),
    worksFor: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  })),
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "24/7 Voice Customer Support",
        serviceType: "BPO voice support",
        description: "Trained human agents handling inbound and outbound customer calls around the clock.",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "24/7 Live Chat Support",
        serviceType: "BPO chat support",
        description: "Human agents handling live chat and messaging support across web and app channels.",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: "Technical Support Outsourcing",
        serviceType: "Outsourced technical support",
        description: "Trained agents handling tier 1 and tier 2 technical troubleshooting for customers.",
        provider: { "@type": "Organization", name: SITE_NAME },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "SoftwareApplication",
        name: "KripaX",
        applicationCategory: "BusinessApplication",
        description:
          "Résumé tailoring for a specific job description: KripaX rewrites résumé bullets in the job's own language, shows the ATS match score as each change is accepted, flags numbers and skills the candidate didn't write, and generates interview questions from the posting and the résumé.",
        url: "https://kripax.inframiq.com",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        provider: { "@type": "Organization", name: SITE_NAME },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "SoftwareApplication",
        name: "Mail Shield",
        applicationCategory: "SecurityApplication",
        description: "Enterprise email protection that integrates with Gmail and analyzes links, attachments, and content the moment an email is opened, stopping phishing and domain-impersonation threats before they can do harm.",
        url: `${SITE_URL}/products`,
        provider: { "@type": "Organization", name: SITE_NAME },
      },
    },
    {
      "@type": "Offer",
      itemOffered: {
        "@type": "SoftwareApplication",
        name: "Simulyn",
        applicationCategory: "BusinessApplication",
        description: "Business pricing simulation software - know your numbers before you set your price.",
        url: `${SITE_URL}/products`,
        provider: { "@type": "Organization", name: SITE_NAME },
      },
    },
  ],
};

// Marks <html> as JS-capable before first paint, so the CSS reveal system
// only holds elements back when something is running to release them.
const jsFlagScript = `document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: only for the "js" class the inline script
    // adds to <html> before React hydrates.
    <html lang="en" className={`${display.variable} ${text.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlagScript }} />
      </head>
      <body className="bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* Rendered here (not per-page) so it never remounts or gets swept
            into the page-transition fade in template.tsx. */}
        <SiteNav />
        {children}
        <RevealObserver />
        <Analytics />
        <SpeedInsights />
        <PostHogProvider />
      </body>
    </html>
  );
}
