import PillarGlyph from "@/components/brand/PillarGlyph";
import TextLink from "@/components/ui/TextLink";
import { routes, type Line } from "@/lib/site";

// The three lines of work as a triptych. Each column's left edge carries its
// hero stream onward as a vertical rule in the stream's texture (dots /
// parallel hairlines / signal); on hover it starts to travel and the other
// columns recede. Stacked bands on mobile, texture along the top edge.

const LINES: { line: Line; name: string; body: string; href: string; cta: string }[] = [
  {
    line: "products",
    name: "Products",
    body: "Software we design and ship ourselves. KripaX is live in beta; Mail Shield and Simulyn are in development.",
    href: routes.products,
    cta: "See the products",
  },
  {
    line: "websites",
    name: "Websites",
    body: "Custom websites for hotels, schools, restaurants and other local businesses, designed by our team rather than assembled from a theme.",
    href: routes.websites,
    cta: "How we build websites",
  },
  {
    line: "operations",
    name: "Operations",
    body: "Voice, live chat and technical support, run 24/7 by dedicated teams assigned to your business.",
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
        <ul className="lines grid border-y border-rule lg:grid-cols-3">
          {LINES.map((l) => (
            <li key={l.line} className="lines-col group relative pb-12 pt-10 md:pb-14 md:pt-12 lg:min-h-[440px] lg:pl-8 lg:pr-10 lg:pt-10 xl:pl-10">
              <span aria-hidden className={`lines-stream lines-stream-${l.line}`} />
              <div className="lines-text flex h-full flex-col">
                <div className="flex items-center gap-3 text-mute">
                  <PillarGlyph line={l.line} className="h-[18px] w-auto text-navy" />
                </div>
                <h3 className="t-display-md mt-8 text-ink lg:mt-16">{l.name}</h3>
                <p className="mt-4 max-w-[34ch] text-[16px] leading-[1.6] text-graphite md:text-[17px]">{l.body}</p>
                <div className="mt-8 lg:mt-auto lg:pt-10">
                  <TextLink href={l.href} className="text-ink">
                    {l.cta}
                  </TextLink>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
