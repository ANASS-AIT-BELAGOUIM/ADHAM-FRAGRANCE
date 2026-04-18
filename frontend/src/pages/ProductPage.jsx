import { Navigate, useParams } from "react-router-dom";
import ProductDetailActions from "@/components/ProductDetailActions";
import ProductGrid from "@/components/ProductGrid";
import SectionTitle from "@/components/SectionTitle";
import { resolveImageUrl } from "@/lib/productApi";
import { useProducts } from "@/hooks/useProducts";
import { formatPrice } from "@/lib/utils";

export default function ProductPage() {
  const { slug } = useParams();
  const { products, loading } = useProducts();
  const product = products.find((item) => item.slug === slug);

  if (loading) {
    return (
      <section className="page-section">
        <div className="container-shell">
          <div className="card-surface bottle-panel px-8 py-12 text-center text-brand-ink/65">
            Chargement du parfum...
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return <Navigate to="/404" replace />;
  }

  const relatedProducts = products
    .filter(
      (item) =>
        item.slug !== product.slug && item.category === product.category,
    )
    .slice(0, 3);
  const imageUrl = resolveImageUrl(product.image);

  return (
    <section className="page-section">
      <div className="container-shell space-y-16">
        <div className="grid gap-10 lg:grid-cols-[0.97fr_1.03fr]">
          <div className="card-surface bottle-panel product-showcase relative min-h-[620px] p-8 sm:p-10">
            <div className="floating-orb left-2 top-10 h-28 w-28 opacity-65" />
            <div className="absolute inset-x-6 top-6 flex items-start justify-between gap-4">
              <span className="glass-pill text-xs font-semibold uppercase tracking-[0.26em] text-brand-primary">
                {product.category}
              </span>
              <div className="rounded-[1.5rem] border border-white/75 bg-white/50 px-4 py-3 text-right text-xs text-brand-ink/60 backdrop-blur-xl">
                <p>Sillage</p>
                <p className="mt-1 font-semibold text-brand-ink/78">
                  {product.notes[0]}
                </p>
              </div>
            </div>

            <div className="relative flex h-full items-center justify-center">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="relative z-10 max-h-[30rem] w-full object-contain"
                />
              ) : (
                <div className="bottle-image-frame relative flex h-[26rem] w-[18rem] items-center justify-center">
                  <div className="absolute inset-x-[16%] top-5 h-8 rounded-full bg-white/85 blur-sm" />
                  <div className="absolute left-6 top-12 h-48 w-8 rounded-full bg-white/40 blur-md" />
                  <div className="absolute top-[-2.8rem] h-16 w-24 rounded-t-[1.8rem] rounded-b-[1rem] border border-white/80 bg-gradient-to-b from-white to-brand-cream shadow-[0_16px_32px_rgba(28,22,8,0.08)]" />
                  <div className="px-6 text-center">
                    <p className="font-display text-5xl font-semibold text-brand-primary">
                      {product.name.split(" ")[0]}
                    </p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.38em] text-brand-ink/55">
                      Maison Adham
                    </p>
                  </div>
                </div>
              )}
              <div className="product-pedestal bottom-20 w-[52%]" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="section-frame max-w-none">
              <p className="editorial-kicker w-fit">Edition parfum</p>
              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <h1 className="font-display text-5xl font-semibold text-brand-ink sm:text-6xl">
                    {product.name}
                  </h1>
                  <span className="rounded-full border border-white/55 bg-white/40 px-4 py-2 text-base font-bold text-brand-primary backdrop-blur-xl">
                    A partir de {formatPrice(product.price)}
                  </span>
                </div>
                <p className="text-lg leading-8 text-brand-ink/70">
                  {product.longDescription}
                </p>
              </div>
            </div>

            <div className="card-surface bottle-panel p-6">
              <p className="text-xs uppercase tracking-[0.24em] text-brand-ink/42">
                Notes olfactives
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {product.notes.map((note) => (
                  <span
                    key={note}
                    className="rounded-full border border-white/55 bg-white/40 px-4 py-2 text-sm font-medium text-brand-ink/70 backdrop-blur-xl"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {product.sizes.map((size) => (
                <div
                  key={size.label}
                  className="card-surface bottle-panel p-5 text-center"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
                    {size.label}
                  </p>
                  <p className="mt-2 font-display text-3xl font-semibold text-brand-ink">
                    {formatPrice(size.price)}
                  </p>
                </div>
              ))}
            </div>

            <ProductDetailActions product={product} />
          </div>
        </div>

        <div className="space-y-8">
          <SectionTitle
            eyebrow="Suggestions"
            title="Vous pourriez aussi aimer"
            description="D'autres parfums dans la meme famille olfactive pour poursuivre votre selection."
          />
          <ProductGrid products={relatedProducts} />
        </div>
      </div>
    </section>
  );
}
