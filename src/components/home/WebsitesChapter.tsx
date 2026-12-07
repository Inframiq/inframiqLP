import TextLink from "@/components/ui/TextLink";
import WebsitePlate from "@/components/home/WebsitePlate";
import { routes } from "@/lib/site";
import { websitePoints } from "@/lib/services";

// Chapter 02 - Websites. A sticky statement on the left; on the right, the
// kinds of sites we build, drawn as illustrative wireframes (labelled as
// such - not client work). Points come from src/lib/services.ts.

export default function WebsitesChapter() {
  return (
    <section id="websites" data-nav-theme="light" className="relative scroll-mt-[var(--nav-h)] bg-paper-2" aria-labelledby="websites-title">
      <div className="frame pb-[clamp(96px,12vw,176px)] pt-[clamp(88px,10vw,152px)]">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+56px)] lg:pr-8" data-reveal>
              <h2 id="websites-title" className="t-display-lg text-ink">
                Websites built around the business.
              </h2>
              <p className="mt-6 max-w-[40ch] text-[17px] leading-[1.6] text-graphite">
                Custom-built for hotels, schools, restaurants and other local businesses, designed and developed by our team.
              </p>
              <ul className="mt-10 border-t border-rule-strong/60">
                {websitePoints.map((p) => (
                  <li key={p} className="flex items-baseline gap-4 border-b border-rule-strong/60 py-5">
                    <span aria-hidden className="h-[5px] w-[5px] shrink-0 translate-y-[-4px] rounded-full bg-navy" />
                    <span className="text-[clamp(19px,1.6vw,24px)] font-medium tracking-[-0.02em] text-ink">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <TextLink href={routes.websites} className="text-ink">
                  How we build websites
                </TextLink>
              </div>
            </div>
          </div>

          <div className="space-y-20 md:space-y-28 lg:col-span-7 lg:pl-6">
            <WebsitePlate kind="hotel" />
            <WebsitePlate kind="school" flip />
            <WebsitePlate kind="restaurant" />
            <p className="t-note border-t border-rule-strong/60 pt-4 text-mute">Illustrative layouts: examples of the kinds of sites we build, not client work.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
