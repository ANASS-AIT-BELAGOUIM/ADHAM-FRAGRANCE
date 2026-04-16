"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { cn } from "@/lib/utils";

type CartButtonProps = {
  mobile?: boolean;
  onClick?: () => void;
};

export default function CartButton({ mobile = false, onClick }: CartButtonProps) {
  const { itemCount, isHydrated } = useCart();
  const count = isHydrated ? itemCount : 0;

  return (
    <Link
      href="/cart"
      onClick={onClick}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-full border border-brand-line bg-white px-4 py-3 text-sm font-semibold text-brand-ink hover:border-brand-primary hover:text-brand-primary",
        mobile && "w-full",
      )}
    >
      <ShoppingBag size={18} />
      Panier
      <span className="inline-flex min-w-6 items-center justify-center rounded-full bg-brand-primary px-2 py-1 text-xs font-bold text-white">
        {count}
      </span>
    </Link>
  );
}
