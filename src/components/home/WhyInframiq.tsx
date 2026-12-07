import { values } from "@/lib/values";

// The four operating principles from the current site, as a plain 2x2 grid
// (one column on phones). Follows the night section via a dawn band.

export default function WhyInframiq() {
  return (
    <>
      <div aria-hidden className="dawn h-[24vh] min-h-[160px]" />
      <section id="why" data-nav-theme="light" className="relative bg-paper" aria-labelledby="why-title">
        <div className="frame pb-[clamp(72px,9vw,128px)] pt-[clamp(24px,4vw,56px)]">
          <h2 id="why-title" className="t-display-lg pb-10 text-ink md:pb-14">
            How we work
          </h2>
          <ul className="grid border-t border-rule md:grid-cols-2">
            {values.map((v, i) => (
              <li
                key={v.tag}
                className={`border-b border-rule py-12 md:py-16 ${i % 2 === 0 ? "md:border-r md:pr-10 lg:pr-16" : "md:pl-10 lg:pl-16"}`}
              >
                <h3 className="t-display-md text-balance text-ink">
                  {v.title}
                </h3>
                <p className="mt-5 max-w-[48ch] text-[17px] leading-[1.65] text-graphite">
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
