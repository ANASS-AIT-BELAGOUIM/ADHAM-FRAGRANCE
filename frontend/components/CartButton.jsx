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
        "button-secondary relative h-12 w-12 px-0 !text-black hover:!text-black focus:!text-black active:!text-black",
        mobile && "w-12 rounded-[1.35rem]",
      )}
      aria-label={`Panier (${count})`}
    >
      <ShoppingBag size={18} className="shrink-0 text-black" strokeWidth={2.2} />
      <span className="absolute -right-2 -top-2 inline-flex min-w-6 items-center justify-center rounded-full bg-brand-primary px-1.5 py-1 text-[10px] font-bold leading-none text-white shadow-[0_10px_25px_rgba(210,151,9,0.24)]">
        {count}
      </span>
    </Link>
  );
}
