import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-1 py-10 sm:px-0 sm:py-16">
      <div className="container-shell">
        <div className="section-shell grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="glass-panel bottle-panel relative rounded-[2.8rem] px-6 py-10 sm:px-9 sm:py-12">
            <div className="floating-orb left-[-3rem] top-10 h-28 w-28 opacity-70" />
            <div className="floating-orb bottom-6 right-4 h-36 w-36 opacity-55" />
            <div className="space-y-8">
              <div className="editorial-kicker w-fit">
                <Sparkles size={15} className="text-brand-primary" />
                Collection signature Maison Adham
              </div>

              <div className="space-y-5">
                <h1 className="max-w-3xl font-display text-5xl leading-[0.98] text-brand-ink sm:text-6xl lg:text-7xl">
                  Une boutique de parfum taillée comme un flacon d'exception.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-brand-ink/70">
                  Decouvrez des creations premium presentees dans un ecrin
                  lumineux, delicat et raffine. Choisissez votre parfum, composez
                  votre panier et confirmez votre commande avec fluidite.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <Link to="/catalog" className="button-primary">
                  Explorer les parfums
                  <ArrowRight className="ml-2" size={18} />
                </Link>
                <Link to="/cart" className="button-secondary">
                  Voir le panier
                </Link>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="card-surface bottle-panel product-showcase sheen-on-hover relative min-h-[520px] px-8 py-10 sm:px-10">
              <div className="sheen-line" />
              <div className="floating-orb right-[-2rem] top-8 h-32 w-32 opacity-60" />
              <div className="mx-auto flex h-full max-w-md flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div className="rounded-full border border-white/70 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-brand-primary backdrop-blur-sm">
                    Edition Maison
                  </div>
                  <div className="rounded-[1.5rem] border border-white/70 bg-white/55 px-4 py-3 text-right text-xs text-brand-ink/60 backdrop-blur-sm">
                    <p>Verre poli</p>
                    <p className="mt-1 font-semibold text-brand-ink/75">
                      Sillage lumineux
                    </p>
                  </div>
                </div>

                <div className="animate-drift relative mx-auto flex w-full max-w-[18rem] flex-col items-center">
                  <div className="relative flex h-[22rem] w-[15rem] items-center justify-center rounded-[4.5rem] border border-white/80 bg-gradient-to-b from-white/90 via-brand-cream/72 to-brand-secondary/18 shadow-[0_32px_90px_rgba(28,22,8,0.14),inset_0_1px_0_rgba(255,255,255,0.95)]">
                    <div className="absolute inset-x-[20%] top-[1.15rem] h-10 rounded-full bg-white/80 blur-sm" />
                    <div className="absolute left-5 top-10 h-44 w-8 rounded-full bg-white/45 blur-md" />
                    <div className="absolute right-6 top-16 h-24 w-5 rounded-full bg-white/30 blur-md" />
                    <div className="absolute top-[-2.7rem] h-16 w-24 rounded-t-[1.8rem] rounded-b-[1rem] border border-white/80 bg-gradient-to-b from-white to-brand-cream shadow-[0_16px_32px_rgba(28,22,8,0.08)]" />
                    <div className="relative text-center">
                      <p className="font-display text-5xl text-brand-primary">
                        Adham
                      </p>
                      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.42em] text-brand-ink/55">
                        Essence rare
                      </p>
                    </div>
                  </div>
                  <div className="product-pedestal" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="glass-panel rounded-[1.6rem] px-5 py-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-brand-ink/42">
                      Experience
                    </p>
                    <p className="mt-2 text-lg font-bold text-brand-ink">
                      Commande fluide, presentation museale
                    </p>
                  </div>
                  <div className="glass-panel rounded-[1.6rem] px-5 py-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-brand-ink/42">
                      Confirmation
                    </p>
                    <p className="mt-2 text-lg font-bold text-brand-ink">
                      WhatsApp simple et elegant
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
