import Eyebrow from "@/components/ui/Eyebrow";
import TextLink from "@/components/ui/TextLink";
import CoverageBand from "@/components/home/CoverageBand";
import { routes } from "@/lib/site";

// Chapter 03 - Operations. The page goes from day to night here: a dusk band
// fades paper into navy, and the chapter is about who is on when your
// customers call - at any hour. Service facts verbatim from the current site.

const SERVICES = [
  {
    name: "Voice support",
    body: "Real people answering real calls. Trained agents handle inbound and outbound voice for your business, 24/7, in your brand's voice.",
    points: ["Inbound customer enquiries", "Outbound follow-up & retention", "Call escalation & handoff"],
  },
  {
    name: "Live chat support",
    body: "Human agents on chat and messaging, not a bot script. Fast, accurate responses across your website and support channels.",
    points: ["Website & in-app live chat", "Order & account enquiries", "Multi-channel messaging support"],
  },
  {
    name: "Technical support",
    body: "Trained agents who can actually troubleshoot, walking customers through issues instead of routing every ticket upward.",
    points: ["Tier 1 & tier 2 troubleshooting", "Product & account issue resolution", "Structured ticket escalation"],
  },
  {
    name: "24/7 dedicated teams",
    body: "A consistent team of agents assigned to your business, not a shared, rotating pool, covering every timezone your customers are in.",
    points: ["Dedicated, trained agent teams", "Round-the-clock coverage", "Direct oversight, not a call-center queue"],
  },
];

export default function OperationsChapter() {
  return (
    <>
      <div aria-hidden className="dusk h-[30vh] min-h-[200px]" />
      <section id="operations" data-nav-theme="dark" className="relative scroll-mt-[var(--nav-h)] bg-navy-deep text-white" aria-labelledby="ops-title">
        <div aria-hidden className="night-grid pointer-events-none absolute inset-0" />
        <div className="frame relative pb-[clamp(96px,12vw,176px)] pt-[clamp(40px,6vw,96px)]">
          <div className="flex flex-col gap-5 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between" data-reveal>
            <Eyebrow index="03" tone="dark" className="fade-up">
              Operations
            </Eyebrow>
            <p className="fade-up max-w-[30ch] text-[17px] leading-[1.5] text-white/55 md:text-right" style={{ "--d": "80ms" } as React.CSSProperties}>
              Voice, live chat and technical support.
            </p>
          </div>

          <div className="grid gap-8 pt-14 md:pt-20 lg:grid-cols-12" data-reveal>
            <h2 id="ops-title" className="t-display-lg fade-up text-white lg:col-span-7">
              Someone&rsquo;s on. In every timezone.
            </h2>
            <p className="t-lede fade-up max-w-[42ch] text-white/65 lg:col-span-5 lg:self-end" style={{ "--d": "100ms" } as React.CSSProperties}>
              Real people on voice, live chat and technical support: a dedicated team assigned to your business, around the clock.
            </p>
          </div>

          <div className="mt-16 md:mt-24" data-reveal>
            <div className="fade-up">
              <CoverageBand />
            </div>
          </div>

          <ul className="ops-index relative mt-[clamp(80px,9vw,140px)] border-t border-white/10">
            {SERVICES.map((s, i) => (
              <li key={s.name} className="grid gap-4 border-b border-white/10 py-9 md:grid-cols-12 md:gap-6 md:py-11" data-reveal>
                <span className="fade-up font-mono text-[11.5px] text-white/40 md:col-span-1 md:pt-3">{`0${i + 1}`}</span>
                <h3 className="t-display-md fade-up text-white md:col-span-4" style={{ "--d": "60ms" } as React.CSSProperties}>
                  {s.name}
                </h3>
                <p className="fade-up max-w-[46ch] text-[16px] leading-[1.6] text-white/65 md:col-span-4 md:pt-1.5" style={{ "--d": "120ms" } as React.CSSProperties}>
                  {s.body}
                </p>
                <ul className="fade-up space-y-1.5 md:col-span-3 md:pt-2" style={{ "--d": "180ms" } as React.CSSProperties}>
                  {s.points.map((p) => (
                    <li key={p} className="font-mono text-[11.5px] uppercase leading-[1.5] tracking-[0.06em] text-white/45">
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <TextLink href={routes.operations} className="text-white">
              See how operations work
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
