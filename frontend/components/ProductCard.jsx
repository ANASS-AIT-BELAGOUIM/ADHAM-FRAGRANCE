import { Link } from "react-router-dom";
import AddToCartButton from "@/components/AddToCartButton";
import { resolveImageUrl } from "@/lib/productApi";
import { formatPrice } from "@/lib/utils";

export default function ProductCard({ product }) {
  const imageUrl = resolveImageUrl(product.image);

  return (
    <article className="card-surface bottle-panel hover-lift sheen-on-hover group relative">
      <div className="sheen-line" />
      <div className="relative h-80 overflow-hidden product-showcase">
        <div className="absolute inset-x-6 top-5 flex items-start justify-between">
          <span className="glass-pill text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-primary">
            {product.category}
          </span>
          {product.bestSeller ? (
            <span className="rounded-full border border-brand-primary/15 bg-brand-secondary/18 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-ink">
              Best seller
            </span>
          ) : null}
        </div>

        <div className="absolute inset-0 flex items-center justify-center p-10">
          {imageUrl ? (
            <div className="relative flex h-full w-full items-center justify-center transition duration-500 group-hover:-translate-y-2">
              <img
                src={imageUrl}
                alt={product.name}
                className="relative z-10 h-60 w-full object-contain"
              />
            </div>
          ) : (
            <div className="bottle-image-frame relative flex h-56 w-44 items-center justify-center transition duration-500 group-hover:-translate-y-2">
              <div className="absolute inset-x-[18%] top-4 h-7 rounded-full bg-white/80 blur-sm" />
              <div className="absolute left-5 top-10 h-28 w-5 rounded-full bg-white/45 blur-md" />
              <div className="absolute top-[-1.8rem] h-12 w-20 rounded-t-[1.4rem] rounded-b-[0.9rem] border border-white/80 bg-gradient-to-b from-white to-brand-cream shadow-[0_14px_28px_rgba(28,22,8,0.08)]" />
              <div className="px-5 text-center">
                <p className="font-display text-4xl font-semibold text-brand-primary">
                  {product.name.split(" ")[0]}
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.34em] text-brand-ink/52">
                  {product.sizes[0].label}
                </p>
              </div>
            </div>
          )}
          <div className="product-pedestal bottom-8 w-[58%]" />
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <h3 className="font-display text-[2rem] font-semibold leading-none text-brand-ink">
              {product.name}
            </h3>
            <p className="text-sm leading-6 text-brand-ink/65">
              {product.shortDescription}
            </p>
          </div>
          <p className="shrink-0 rounded-full border border-white/55 bg-white/45 px-4 py-2 text-base font-extrabold text-brand-primary backdrop-blur-xl">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {product.notes.slice(0, 3).map((note) => (
            <span
              key={note}
              className="rounded-full border border-brand-line/75 bg-brand-cream/45 px-3 py-1 text-xs font-medium text-brand-ink/60"
            >
              {note}
            </span>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <Link to={`/product/${product.slug}`} className="button-secondary">
            Voir details
          </Link>
          <div className="sm:min-w-[11rem]">
            <AddToCartButton
              product={product}
              size={product.sizes[0].label}
              quantity={1}
              compact
            />
          </div>
        </div>
      </div>
    </article>
  );
}
