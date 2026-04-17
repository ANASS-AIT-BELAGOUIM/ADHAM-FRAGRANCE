import { Link } from "react-router-dom";
import Logo from "@/components/Logo";
import { CONTACT_INFO } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="px-3 pb-6 pt-8 sm:px-5 sm:pt-10">
      <div className="container-shell">
        <div className="glass-panel rounded-[2.4rem] px-6 py-10 sm:px-8">
          <div className="grid gap-10 md:grid-cols-[1.15fr_0.8fr_0.8fr]">
            <div className="space-y-4">
              <Logo withLink={false} />
              <p className="max-w-md text-sm leading-7 text-brand-ink/70">
                Une maison dediee aux parfums premium, avec une experience de
                commande simple, humaine et elegante.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-brand-primary">
                Navigation
              </h3>
              <div className="flex flex-col gap-3 text-sm text-brand-ink/70">
                <Link to="/">Accueil</Link>
                <Link to="/catalog">Parfums</Link>
                <Link to="/cart">Panier</Link>
                <Link to="/about">A propos</Link>
                <Link to="/contact">Contact</Link>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-brand-primary">
                Contact
              </h3>
              <div className="space-y-2 text-sm text-brand-ink/70">
                <p>{CONTACT_INFO.phone}</p>
                <p>{CONTACT_INFO.email}</p>
                <p>{CONTACT_INFO.address}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
