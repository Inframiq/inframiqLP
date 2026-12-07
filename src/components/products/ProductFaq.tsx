import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";
import { productsFaq } from "@/lib/productFaq";

// The products FAQ as an editorial two-column Q&A: no accordions, every
// answer readable at once.

export default function ProductFaq() {
  return (
    <Section tone="white" aria-labelledby="faq-title">
      <div className="frame py-[clamp(88px,10vw,152px)]">
        <div className="flex flex-col gap-5 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between">
          <Eyebrow>Questions</Eyebrow>
          <h2 id="faq-title" className="text-[17px] leading-[1.5] text-graphite md:text-right">
            About the products
          </h2>
        </div>
        <dl>
          {productsFaq.map((q) => (
            <div key={q.question} className="grid gap-3 border-b border-rule py-8 lg:grid-cols-12 lg:gap-6 lg:py-10">
              <dt className="text-[clamp(20px,1.8vw,26px)] font-medium leading-[1.25] tracking-[-0.02em] text-ink lg:col-span-5">{q.question}</dt>
              <dd className="max-w-[60ch] text-[16px] leading-[1.65] text-graphite lg:col-span-7">{q.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
