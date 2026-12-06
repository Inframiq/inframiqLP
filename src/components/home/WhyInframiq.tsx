import Eyebrow from "@/components/ui/Eyebrow";
import { values } from "@/lib/values";

// The four operating principles from the current site, set large, one per
// row, alternating sides. Follows the night section via a dawn band.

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
          <ol>
            {values.map((v, i) => {
              const right = i % 2 === 1;
              return (
                <li key={v.tag} className="grid gap-6 border-b border-rule py-14 md:py-20 lg:grid-cols-12" data-reveal>
                  <div className={`lg:col-span-7 ${right ? "lg:col-start-6 lg:text-right" : ""}`}>
                    <p className={`t-eyebrow fade-up flex items-center gap-3 text-mute ${right ? "lg:justify-end" : ""}`}>
                      <span className="text-ink">{`0${i + 1}`}</span>
                      <span aria-hidden className="h-px w-6 bg-rule-strong" />
                      {v.tag}
                    </p>
                    <h3 className="t-display-lg fade-up mt-6 text-balance text-ink" style={{ "--d": "60ms" } as React.CSSProperties}>
                      {v.title}
                    </h3>
                  </div>
                  <p
                    className={`fade-up max-w-[52ch] text-[17px] leading-[1.65] text-graphite md:text-[18px] lg:col-span-4 lg:row-start-1 lg:self-end ${right ? "lg:col-start-1" : "lg:col-start-9"}`}
                    style={{ "--d": "140ms" } as React.CSSProperties}
                  >
                    {v.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
