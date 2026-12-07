import Link from "next/link";
import PillarGlyph from "@/components/brand/PillarGlyph";
import StatusDot from "@/components/ui/StatusDot";
import TextLink from "@/components/ui/TextLink";
import { productList, routes } from "@/lib/site";

// What Inframiq is, in one glance: our own products first and largest, the
// services for businesses second (positioning decided 2026-12-07).

const SERVICES = [
  {
    name: "Websites",
    body: "Custom websites for hotels, schools, restaurants and other local businesses.",
    href: routes.websites,
    cta: "How we build websites",
  },
  {
    name: "Support teams",
    body: "Voice, live chat and technical support, run 24/7 by a team assigned to your business.",
    href: routes.operations,
    cta: "How support works",
  },
];

export default function Lines() {
  return (
    <section id="lines" data-nav-theme="light" className="relative scroll-mt-[var(--nav-h)] bg-paper" aria-labelledby="lines-title">
      <div className="frame">
        <h2 id="lines-title" className="sr-only">
          What we do
        </h2>
        <div className="grid border-y border-rule lg:grid-cols-12">
          <div className="py-12 md:py-14 lg:col-span-7 lg:py-16 lg:pr-14">
            <PillarGlyph line="products" className="h-[18px] w-auto text-navy" />
            <h3 className="t-display-md mt-6 text-ink">Our products</h3>
            <p className="mt-3 max-w-[40ch] text-[17px] leading-[1.6] text-graphite">Software we design and ship ourselves.</p>
            <ul className="mt-8 border-t border-rule">
              {productList.map((p) => (
                <li key={p.key} className="relative grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-rule py-5">
                  <div>
                    <Link
                      href={p.href}
                      className="font-display text-[clamp(22px,2vw,28px)] font-semibold tracking-[-0.02em] text-ink transition-colors after:absolute after:inset-0 after:content-[''] hover:text-cobalt"
                    >
                      {p.name}
                    </Link>
                    <p className="mt-1 text-[15px] leading-[1.5] text-graphite">{p.tagline}</p>
                  </div>
                  <StatusDot state={p.status} label={p.statusLabel} className="text-ink" />
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <TextLink href={routes.products} className="text-ink">
                See the products
              </TextLink>
            </div>
          </div>

          <div className="border-t border-rule py-12 md:py-14 lg:col-span-5 lg:border-l lg:border-t-0 lg:py-16 lg:pl-14">
            <h3 className="t-display-md text-ink lg:mt-[42px]">Services</h3>
            <p className="mt-3 max-w-[36ch] text-[17px] leading-[1.6] text-graphite">For businesses that need a website or a support line.</p>
            <ul className="mt-8 border-t border-rule">
              {SERVICES.map((s) => (
                <li key={s.name} className="border-b border-rule py-5">
                  <p className="font-display text-[20px] font-semibold tracking-[-0.015em] text-ink">{s.name}</p>
                  <p className="mt-1 max-w-[40ch] text-[15px] leading-[1.5] text-graphite">{s.body}</p>
                  <div className="mt-3">
                    <TextLink href={s.href} className="text-[14px] text-ink">
                      {s.cta}
                    </TextLink>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
