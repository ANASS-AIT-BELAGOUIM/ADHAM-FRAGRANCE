export default function QuantitySelector({ quantity, onChange }) {
  return (
    <div className="glass-panel inline-flex items-center rounded-full p-1.5">
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-brand-primary hover:bg-white/70"
        onClick={() => onChange(Math.max(1, quantity - 1))}
        aria-label="Diminuer la quantite"
      >
        -
      </button>
      <span className="min-w-12 text-center text-sm font-semibold text-brand-ink">
        {quantity}
      </span>
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-brand-primary hover:bg-white/70"
        onClick={() => onChange(quantity + 1)}
        aria-label="Augmenter la quantite"
      >
        +
      </button>
    </div>
  );
}
