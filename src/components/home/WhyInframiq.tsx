import Eyebrow from "@/components/ui/Eyebrow";
import { values } from "@/lib/values";

// The four operating principles from the current site, as a plain 2x2 grid
// (one column on phones). Follows the night section via a dawn band.

export default function WhyInframiq() {
  return (
    <>
      <div aria-hidden className="dawn h-[24vh] min-h-[160px]" />
      <section id="why" data-nav-theme="light" className="relative bg-paper" aria-labelledby="why-title">
        <div className="frame pb-[clamp(72px,9vw,128px)] pt-[clamp(24px,4vw,56px)]">
          <div className="flex flex-col gap-5 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between" data-reveal>
            <Eyebrow className="fade-up">Our operating principles</Eyebrow>
            <h2 id="why-title" className="fade-up text-[17px] text-graphite" style={{ "--d": "80ms" } as React.CSSProperties}>
              Why Inframiq
            </h2>
          </div>
          <ul className="grid md:grid-cols-2">
            {values.map((v, i) => (
              <li
                key={v.tag}
                className={`border-b border-rule py-12 md:py-16 ${i % 2 === 0 ? "md:border-r md:pr-10 lg:pr-16" : "md:pl-10 lg:pl-16"}`}
                data-reveal
              >
                <p className="t-eyebrow fade-up text-mute">{v.tag}</p>
                <h3 className="t-display-md fade-up mt-5 text-balance text-ink" style={{ "--d": "60ms" } as React.CSSProperties}>
                  {v.title}
                </h3>
                <p className="fade-up mt-5 max-w-[48ch] text-[17px] leading-[1.65] text-graphite" style={{ "--d": "120ms" } as React.CSSProperties}>
                  {v.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
