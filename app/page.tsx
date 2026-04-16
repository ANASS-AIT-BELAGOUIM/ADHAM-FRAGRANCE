import CTASection from "@/components/CTASection";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import SectionTitle from "@/components/SectionTitle";
import TestimonialCard from "@/components/TestimonialCard";
import { TESTIMONIALS } from "@/lib/constants";
import { getBestSellerProducts, getFeaturedProducts } from "@/lib/products";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const bestSellers = getBestSellerProducts();

  return (
    <>
      <HeroSection />

      <section className="py-16 sm:py-20">
        <div className="container-shell space-y-10">
          <SectionTitle
            eyebrow="Selection signature"
            title="Nos parfums mis en lumiere"
            description="Des creations choisies pour leur elegance, leur sillage et leur forte presence."
          />
          <ProductGrid products={featured} />
        </div>
      </section>

      <section className="bg-brand-cream/50 py-16 sm:py-20">
        <div className="container-shell space-y-10">
          <SectionTitle
            eyebrow="Best sellers"
            title="Les parfums preferes de nos clients"
            description="Une selection des references les plus appreciees pour leur tenue et leur raffinement."
          />
          <ProductGrid products={bestSellers} />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-shell space-y-10">
          <SectionTitle
            eyebrow="Temoignages"
            title="Une experience approuvee"
            description="Des avis inspires par la qualite des senteurs et la fluidite de notre accompagnement."
            align="center"
          />
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial) => (
              <TestimonialCard
                key={testimonial.name}
                name={testimonial.name}
                quote={testimonial.quote}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
