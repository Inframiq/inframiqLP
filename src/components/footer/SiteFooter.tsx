import Link from "next/link";
import IqMark from "@/components/brand/IqMark";
import Button from "@/components/ui/Button";
import { contact, productList, routes } from "@/lib/site";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: routes.about },
      { label: "Contact", href: routes.contact },
    ],
  },
  {
    title: "Products",
    links: productList.map((p) => ({ label: p.name, href: p.href, external: p.external })),
  },
  {
    title: "Services",
    links: [
      { label: "Websites", href: routes.websites },
      { label: "Operations", href: routes.operations },
    ],
  },
] as const;

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer data-nav-theme="dark" className="relative overflow-hidden bg-navy-deep text-white">
      {/* Oversized hairline mark, cropped bottom-right. */}
      <IqMark
        mode="outline"
        strokeWidth={1}
        className="pointer-events-none absolute -bottom-[38%] -right-[8%] h-[150%] w-auto text-white/[0.07] sm:-bottom-[45%] sm:right-[2%] sm:h-[170%]"
      />

      <div className="frame relative">
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
          <p className="t-display-md max-w-[22ch] text-white">
            Inframiq builds products, websites and the support lines behind them.
          </p>
          <Button href={routes.contact} variant="primary" className="self-start lg:self-auto">
            Talk to us
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="t-eyebrow mb-4 text-white/55">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {"external" in l && l.external ? (
                      <a href={l.href} target="_blank" rel="noopener" className="u-link text-[15px] text-white/80 hover:text-white">
                        {l.label} <span aria-hidden className="text-white/55">↗</span>
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    ) : (
                      <Link href={l.href} className="u-link text-[15px] text-white/80 hover:text-white">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="t-eyebrow mb-4 text-white/55">Contact</p>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${contact.email}`} className="u-link text-[15px] text-white/80 hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener" className="u-link text-[15px] text-white/80 hover:text-white">
                  LinkedIn <span aria-hidden className="text-white/55">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-[13px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>
              © {year} {contact.legalName}
            </span>
            <Link href={routes.privacy} className="text-white/60 hover:text-white">
              Privacy
            </Link>
          </p>
          <Link href={routes.home} className="flex items-center gap-2 text-white/60 hover:text-white" aria-label="Inframiq home">
            <IqMark className="h-4 w-auto" />
            <span className="font-medium tracking-[-0.01em]">Inframiq</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
