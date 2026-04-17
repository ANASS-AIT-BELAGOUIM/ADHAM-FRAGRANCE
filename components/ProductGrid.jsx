import ProductCard from "@/components/ProductCard";

export default function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <div className="card-surface bottle-panel mx-auto max-w-3xl px-8 py-12 text-center">
        <p className="editorial-kicker mx-auto w-fit">Selection introuvable</p>
        <h3 className="mt-5 font-display text-4xl font-semibold text-brand-ink">
          Aucun parfum ne correspond a votre recherche
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-brand-ink/65">
          Essayez une autre combinaison de categorie, de note ou de tri pour
          retrouver une selection plus proche de votre envie.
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
