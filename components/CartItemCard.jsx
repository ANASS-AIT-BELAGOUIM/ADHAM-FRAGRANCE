import { Link } from "react-router-dom";
import QuantitySelector from "@/components/QuantitySelector";
import { formatPrice } from "@/lib/utils";

export default function CartItemCard({ item, onQuantityChange, onRemove }) {
  return (
    <article className="card-surface bottle-panel grid gap-5 p-4 sm:p-6 lg:grid-cols-[150px_1fr_auto]">
      <Link
        to={`/product/${item.slug}`}
        className="product-showcase relative mx-auto w-full max-w-[13rem] overflow-hidden rounded-[2rem] p-4 lg:mx-0"
      >
        <div className="absolute inset-x-6 bottom-4 h-5 rounded-full bg-brand-primary/20 blur-md" />
        <img
          src={item.image}
          alt={item.name}
          className="relative z-10 mx-auto h-32 w-auto object-contain sm:h-36"
        />
      </Link>

      <div className="space-y-4">
        <div className="space-y-2 text-center lg:text-left">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary">
            {item.category}
          </p>
          <Link
            to={`/product/${item.slug}`}
            className="block font-display text-[1.8rem] font-semibold leading-none text-brand-ink hover:text-brand-primary sm:text-[2rem]"
          >
            {item.name}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-brand-ink/65 sm:grid-cols-3">
          <div className="glass-panel rounded-[1.2rem] px-3 py-3 sm:rounded-[1.4rem] sm:px-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-brand-ink/45">
              Taille
            </p>
            <p className="mt-2 text-sm font-semibold text-brand-ink sm:text-base">
              {item.size}
            </p>
          </div>
          <div className="glass-panel rounded-[1.2rem] px-3 py-3 sm:rounded-[1.4rem] sm:px-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-brand-ink/45">
              Prix
            </p>
            <p className="mt-2 text-sm font-semibold text-brand-ink sm:text-base">
              {formatPrice(item.unitPrice)}
            </p>
          </div>
          <div className="glass-panel col-span-2 rounded-[1.2rem] px-3 py-3 sm:col-span-1 sm:rounded-[1.4rem] sm:px-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-brand-ink/45">
              Total
            </p>
            <p className="mt-2 text-sm font-semibold text-brand-primary sm:text-base">
              {formatPrice(item.totalPrice)}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 lg:items-end">
        <div className="space-y-2">
          <span className="block text-center text-sm font-semibold text-brand-ink lg:text-right">
            Quantite
          </span>
          <QuantitySelector quantity={item.quantity} onChange={onQuantityChange} />
        </div>

        <button
          type="button"
          onClick={onRemove}
          className="rounded-full border border-red-200/80 bg-white/45 px-4 py-2 text-sm font-semibold text-red-500 backdrop-blur-xl hover:bg-red-50"
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
