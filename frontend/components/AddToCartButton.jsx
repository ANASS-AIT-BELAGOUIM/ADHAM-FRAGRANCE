import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function AddToCartButton({
  product,
  size,
  quantity,
  compact = false,
}) {
  const navigate = useNavigate();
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
        className="button-primary w-full"
      >
        <ShoppingBag className="mr-2" size={18} />
        Ajouter au panier
      </button>
      {!compact ? (
        <button
          type="button"
          onClick={() => navigate("/cart")}
          className="button-ghost"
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
