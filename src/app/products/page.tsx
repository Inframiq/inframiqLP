import type { Metadata } from "next";
import SiteFooter from "@/components/footer/SiteFooter";
import ProductCatalog from "@/components/products/ProductCatalog";

const TITLE = "Products";
const DESCRIPTION =
  "Inframiq's products - KripaX, a résumé tailor that shows you every change (in public beta), plus Mail Shield for email threat scanning and Simulyn for pricing simulation, both in development.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/products" },
  openGraph: {
    title: `${TITLE} - Inframiq`,
    description: DESCRIPTION,
    url: "/products",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} - Inframiq`,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <ProductCatalog />
      <SiteFooter />
    </main>
  );
}
