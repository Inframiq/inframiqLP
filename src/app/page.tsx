import Hero from "@/components/home/Hero";
import Statement from "@/components/home/Statement";
import Lines from "@/components/home/Lines";
import ProductsChapter from "@/components/home/ProductsChapter";
import WebsitesChapter from "@/components/home/WebsitesChapter";
import OperationsChapter from "@/components/home/OperationsChapter";
import WhyInframiq from "@/components/home/WhyInframiq";
import Closing from "@/components/home/Closing";
import BowlDivider from "@/components/brand/BowlDivider";
import SiteFooter from "@/components/footer/SiteFooter";

// The homepage as one continuous piece: the convergence (hero), the thesis,
// the three lines, one chapter per line (day to night through Operations),
// the principles (back to day), and the close.
export default function HomePage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <Hero />
      <Statement />
      <Lines />
      <div className="bg-paper pt-16" aria-hidden>
        <BowlDivider />
      </div>
      <ProductsChapter />
      <WebsitesChapter />
      <OperationsChapter />
      <WhyInframiq />
      <div className="bg-paper" aria-hidden>
        <BowlDivider />
      </div>
      <Closing />
      <SiteFooter />
    </main>
  );
}
