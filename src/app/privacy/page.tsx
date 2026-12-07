import SiteFooter from "@/components/footer/SiteFooter";
import Section from "@/components/ui/Section";
import { pageMetadata } from "@/lib/pageMetadata";
import { PRIVACY_UPDATED, privacySections } from "@/lib/privacy";

export const metadata = pageMetadata(
  "Privacy Policy",
  "What inframiq.com collects when you visit it, and what happens to it: analytics, the contact form, the feedback survey and hosting.",
  "/privacy",
);

// /privacy: the policy as a plain document. The text lives in
// src/lib/privacy.ts, which is tested against what the code does.

const updated = new Date(`${PRIVACY_UPDATED}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default function PrivacyPage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <Section tone="paper" aria-labelledby="privacy-title">
        <div className="frame grid gap-14 pb-[clamp(88px,10vw,152px)] pt-[calc(var(--nav-h)+64px)] lg:grid-cols-12 lg:gap-6 lg:pt-[calc(var(--nav-h)+104px)]">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+48px)]">
              <p className="t-eyebrow text-mute">Legal</p>
              <h1 id="privacy-title" className="t-display-lg mt-6 text-ink">
                Privacy Policy
              </h1>
              <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.08em] text-mute">
                Last updated <time dateTime={PRIVACY_UPDATED}>{updated}</time>
              </p>
              <nav aria-label="On this page" className="mt-10 hidden border-t border-rule pt-5 lg:block">
                <ul className="space-y-1">
                  {privacySections.map((s) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="inline-block py-1 text-[15px] text-graphite hover:text-ink">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
          <article className="max-w-[68ch] lg:col-span-7 lg:col-start-6">
            {privacySections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-[calc(var(--nav-h)+24px)] border-t border-rule py-9 first:border-t-0 first:pt-0" aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`} className="text-[clamp(20px,1.8vw,24px)] font-medium tracking-[-0.02em] text-ink">
                  {s.heading}
                </h2>
                {s.body.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-4 text-[16.5px] leading-[1.7] text-graphite">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </div>
      </Section>
      <SiteFooter />
    </main>
  );
}
