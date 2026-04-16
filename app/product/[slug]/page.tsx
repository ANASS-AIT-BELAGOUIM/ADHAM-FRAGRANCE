import Image from "next/image";
import { notFound } from "next/navigation";
import ProductDetailActions from "@/components/ProductDetailActions";
import ProductGrid from "@/components/ProductGrid";
import SectionTitle from "@/components/SectionTitle";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produit introuvable",
    };
  }

  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug, product.category);

  return (
    <section className="py-16 sm:py-20">
      <div className="container-shell space-y-16">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="card-surface relative min-h-[420px] overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-brand-cream px-4 py-2 text-sm font-semibold text-brand-primary">
              {product.category}
            </span>

            <div className="space-y-4">
              <h1 className="font-display text-5xl text-brand-ink sm:text-6xl">
                {product.name}
              </h1>
              <p className="text-lg leading-8 text-brand-ink/70">
                {product.longDescription}
              </p>
            </div>

            <div className="rounded-3xl border border-brand-line bg-brand-cream/50 p-6">
              <div className="flex flex-wrap gap-3">
                {product.notes.map((note) => (
                  <span
                    key={note}
                    className="rounded-full bg-white px-4 py-2 text-sm font-medium text-brand-ink/70"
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
                  className="rounded-3xl border border-brand-line bg-white p-5"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-primary">
                    {size.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold text-brand-ink">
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
