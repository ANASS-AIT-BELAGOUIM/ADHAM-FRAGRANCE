"use client";

import { useState } from "react";
import Link from "next/link";
import CartItemCard from "@/components/CartItemCard";
import CheckoutModal from "@/components/CheckoutModal";
import { useCart } from "@/components/CartProvider";
import SectionTitle from "@/components/SectionTitle";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, total, updateQuantity, removeItem, isHydrated } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const isEmpty = isHydrated && items.length === 0;

  return (
    <section className="py-16 sm:py-20">
      <div className="container-shell grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <SectionTitle
            eyebrow="Panier"
            title="Votre selection de parfums"
            description="Regroupez vos parfums preferes, ajustez les quantites et finalisez votre commande quand tout est pret."
          />

          {!isHydrated ? (
            <div className="card-surface p-8 text-sm text-brand-ink/60">
              Chargement du panier...
            </div>
          ) : null}

          {isEmpty ? (
            <div className="card-surface space-y-4 p-8">
              <h2 className="text-2xl font-bold text-brand-ink">
                Votre panier est vide
              </h2>
              <p className="text-sm leading-7 text-brand-ink/65">
                Explorez la collection et ajoutez plusieurs parfums avant de
                passer a la commande.
              </p>
              <Link
                href="/catalog"
                className="inline-flex rounded-full bg-brand-primary px-5 py-3 text-sm font-semibold text-white hover:bg-brand-secondary hover:text-brand-ink"
              >
                Explorer les parfums
              </Link>
            </div>
          ) : null}

          {items.length ? (
            <div className="space-y-5">
              {items.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onQuantityChange={(quantity) => updateQuantity(item.id, quantity)}
                  onRemove={() => removeItem(item.id)}
                />
              ))}
            </div>
          ) : null}
        </div>

        <aside className="lg:pt-16">
          <div className="card-surface sticky top-28 space-y-6 p-6 sm:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-primary">
                Resume
              </p>
              <h2 className="mt-3 font-display text-4xl text-brand-ink">
                Commande elegante et claire
              </h2>
            </div>

            <div className="space-y-4 text-sm text-brand-ink/65">
              <div className="flex items-center justify-between gap-4">
                <span>Articles</span>
                <span className="font-semibold text-brand-ink">{items.length}</span>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-brand-line pt-4">
                <span>Total general</span>
                <span className="text-2xl font-bold text-brand-primary">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <div className="rounded-3xl bg-brand-cream/60 p-5 text-sm leading-7 text-brand-ink/70">
              La commande reste sans paiement en ligne. Vos articles seront
              prepares puis confirmes via WhatsApp apres validation du
              formulaire final.
            </div>

            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              disabled={!items.length}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-primary px-6 py-4 text-sm font-semibold text-white shadow-soft hover:bg-brand-secondary hover:text-brand-ink disabled:cursor-not-allowed disabled:opacity-70"
            >
              Passer la commande
            </button>
          </div>
        </aside>
      </div>

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </section>
  );
}
