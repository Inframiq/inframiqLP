import Link from "next/link";
import SiteFooter from "@/components/footer/SiteFooter";
import PillarGlyph from "@/components/brand/PillarGlyph";
import { pageMetadata } from "@/lib/pageMetadata";
import { operationsServices, websitePoints } from "@/lib/services";
import { routes } from "@/lib/site";

export const metadata = pageMetadata(
  "Services",
  "Inframiq deploys trained human agents for voice and live chat customer service, 24/7 - handling customer enquiries and technical support for your business.",
  "/services",
);

// /services, "two doors": the hub for the two service lines. Paper on the
// left (Websites, the bowl), night on the right (Operations, the stem). Each
// half is one link; on wide screens with a mouse, the hovered side widens
// (CSS only, .doors in globals.css). Stacked below lg. On wide screens the
// doors start under a paper strip the height of the nav, so the bar (which
// inverts over any dark section beneath it) stays light over both halves.

const doors = [
  {
    href: routes.websites,
    line: "websites" as const,
    name: "Websites",
    summary: "Custom websites for local businesses, designed by our team rather than assembled from a theme.",
    items: websitePoints,
    cta: "See websites",
    dark: false,
  },
  {
    href: routes.operations,
    line: "operations" as const,
    name: "Operations",
    summary: "Voice, live chat and technical support, run 24/7 by dedicated teams assigned to your business.",
    items: operationsServices.map((s) => s.name),
    cta: "See operations",
    dark: true,
  },
];

export default function ServicesPage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <h1 className="sr-only">Services: websites and operations</h1>
      <div className="doors flex flex-col lg:min-h-[100svh] lg:flex-row lg:pt-[var(--nav-h)]" data-nav-theme="light">
        {doors.map((d) => (
          <Link
            key={d.href}
            href={d.href}
            data-nav-theme={d.dark ? "dark" : "light"}
            className={`group relative flex min-w-0 flex-col justify-end px-5 pb-16 pt-[calc(var(--nav-h)+56px)] outline-offset-[-6px] outline-cobalt focus-visible:outline-2 md:px-10 md:pb-20 lg:px-[clamp(32px,4vw,72px)] lg:pt-24 ${
              d.dark ? "border-b border-white/10 bg-navy-deep text-white lg:border-b-0" : "bg-paper text-ink"
            }`}
          >
            <PillarGlyph
              line={d.line}
              mode="outline"
              className={`pointer-events-none absolute right-[clamp(24px,4vw,72px)] hidden md:block top-[calc(var(--nav-h)+40px)] h-[clamp(120px,18vw,260px)] lg:top-10 w-auto ${
                d.dark ? "text-white/15" : "text-navy/20"
              }`}
            />
            <h2 className="t-display-xl relative">{d.name}</h2>
            <p className={`relative mt-6 max-w-[36ch] text-[clamp(17px,1.4vw,20px)] leading-[1.5] ${d.dark ? "text-white/70" : "text-graphite"}`}>
              {d.summary}
            </p>
            <ul className={`relative mt-10 max-w-[440px] border-t ${d.dark ? "border-white/15" : "border-rule-strong/60"}`}>
              {d.items.map((item) => (
                <li key={item} className={`border-b py-3.5 text-[15.5px] ${d.dark ? "border-white/15 text-white/80" : "border-rule-strong/60 text-ink"}`}>
                  {item}
                </li>
              ))}
            </ul>
            <span className="relative mt-10 inline-flex items-center gap-2 text-[16px] font-medium">
              {d.cta}
              <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
      <SiteFooter />
    </main>
  );
}
