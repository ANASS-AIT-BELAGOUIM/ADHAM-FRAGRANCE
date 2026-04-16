import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      <div className="container-shell grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-4 py-2 text-sm font-medium text-brand-ink/70 shadow-soft">
            <Sparkles size={16} className="text-brand-primary" />
            Collection signature Maison Adham
          </div>

          <div className="space-y-5">
            <h1 className="font-display text-5xl leading-tight text-brand-ink sm:text-6xl lg:text-7xl">
              L'art du parfum, avec une touche d'or.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-brand-ink/70">
              Decouvrez des creations premium pour homme, femme et mixte.
              Choisissez votre parfum, validez votre commande et confirmez en
              quelques secondes sur WhatsApp.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/catalog"
              className="inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-4 text-sm font-semibold text-white shadow-soft hover:bg-brand-secondary hover:text-brand-ink"
            >
              Explorer les parfums
              <ArrowRight className="ml-2" size={18} />
            </Link>
            <Link
              href="/cart"
              className="inline-flex items-center justify-center rounded-full border border-brand-primary/30 bg-white px-6 py-4 text-sm font-semibold text-brand-primary hover:border-brand-primary hover:bg-brand-primary/5"
            >
              Voir le panier
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="card-surface relative overflow-hidden p-8 sm:p-10">
            <div className="absolute inset-x-10 top-0 h-40 rounded-full bg-brand-secondary/30 blur-3xl" />
            <div className="relative mx-auto flex max-w-sm flex-col gap-6">
              <div className="rounded-[2rem] border border-brand-line bg-gradient-to-b from-brand-cream to-white p-8 text-center shadow-soft">
                <div className="mx-auto flex h-44 w-32 items-end justify-center rounded-[2rem] bg-gradient-to-b from-brand-secondary/70 to-brand-primary text-white shadow-card">
                  <span className="mb-5 font-display text-3xl">Adham</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-brand-cream p-4">
                  <p className="text-sm text-brand-ink/60">Livraison</p>
                  <p className="mt-2 text-lg font-bold text-brand-ink">
                    Rapide et confirmee
                  </p>
                </div>
                <div className="rounded-2xl bg-brand-cream p-4">
                  <p className="text-sm text-brand-ink/60">Commande</p>
                  <p className="mt-2 text-lg font-bold text-brand-ink">
                    Sans paiement en ligne
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
