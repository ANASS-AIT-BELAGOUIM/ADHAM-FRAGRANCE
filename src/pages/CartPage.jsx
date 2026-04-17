import { useState } from "react";
import { Link } from "react-router-dom";
import CartItemCard from "@/components/CartItemCard";
import CheckoutModal from "@/components/CheckoutModal";
import SectionTitle from "@/components/SectionTitle";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, total, updateQuantity, removeItem, isHydrated } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const isEmpty = isHydrated && items.length === 0;

  return (
    <section className="page-section">
      <div className="container-shell grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-8">
          <SectionTitle
            eyebrow="Panier"
            title="Votre selection de parfums"
            description="Regroupez vos parfums preferes, ajustez les quantites et finalisez votre commande quand tout est pret."
          />

          {!isHydrated ? (
            <div className="card-surface px-8 py-10 text-sm text-brand-ink/60">
              Chargement du panier...
            </div>
          ) : null}

          {isEmpty ? (
            <div className="card-surface bottle-panel space-y-5 p-8">
              <p className="editorial-kicker w-fit">Panier vide</p>
              <h2 className="font-display text-4xl text-brand-ink">
                Votre selection attend encore son premier flacon
              </h2>
              <p className="max-w-xl text-sm leading-7 text-brand-ink/65">
                Explorez la collection et ajoutez plusieurs parfums avant de
                passer a la commande.
              </p>
              <Link to="/catalog" className="button-primary">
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
          <div className="card-surface bottle-panel sticky top-32 space-y-6 p-6 sm:p-8">
            <div>
              <p className="editorial-kicker w-fit">Resume</p>
              <h2 className="mt-4 font-display text-4xl text-brand-ink">
                Commande elegante et claire
              </h2>
            </div>

            <div className="space-y-4 text-sm text-brand-ink/65">
              <div className="flex items-center justify-between gap-4">
                <span>Articles</span>
                <span className="font-semibold text-brand-ink">{items.length}</span>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-brand-line/70 pt-4">
                <span>Total general</span>
                <span className="font-display text-4xl text-brand-primary">
                  {formatPrice(total)}
                </span>
              </div>
            </div>

            <div className="glass-panel rounded-[1.8rem] p-5 text-sm leading-7 text-brand-ink/70">
              La commande reste sans paiement en ligne. Vos articles seront
              prepares puis confirmes via WhatsApp apres validation du formulaire
              final.
            </div>

            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              disabled={!items.length}
              className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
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
