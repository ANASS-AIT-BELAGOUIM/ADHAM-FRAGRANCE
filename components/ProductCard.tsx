import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group card-surface overflow-hidden">
      <div className="relative h-72 overflow-hidden bg-brand-cream">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-primary shadow">
          {product.category}
        </span>
      </div>

      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-brand-ink">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-brand-ink/65">
              {product.shortDescription}
            </p>
          </div>
          <p className="shrink-0 text-lg font-extrabold text-brand-primary">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            href={`/product/${product.slug}`}
            className="flex-1 rounded-full border border-brand-line px-4 py-3 text-center text-sm font-semibold text-brand-ink hover:border-brand-primary hover:text-brand-primary"
          >
            Voir details
          </Link>
          <div className="flex-1">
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
