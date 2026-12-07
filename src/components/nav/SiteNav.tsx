"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import IqMark from "@/components/brand/IqMark";
import { buttonClass, ButtonArrow } from "@/components/ui/Button";
import ProductsMenu from "@/components/nav/ProductsMenu";
import MobileSheet from "@/components/nav/MobileSheet";
import { routes } from "@/lib/site";

// Products first (the ProductsMenu), then services as one group, then About.
// `match` lists the paths that light the link up.
export const navLinks = [
  { label: "Services", href: routes.services, match: [routes.services, routes.websites, routes.operations] },
  { label: "About", href: routes.about, match: [routes.about] },
] as const;

/** Sticky top bar: transparent at the top of the page, frosted paper once
 *  scrolled, inverted to navy over any section marked data-nav-theme="dark". */
export default function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Which section is under the bar: a thin band 32px from the top.
  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target, e.isIntersecting);
        let isDark = false;
        visible.forEach((on, el) => {
          if (on && el.getAttribute("data-nav-theme") === "dark") isDark = true;
        });
        setDark(isDark);
      },
      { rootMargin: "-32px 0px -96% 0px" },
    );
    const observeAll = () => document.querySelectorAll("[data-nav-theme]").forEach((el) => io.observe(el));
    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  const isActive = (match: readonly string[]) => match.some((m) => pathname.startsWith(m));
  const surface = dark
    ? scrolled
      ? "bg-[rgba(11,18,32,0.82)] border-white/10 backdrop-blur-md"
      : "bg-transparent border-transparent"
    : scrolled
      ? "bg-[rgba(246,247,249,0.85)] border-rule backdrop-blur-md"
      : "bg-transparent border-transparent";
  const text = dark ? "text-white" : "text-ink";
  const subtle = dark ? "text-white/70 hover:text-white" : "text-graphite hover:text-ink";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${surface}`}>
        <div className="frame flex h-[var(--nav-h)] items-center justify-between gap-6">
          <Link href={routes.home} className={`flex items-center gap-2.5 ${text}`} aria-label="Inframiq home">
            <IqMark className="h-[22px] w-auto" />
            <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">Inframiq</span>
          </Link>

          <nav aria-label="Main" className="hidden flex-1 items-center gap-1 lg:flex lg:pl-8">
            <ProductsMenu dark={dark} />
            {navLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                aria-current={isActive(l.match) ? "page" : undefined}
                className={`relative rounded-full px-3.5 py-2 text-[14.5px] transition-colors ${isActive(l.match) ? text : subtle}`}
              >
                {l.label}
                {isActive(l.match) && (
                  <span aria-hidden className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-cobalt" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <Link href={routes.contact} className={buttonClass(dark ? "ghost-light" : "ink", "h-10 px-5 text-[14px]")}>
                Talk to us
                <ButtonArrow />
              </Link>
            </span>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-label="Open menu"
              aria-expanded={sheetOpen}
              className={`flex h-11 w-11 items-center justify-center rounded-full lg:hidden ${text}`}
            >
              <span aria-hidden className="flex w-5 flex-col gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MobileSheet open={sheetOpen} onClose={() => setSheetOpen(false)} />
    </>
  );
}
