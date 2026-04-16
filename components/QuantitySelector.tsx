"use client";

type QuantitySelectorProps = {
  quantity: number;
  onChange: (value: number) => void;
};

export default function QuantitySelector({
  quantity,
  onChange,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center rounded-full border border-brand-line bg-brand-cream/70 p-1">
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-brand-primary hover:bg-white"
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
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-brand-primary hover:bg-white"
        onClick={() => onChange(quantity + 1)}
        aria-label="Augmenter la quantite"
      >
        +
      </button>
    </div>
  );
}
