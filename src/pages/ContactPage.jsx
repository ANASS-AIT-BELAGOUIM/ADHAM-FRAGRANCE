import { Link } from "react-router-dom";
import SectionTitle from "@/components/SectionTitle";
import { CONTACT_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function ContactPage() {
  return (
    <section className="page-section">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <SectionTitle
            eyebrow="Contact"
            title="Notre equipe reste a votre ecoute"
            description="Pour une question, un conseil olfactif ou une confirmation rapide, utilisez WhatsApp ou contactez-nous directement."
          />

          <div className="card-surface bottle-panel space-y-4 p-6 text-sm text-brand-ink/70">
            <p>
              <span className="font-semibold text-brand-ink">Telephone :</span>{" "}
              {CONTACT_INFO.phone}
            </p>
            <p>
              <span className="font-semibold text-brand-ink">Email :</span>{" "}
              {CONTACT_INFO.email}
            </p>
            <p>
              <span className="font-semibold text-brand-ink">Adresse :</span>{" "}
              {CONTACT_INFO.address}
            </p>
          </div>
        </div>

        <div className="card-surface bottle-panel space-y-6 p-6 sm:p-8">
          <p className="editorial-kicker w-fit">Conseil rapide</p>
          <h2 className="font-display text-4xl text-brand-ink">
            Entrez en contact comme dans une boutique privee
          </h2>
          <p className="text-base leading-8 text-brand-ink/70">
            Notre recommandation : ecrivez-nous sur WhatsApp pour obtenir une
            reponse rapide sur les disponibilites, tailles et suggestions.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={buildWhatsAppUrl(
                "Bonjour Maison Adham, je souhaite avoir plus d'informations sur vos parfums.",
              )}
              target="_blank"
              rel="noreferrer"
              className="button-primary"
            >
              Ouvrir WhatsApp
            </a>
            <Link to="/cart" className="button-secondary">
              Voir le panier
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
