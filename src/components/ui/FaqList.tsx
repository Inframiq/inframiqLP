import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";

// An FAQ as an editorial two-column Q&A: no accordions, every answer
// readable at once. Used by /products, /websites and /operations.

export interface FaqListItem {
  question: string;
  answer: string;
}

type Tone = "white" | "paper" | "night";

const STYLE: Record<Tone, { rule: string; q: string; a: string; heading: string }> = {
  white: { rule: "border-rule", q: "text-ink", a: "text-graphite", heading: "text-graphite" },
  paper: { rule: "border-rule", q: "text-ink", a: "text-graphite", heading: "text-graphite" },
  night: { rule: "border-white/10", q: "text-white", a: "text-white/65", heading: "text-white/65" },
};

export default function FaqList({
  items,
  heading,
  id,
  tone = "white",
}: {
  items: readonly FaqListItem[];
  heading: string;
  id: string;
  tone?: Tone;
}) {
  const s = STYLE[tone];
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="frame relative py-[clamp(88px,10vw,152px)]">
        <div className={`flex flex-col gap-5 border-b pb-8 md:flex-row md:items-end md:justify-between ${s.rule}`}>
          <Eyebrow tone={tone === "night" ? "dark" : "light"}>Questions</Eyebrow>
          <h2 id={id} className={`text-[17px] leading-[1.5] md:text-right ${s.heading}`}>
            {heading}
          </h2>
        </div>
        <dl>
          {items.map((q) => (
            <div key={q.question} className={`grid gap-3 border-b py-8 lg:grid-cols-12 lg:gap-6 lg:py-10 ${s.rule}`}>
              <dt className={`text-[clamp(20px,1.8vw,26px)] font-medium leading-[1.25] tracking-[-0.02em] lg:col-span-5 ${s.q}`}>{q.question}</dt>
              <dd className={`max-w-[60ch] text-[16px] leading-[1.65] lg:col-span-7 ${s.a}`}>{q.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
