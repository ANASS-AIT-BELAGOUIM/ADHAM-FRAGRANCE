import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import AddToCartButton from "@/components/AddToCartButton";
import QuantitySelector from "@/components/QuantitySelector";
import { formatPrice } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function ProductDetailActions({ product }) {
  const [size, setSize] = useState(product.sizes[0].label);
  const [quantity, setQuantity] = useState(1);

  const selectedSize =
    product.sizes.find((item) => item.label === size) || product.sizes[0];

  const totalPrice = useMemo(
    () => selectedSize.price * quantity,
    [quantity, selectedSize.price],
  );

  return (
    <div className="card-surface bottle-panel space-y-6 p-6 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-brand-ink/42">
            Configuration
          </p>
          <h3 className="mt-2 font-display text-3xl font-semibold text-brand-ink">
            Composez votre flacon
          </h3>
        </div>
        <div className="rounded-full border border-white/55 bg-white/40 px-4 py-2 text-sm font-semibold text-brand-primary backdrop-blur-xl">
          {formatPrice(totalPrice)}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-brand-ink">Taille</span>
          <select
            value={size}
            onChange={(event) => setSize(event.target.value)}
            className="input-luxury"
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

      <div className="glass-panel rounded-[1.8rem] p-5">
        <p className="text-sm text-brand-ink/55">Total estime</p>
        <p className="mt-2 font-display text-4xl font-semibold text-brand-primary">
          {formatPrice(totalPrice)}
        </p>
      </div>

      <div className="space-y-4">
        <AddToCartButton
          product={product}
          size={selectedSize.label}
          quantity={quantity}
        />

        <div className="flex flex-col gap-4 sm:flex-row">
          <Link to="/cart" className="button-secondary">
            Voir le panier
          </Link>
          <a
            href={buildWhatsAppUrl(
              `Bonjour, je souhaite plus d'informations sur ${product.name} en ${selectedSize.label}.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="button-ghost"
          >
            Demander sur WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
