"use client";

import Image from "next/image";
import Link from "next/link";
import QuantitySelector from "@/components/QuantitySelector";
import { formatPrice } from "@/lib/utils";
import { CartItem } from "@/types/cart";

type CartItemCardProps = {
  item: CartItem;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
};

export default function CartItemCard({
  item,
  onQuantityChange,
  onRemove,
}: CartItemCardProps) {
  return (
    <article className="card-surface grid gap-6 p-5 sm:p-6 lg:grid-cols-[120px_1fr_auto]">
      <Link
        href={`/product/${item.slug}`}
        className="relative h-36 overflow-hidden rounded-3xl bg-brand-cream"
      >
        <Image src={item.image} alt={item.name} fill className="object-cover" />
      </Link>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary">
            {item.category}
          </p>
          <Link
            href={`/product/${item.slug}`}
            className="block text-2xl font-bold text-brand-ink hover:text-brand-primary"
          >
            {item.name}
          </Link>
        </div>

        <div className="grid gap-3 text-sm text-brand-ink/65 sm:grid-cols-3">
          <div className="rounded-2xl bg-brand-cream/60 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-brand-ink/45">
              Taille
            </p>
            <p className="mt-2 font-semibold text-brand-ink">{item.size}</p>
          </div>
          <div className="rounded-2xl bg-brand-cream/60 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-brand-ink/45">
              Prix unitaire
            </p>
            <p className="mt-2 font-semibold text-brand-ink">
              {formatPrice(item.unitPrice)}
            </p>
          </div>
          <div className="rounded-2xl bg-brand-cream/60 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-brand-ink/45">
              Sous-total
            </p>
            <p className="mt-2 font-semibold text-brand-primary">
              {formatPrice(item.totalPrice)}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-4 lg:items-end">
        <div className="space-y-2">
          <span className="text-sm font-semibold text-brand-ink">Quantite</span>
          <QuantitySelector quantity={item.quantity} onChange={onQuantityChange} />
        </div>

        <button
          type="button"
          onClick={onRemove}
          className="text-sm font-semibold text-red-500 hover:text-red-600"
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
