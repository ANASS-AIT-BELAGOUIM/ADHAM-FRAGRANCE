import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { cn } from "@/lib/utils";

export default function CartButton({ mobile = false, onClick }) {
  const { itemCount, isHydrated } = useCart();
  const count = isHydrated ? itemCount : 0;

  return (
    <Link
      to="/cart"
      onClick={onClick}
      className={cn(
        "button-secondary relative gap-3 px-5 py-3",
        mobile && "w-full justify-between rounded-[1.35rem]",
      )}
    >
      <span className="inline-flex items-center gap-2">
        <ShoppingBag size={18} />
        Panier
      </span>
      <span className="inline-flex min-w-7 items-center justify-center rounded-full bg-brand-primary px-2.5 py-1 text-xs font-bold text-white shadow-[0_10px_25px_rgba(210,151,9,0.24)]">
        {count}
      </span>
    </Link>
  );
}
