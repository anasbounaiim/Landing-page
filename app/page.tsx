import { CollectionSection } from "@/components/CollectionSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { IntroSection } from "@/components/IntroSection";
import { OilBenefits } from "@/components/OilBenefits";
import { ProductGrid } from "@/components/ProductGrid";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-6 font-sans text-sage-deep md:px-8 md:py-10">
      <div className="brand-shell mx-auto max-w-[1160px] overflow-hidden rounded-[18px] bg-warm-ivory shadow-luxury">
        <Hero />
        <IntroSection />
        <OilBenefits />
        <ProductGrid />
        <CollectionSection />
        <Footer />
      </div>
    </main>
  );
}
