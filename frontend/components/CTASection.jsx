import { Link } from "react-router-dom";
import { CONTACT_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function CTASection() {
  return (
    <section className="page-section">
      <div className="container-shell">
        <div className="card-surface bottle-panel overflow-hidden px-6 py-10 sm:px-10 sm:py-12">
          <div className="floating-orb left-[-2rem] top-8 h-28 w-28 opacity-70" />
          <div className="floating-orb bottom-[-1rem] right-12 h-40 w-40 opacity-55" />
          <div className="grid gap-8 lg:grid-cols-[1fr_0.78fr] lg:items-center">
            <div className="space-y-4">
              <p className="editorial-kicker w-fit">Commande simplifiee</p>
              <h2 className="font-display text-4xl font-semibold text-brand-ink sm:text-5xl">
                Faites entrer votre prochain sillage dans un ecrin de verre.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-brand-ink/72">
                Finalisez votre selection depuis le panier ou contactez notre
                equipe pour un conseil olfactif personnalise.
              </p>
            </div>

            <div className="glass-panel rounded-[2rem] p-6">
              <div className="space-y-4">
                <Link to="/cart" className="button-primary w-full">
                  Voir le panier
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    "Bonjour, je souhaite obtenir des conseils pour choisir un parfum.",
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="button-secondary w-full"
                >
                  Contacter sur WhatsApp
                </a>
                <p className="text-center text-sm text-brand-ink/65">
                  {CONTACT_INFO.phone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
