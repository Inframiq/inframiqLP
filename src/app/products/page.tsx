import SiteFooter from "@/components/footer/SiteFooter";
import IqMark from "@/components/brand/IqMark";
import ProductIndex, { type IndexRow } from "@/components/products/ProductIndex";
import ProductPreview from "@/components/products/ProductPreview";
import FaqList from "@/components/ui/FaqList";
import Section from "@/components/ui/Section";
import { pageMetadata } from "@/lib/pageMetadata";
import { productsFaq } from "@/lib/productFaq";
import { productList } from "@/lib/site";

export const metadata = pageMetadata(
  "Products",
  "Inframiq's products - KripaX, a résumé tailor that shows you every change (in public beta), plus Mail Shield for email threat scanning and Simulyn for pricing simulation, both in development.",
  "/products",
);

// /products, "the index": the products as an editorial table with a preview
// per row, then the FAQ. Row ids (#kripax, #mail-shield, #simulyn) keep the
// anchors the old catalogue used working.

const rows: IndexRow[] = productList.map((p, i) => ({
  key: p.key,
  no: `0${i + 1}`,
  name: p.name,
  what: p.tagline,
  status: p.status,
  statusLabel: p.statusLabel,
  href: p.href,
  preview: <ProductPreview product={p.key} />,
}));

export default function ProductsPage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <Section tone="paper" className="overflow-hidden" aria-label="Products">
        <IqMark
          parts={["dot"]}
          mode="outline"
          strokeWidth={1}
          className="pointer-events-none absolute -right-[6vw] top-[calc(var(--nav-h)+8px)] h-[min(46vw,420px)] w-auto text-navy/20"
        />
        <div className="frame relative pb-16 pt-[calc(var(--nav-h)+64px)] md:pb-20 lg:pt-[calc(var(--nav-h)+96px)]">
          <h1 className="t-display-lg max-w-[16ch] text-ink">Three products. One live, two in the workshop.</h1>
          <p className="t-lede mt-6 max-w-[40ch] text-graphite">Software we design and ship ourselves.</p>
        </div>
      </Section>
      <Section tone="paper" aria-label="Product index">
        <div className="frame pb-[clamp(88px,10vw,152px)]">
          <ProductIndex rows={rows} />
        </div>
      </Section>
      <FaqList items={productsFaq} heading="About the products" id="faq-title" />
      <SiteFooter />
    </main>
  );
}
