import CTASection from "@/components/CTASection";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import SectionTitle from "@/components/SectionTitle";
import { getSiteSettings } from "@/lib/productApi";
import { useProducts } from "@/hooks/useProducts";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [heroImage, setHeroImage] = useState("");
  const { products } = useProducts();
  const featured = products.filter((product) => product.featured);
  const bestSellers = products.filter((product) => product.bestSeller);

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      try {
        const settings = await getSiteSettings();

        if (active) {
          setHeroImage(settings.heroImage || "");
        }
      } catch {
        if (active) {
          setHeroImage("");
        }
      }
    }

    loadSettings();

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <HeroSection heroImage={heroImage} />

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
