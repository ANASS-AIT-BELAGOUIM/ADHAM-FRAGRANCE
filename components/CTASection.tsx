import Link from "next/link";
import { CONTACT_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function CTASection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-shell">
        <div className="overflow-hidden rounded-[2rem] bg-brand-primary px-6 py-12 text-white shadow-soft sm:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-center">
            <div className="space-y-4">
              <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-secondary">
                Commande simplifiee
              </p>
              <h2 className="font-display text-4xl sm:text-5xl">
                Commandez votre parfum en quelques instants.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-white/85">
                Remplissez le formulaire de commande ou contactez notre equipe
                directement sur WhatsApp pour une assistance immediate.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Link
                href="/cart"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-sm font-semibold text-brand-primary hover:bg-brand-secondary hover:text-brand-ink"
              >
                Voir le panier
              </Link>
              <Link
                href={buildWhatsAppUrl("Bonjour, je souhaite obtenir des conseils pour choisir un parfum.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-4 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contacter sur WhatsApp
              </Link>
              <p className="text-sm text-white/75">{CONTACT_INFO.phone}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
