"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { Product } from "@/types/product";

type AddToCartButtonProps = {
  product: Product;
  size: string;
  quantity: number;
  compact?: boolean;
};

export default function AddToCartButton({
  product,
  size,
  quantity,
  compact = false,
}: AddToCartButtonProps) {
  const router = useRouter();
  const { addItem } = useCart();
  const [feedback, setFeedback] = useState("");

  function handleClick() {
    addItem({ product, size, quantity });
    setFeedback("Ajoute au panier");
    window.setTimeout(() => setFeedback(""), 2000);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex w-full items-center justify-center rounded-full bg-brand-primary px-6 py-4 text-sm font-semibold text-white shadow-soft hover:bg-brand-secondary hover:text-brand-ink"
      >
        <ShoppingBag className="mr-2" size={18} />
        Ajouter au panier
      </button>
      {!compact ? (
        <button
          type="button"
          onClick={() => router.push("/cart")}
          className="inline-flex items-center justify-center rounded-full border border-brand-primary/25 px-6 py-4 text-sm font-semibold text-brand-primary hover:bg-brand-primary/5"
        >
          Voir le panier
        </button>
      ) : null}
      {feedback ? (
        <p className="self-center text-sm font-semibold text-emerald-700">
          {feedback}
        </p>
      ) : null}
    </div>
  );
}
