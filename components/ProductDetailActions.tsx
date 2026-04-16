"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import AddToCartButton from "@/components/AddToCartButton";
import QuantitySelector from "@/components/QuantitySelector";
import { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type ProductDetailActionsProps = {
  product: Product;
};

export default function ProductDetailActions({
  product,
}: ProductDetailActionsProps) {
  const [size, setSize] = useState(product.sizes[0].label);
  const [quantity, setQuantity] = useState(1);

  const selectedSize =
    product.sizes.find((item) => item.label === size) || product.sizes[0];

  const totalPrice = useMemo(
    () => selectedSize.price * quantity,
    [quantity, selectedSize.price],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-brand-ink">Taille</span>
          <select
            value={size}
            onChange={(event) => setSize(event.target.value)}
            className="w-full rounded-2xl border border-brand-line bg-brand-cream/50 px-4 py-3 outline-none focus:border-brand-primary"
          >
            {product.sizes.map((item) => (
              <option key={item.label} value={item.label}>
                {item.label}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-2">
          <span className="text-sm font-semibold text-brand-ink">Quantite</span>
          <QuantitySelector quantity={quantity} onChange={setQuantity} />
        </div>
      </div>

      <div className="rounded-3xl border border-brand-line bg-brand-cream/50 p-5">
        <p className="text-sm text-brand-ink/60">Total estime</p>
        <p className="mt-2 text-3xl font-bold text-brand-primary">
          {formatPrice(totalPrice)}
        </p>
      </div>

      <div className="space-y-4">
        <AddToCartButton product={product} size={selectedSize.label} quantity={quantity} />

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/cart"
            className="inline-flex items-center justify-center rounded-full border border-brand-line bg-white px-6 py-4 text-sm font-semibold text-brand-ink hover:border-brand-primary hover:text-brand-primary"
          >
            Voir le panier
          </Link>
          <Link
            href={buildWhatsAppUrl(
              `Bonjour, je souhaite plus d'informations sur ${product.name} en ${selectedSize.label}.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-brand-primary/25 px-6 py-4 text-sm font-semibold text-brand-primary hover:bg-brand-primary/5"
          >
            Demander sur WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}
