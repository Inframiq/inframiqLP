import Eyebrow from "@/components/ui/Eyebrow";
import TextLink from "@/components/ui/TextLink";
import WebsitePlate from "@/components/home/WebsitePlate";
import { routes } from "@/lib/site";

// Chapter 02 - Websites. A sticky statement on the left; on the right, the
// kinds of sites we build, drawn as illustrative wireframes (labelled as
// such - not client work). Points verbatim from the current site.

const POINTS = ["Custom design, not a theme", "Booking & enquiry forms built in", "Fast, mobile-first, SEO-ready"];

export default function WebsitesChapter() {
  return (
    <section id="websites" data-nav-theme="light" className="relative scroll-mt-[var(--nav-h)] bg-paper-2" aria-labelledby="websites-title">
      <div className="frame pb-[clamp(96px,12vw,176px)] pt-[clamp(88px,10vw,152px)]">
        <div className="flex flex-col gap-5 border-b border-rule-strong/60 pb-8 md:flex-row md:items-end md:justify-between" data-reveal>
          <Eyebrow index="02" className="fade-up">
            Websites
          </Eyebrow>
          <p className="fade-up max-w-[34ch] text-[17px] leading-[1.5] text-graphite md:text-right" style={{ "--d": "80ms" } as React.CSSProperties}>
            For hotels, schools, restaurants and other local businesses.
          </p>
        </div>

        <div className="grid gap-16 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+56px)] lg:pr-8" data-reveal>
              <h2 id="websites-title" className="t-display-lg fade-up text-ink">
                Websites made for the business, not from a template.
              </h2>
              <p className="fade-up mt-6 max-w-[40ch] text-[17px] leading-[1.6] text-graphite" style={{ "--d": "80ms" } as React.CSSProperties}>
                Custom-built for each business, designed and developed by our team.
              </p>
              <ol className="mt-10 border-t border-rule-strong/60">
                {POINTS.map((p, i) => (
                  <li key={p} className="fade-up flex items-baseline gap-5 border-b border-rule-strong/60 py-5" style={{ "--d": `${140 + i * 70}ms` } as React.CSSProperties}>
                    <span className="font-mono text-[11.5px] text-mute">{`0${i + 1}`}</span>
                    <span className="text-[clamp(19px,1.6vw,24px)] font-medium tracking-[-0.02em] text-ink">{p}</span>
                  </li>
                ))}
              </ol>
              <div className="fade-up mt-10" style={{ "--d": "380ms" } as React.CSSProperties}>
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
            <p className="t-eyebrow border-t border-rule-strong/60 pt-4 text-mute">Illustrative layouts — examples of the kinds of sites we build, not client work.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
