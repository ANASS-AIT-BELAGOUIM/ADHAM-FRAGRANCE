import { Link } from "react-router-dom";
import bottleAsset from "@/src/assets/AF.png";
import heroBgAsset from "@/src/assets/hero.png";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-brand-cream pb-16 pt-24 sm:pb-24 sm:pt-28 lg:pt-36">
      {/* Background Ambient Imagery & Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgAsset}
          alt="Luxury background texture"
          className="h-full w-full object-cover opacity-[0.16] mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/45 via-transparent to-brand-cream" />
        <div className="floating-orb -left-20 top-20 h-96 w-96 opacity-45" />
        <div className="floating-orb right-[-10rem] bottom-10 h-[30rem] w-[30rem] opacity-35" />
      </div>

      <div className="container-shell relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Premium Typography and Conversion Elements */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <span className="editorial-kicker inline-flex">
                Maison Adham
              </span>
              <h1 className="font-display text-5xl font-semibold leading-[1.08] text-brand-ink sm:text-6xl xl:text-7xl">
                L'Essence de <br />
                <span className="bg-gradient-to-r from-brand-primary via-[#EAB308] to-brand-primary bg-clip-text text-transparent">
                  l'Élégance Absolue
                </span>
              </h1>
              <p className="max-w-xl text-base leading-8 text-brand-ink/72 sm:text-lg sm:leading-9">
                Découvrez une collection de fragrances rares et d'exception. 
                Chaque création de notre maison sublime votre sillage d'une empreinte inoubliable, 
                mariant la noblesse des matières premières au raffinement absolu.
              </p>
            </div>

            {/* Premium CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/catalog"
                className="button-primary sheen-on-hover relative overflow-hidden px-8 py-4.5 text-base shadow-[0_20px_50px_rgba(210,151,9,0.28)]"
              >
                <div className="sheen-line" />
                Acheter Maintenant
              </Link>
              <Link
                to="/catalog?filter=featured"
                className="button-secondary px-8 py-4.5 text-base border-brand-line hover:border-brand-primary"
              >
                Voir la Collection
              </Link>
            </div>

            {/* Extra Trust/Premium Indicators */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-full border border-white/70 bg-white/45 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink/85 backdrop-blur-xl shadow-soft flex items-center gap-2 hover:border-brand-primary/35 hover:bg-white/60">
                <span className="text-sm">✨</span> Flacons de Prestige
              </div>
              <div className="rounded-full border border-white/70 bg-white/45 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink/85 backdrop-blur-xl shadow-soft flex items-center gap-2 hover:border-brand-primary/35 hover:bg-white/60">
                <span className="text-sm">🚚</span> Livraison à Domicile
              </div>
              <div className="rounded-full border border-white/70 bg-white/45 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-ink/85 backdrop-blur-xl shadow-soft flex items-center gap-2 hover:border-brand-primary/35 hover:bg-white/60">
                <span className="text-sm">💬</span> Support WhatsApp
              </div>
            </div>
          </div>

          {/* Right Column: 3D animated showcase pedestal and transparent perfume bottle */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="relative flex h-[28rem] w-[22rem] items-center justify-center sm:h-[32rem] sm:w-[26rem]">
              {/* Background ambient gold aura */}
              <div className="absolute inset-0 bg-gold-glow scale-110 opacity-70 blur-xl" />
              
              {/* Pedestal Shadow */}
              <div className="product-pedestal bottom-4 scale-110" />

              {/* Pedestal Structure */}
              <div className="absolute bottom-6 h-6 w-[70%] rounded-full border border-white/55 bg-gradient-to-b from-white/70 to-brand-cream/35 backdrop-blur-xl shadow-soft" />

              {/* Drifting Perfume Bottle */}
              <div className="animate-drift relative z-10 flex h-full w-full items-center justify-center p-8">
                <img
                  src={bottleAsset}
                  alt="Maison Adham signature bottle"
                  className="h-full w-full object-contain drop-shadow-[0_32px_55px_rgba(28,22,8,0.18)] transition duration-500 hover:scale-105"
                />
              </div>

              {/* Small floating accents */}
              <div className="absolute top-24 left-10 h-3 w-3 rounded-full bg-brand-primary/42 blur-[1px] animate-pulse" />
              <div className="absolute bottom-28 right-12 h-2.5 w-2.5 rounded-full bg-brand-secondary/35 blur-[1px] animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
