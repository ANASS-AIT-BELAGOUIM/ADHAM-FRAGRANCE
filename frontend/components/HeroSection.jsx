import { Link } from "react-router-dom";
import defaultHeroImage from "@/src/assets/hero.png";
import { resolveImageUrl } from "@/lib/productApi";

export default function HeroSection({ heroImage }) {
  return (
    <section className="relative px-2 pb-8 pt-[8px] sm:px-4 sm:pb-12">
      <div className="relative overflow-hidden rounded-[2.75rem] sm:rounded-[3.25rem]">
        <img
          src={resolveImageUrl(heroImage) || defaultHeroImage}
          alt="Univers luxe Maison Adham"
          className="h-[82vw] min-h-[420px] max-h-[680px] w-full object-cover sm:h-[96svh] sm:min-h-[820px] sm:max-h-none"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,8,3,0.28),rgba(10,8,3,0.46))] backdrop-blur-[4px]" />
        <div className="absolute inset-0">
          <div className="container-shell flex h-full items-center justify-center py-16 text-center sm:py-24">
            <div className="mx-auto max-w-4xl">
              <div className="mx-auto flex w-fit items-center gap-3 rounded-full border border-white/22 bg-black/18 px-5 py-3 backdrop-blur-md">
                <span className="h-px w-8 bg-brand-secondary/85" />
                <p className="text-xs font-semibold uppercase tracking-[0.42em] text-white">
                  Maison Adham
                </p>
                <span className="h-px w-8 bg-brand-secondary/85" />
              </div>

              <div className="mt-6 space-y-5">
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link to="/catalog" className="button-primary min-w-[220px]">
                  Decouvrir les parfums
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-white/35 bg-white/12 px-6 py-4 text-sm font-semibold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/18"
                >
                  Demander un conseil
                </Link>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
