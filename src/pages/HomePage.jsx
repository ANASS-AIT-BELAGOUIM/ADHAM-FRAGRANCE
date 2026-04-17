import CTASection from "@/components/CTASection";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import SectionTitle from "@/components/SectionTitle";
import { getBestSellerProducts, getFeaturedProducts } from "@/lib/products";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const bestSellers = getBestSellerProducts();

  return (
    <>
      <HeroSection />

      <section className="page-section">
        <div className="container-shell space-y-10">
          <SectionTitle
            eyebrow="Selection signature"
            title="Nos parfums signatures"
            description="Une selection epuree de creations elegantes et memorables."
            align="center"
          />
          <ProductGrid products={featured} />
        </div>
      </section>

      <section className="page-section">
        <div className="container-shell space-y-10">
          <SectionTitle
            eyebrow="Best sellers"
            title="Les plus demandes"
            description="Les parfums preferes de nos clients, presentes au centre de l'experience."
            align="center"
          />
          <ProductGrid products={bestSellers} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
