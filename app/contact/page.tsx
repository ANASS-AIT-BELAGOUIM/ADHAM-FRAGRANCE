import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import { CONTACT_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = {
  title: "Contact",
  description: "Contactez Maison Adham pour toute question ou commande.",
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <SectionTitle
            eyebrow="Contact"
            title="Notre equipe reste a votre ecoute"
            description="Pour une question, un conseil olfactif ou une confirmation rapide, utilisez WhatsApp ou contactez-nous directement."
          />

          <div className="card-surface space-y-4 p-6 text-sm text-brand-ink/70">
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

        <div className="card-surface space-y-6 p-6 sm:p-8">
          <h2 className="font-display text-4xl text-brand-ink">
            Besoin d'un conseil rapide ?
          </h2>
          <p className="text-base leading-8 text-brand-ink/70">
            Notre recommandation : ecrivez-nous sur WhatsApp pour obtenir une
            reponse rapide sur les disponibilites, tailles et suggestions.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href={buildWhatsAppUrl(
                "Bonjour Maison Adham, je souhaite avoir plus d'informations sur vos parfums.",
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-4 text-sm font-semibold text-white hover:bg-brand-secondary hover:text-brand-ink"
            >
              Ouvrir WhatsApp
            </Link>
            <Link
              href="/cart"
              className="inline-flex items-center justify-center rounded-full border border-brand-primary/25 px-6 py-4 text-sm font-semibold text-brand-primary hover:bg-brand-primary/5"
            >
              Voir le panier
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
