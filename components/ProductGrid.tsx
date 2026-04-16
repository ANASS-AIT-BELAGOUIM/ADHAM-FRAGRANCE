import ProductCard from "@/components/ProductCard";
import { Product } from "@/types/product";

type ProductGridProps = {
  products: Product[];
};

export default function ProductGrid({ products }: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="card-surface p-10 text-center">
        <p className="text-lg font-semibold text-brand-ink">
          Aucun parfum ne correspond a votre recherche.
        </p>
        <p className="mt-2 text-sm text-brand-ink/60">
          Essayez un autre mot-cle, une categorie differente ou un autre tri.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
