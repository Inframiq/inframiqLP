import { Suspense, type ReactNode } from "react";
import SiteFooter from "@/components/footer/SiteFooter";
import ContactForm, { ContactFormBase } from "@/components/contact/ContactForm";
import TeamClock from "@/components/contact/TeamClock";
import Section from "@/components/ui/Section";
import { pageMetadata } from "@/lib/pageMetadata";
import { contact, requestChecklist } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact",
  "Talk to Inframiq about your support line - coverage and staffing plans, a walkthrough with a senior team member, and a fit assessment for voice, chat, or product needs.",
  "/contact",
);

// /contact, "the desk": a calm, mostly typographic page. The request form
// on the left (mailto handoff, ?product= prefill, then the feedback survey);
// direct details, the team's local time and what happens next on the right.

function Detail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-rule pt-5">
      <p className="t-eyebrow text-mute">{label}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <Section tone="paper" aria-labelledby="contact-title">
        <div className="frame grid gap-16 pb-[clamp(88px,10vw,152px)] pt-[calc(var(--nav-h)+64px)] lg:grid-cols-12 lg:gap-6 lg:pt-[calc(var(--nav-h)+104px)]">
          <div className="lg:col-span-7" data-reveal>
            <p className="t-eyebrow fade-up text-mute">Contact</p>
            <h1 id="contact-title" className="t-display-xl fade-up mt-7 text-ink" style={{ "--d": "60ms" } as React.CSSProperties}>
              Let&rsquo;s talk.
            </h1>
            <p className="t-lede fade-up mt-6 max-w-[44ch] text-graphite" style={{ "--d": "120ms" } as React.CSSProperties}>
              Products, websites or a support line: tell us what you need and we&rsquo;ll reach out within one business day.
            </p>
            <div className="fade-up mt-12 max-w-[640px] md:mt-16" style={{ "--d": "180ms" } as React.CSSProperties}>
              <Suspense fallback={<ContactFormBase product={null} showEmailLink={false} />}>
                <ContactForm showEmailLink={false} />
              </Suspense>
            </div>
          </div>
          <aside className="space-y-10 lg:col-span-4 lg:col-start-9 lg:pt-3" aria-label="Contact details">
            <Detail label="Write to us">
              <a href={`mailto:${contact.email}`} className="text-[20px] font-medium tracking-[-0.015em] text-ink underline decoration-rule-strong underline-offset-[6px] hover:decoration-ink">
                {contact.email}
              </a>
            </Detail>
            <Detail label="LinkedIn">
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-[17px] text-ink underline decoration-rule-strong underline-offset-[6px] hover:decoration-ink">
                Inframiq Solutions
                <span aria-hidden> ↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Detail>
            <Detail label="Where we are">
              <TeamClock />
            </Detail>
            <Detail label="What happens next">
              <ul className="space-y-2.5">
                {requestChecklist.map((c) => (
                  <li key={c} className="flex items-baseline gap-3 text-[15px] text-graphite">
                    <span aria-hidden className="h-[5px] w-[5px] shrink-0 translate-y-[-2px] rounded-full bg-navy" />
                    {c}
                  </li>
                ))}
              </ul>
            </Detail>
          </aside>
        </div>
      </Section>
      <SiteFooter />
    </main>
  );
}
