import { Link } from "react-router-dom";
import QuantitySelector from "@/components/QuantitySelector";
import { formatPrice } from "@/lib/utils";

export default function CartItemCard({
  item,
  onQuantityChange,
  onRemove,
}) {
  return (
    <article className="card-surface bottle-panel grid gap-6 p-5 sm:p-6 lg:grid-cols-[150px_1fr_auto]">
      <Link
        to={`/product/${item.slug}`}
        className="product-showcase relative overflow-hidden rounded-[2rem] p-4"
      >
        <div className="absolute inset-x-6 bottom-4 h-5 rounded-full bg-brand-primary/20 blur-md" />
        <img
          src={item.image}
          alt={item.name}
          className="relative z-10 mx-auto h-36 w-auto object-contain"
        />
      </Link>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary">
            {item.category}
          </p>
          <Link
            to={`/product/${item.slug}`}
            className="block text-2xl font-bold text-brand-ink hover:text-brand-primary"
          >
            {item.name}
          </Link>
        </div>

        <div className="grid gap-3 text-sm text-brand-ink/65 sm:grid-cols-3">
          <div className="glass-panel rounded-[1.4rem] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-brand-ink/45">
              Taille
            </p>
            <p className="mt-2 font-semibold text-brand-ink">{item.size}</p>
          </div>
          <div className="glass-panel rounded-[1.4rem] px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-brand-ink/45">
              Prix unitaire
            </p>
            <p className="mt-2 font-semibold text-brand-ink">
              {formatPrice(item.unitPrice)}
            </p>
          </div>
          <div className="glass-panel rounded-[1.4rem] px-4 py-3">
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
          className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-500 hover:bg-red-100"
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
