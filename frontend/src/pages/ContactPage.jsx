import { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "@/components/SectionTitle";
import { CONTACT_INFO } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const initialForm = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const subject = encodeURIComponent(
      form.subject || `Message de ${form.fullName || "client Maison Adham"}`,
    );
    const body = encodeURIComponent(
      `Nom: ${form.fullName}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );

    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="page-section">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-6">
          <SectionTitle
            eyebrow="Contact"
            title="Contactez Maison Adham"
            description="Envoyez-nous un message ou passez directement par WhatsApp."
            align="center"
          />

          <div className="grid gap-4">
            <div className="card-surface bottle-panel p-5 text-sm text-brand-ink/70 sm:p-6">
              <p className="text-xs uppercase tracking-[0.26em] text-brand-primary">
                Telephone
              </p>
              <p className="mt-3 font-display text-3xl font-semibold text-brand-ink">
                {CONTACT_INFO.phone}
              </p>
            </div>
            <div className="card-surface bottle-panel p-5 text-sm text-brand-ink/70 sm:p-6">
              <p className="text-xs uppercase tracking-[0.26em] text-brand-primary">
                Email
              </p>
              <p className="mt-3 break-words text-base font-semibold text-brand-ink">
                {CONTACT_INFO.email}
              </p>
            </div>
            <div className="card-surface bottle-panel p-5 text-sm text-brand-ink/70 sm:p-6">
              <p className="text-xs uppercase tracking-[0.26em] text-brand-primary">
                Adresse
              </p>
              <p className="mt-3 text-base font-semibold text-brand-ink">
                {CONTACT_INFO.address}
              </p>
            </div>
          </div>
        </div>

        <div className="card-surface bottle-panel space-y-6 p-6 sm:p-8">
          <p className="editorial-kicker mx-auto w-fit">Formulaire</p>
          <h2 className="text-center font-display text-4xl font-semibold text-brand-ink">
            Envoyez votre message
          </h2>
          <p className="mx-auto max-w-2xl text-center text-base leading-8 text-brand-ink/70">
            En validant, votre application email s&apos;ouvre avec le message deja
            prepare pour {CONTACT_INFO.email}.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-semibold text-brand-ink">Nom</span>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(event) => updateField("fullName", event.target.value)}
                  className="input-luxury"
                  placeholder="Votre nom"
                  required
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold text-brand-ink">Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  className="input-luxury"
                  placeholder="vous@email.com"
                  required
                />
              </label>
            </div>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-brand-ink">Sujet</span>
              <input
                type="text"
                value={form.subject}
                onChange={(event) => updateField("subject", event.target.value)}
                className="input-luxury"
                placeholder="Sujet de votre message"
                required
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-brand-ink">Message</span>
              <textarea
                value={form.message}
                onChange={(event) => updateField("message", event.target.value)}
                className="input-luxury min-h-36 resize-none"
                placeholder="Ecrivez votre message..."
                required
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <button type="submit" className="button-primary w-full">
                Envoyer par email
              </button>
              <a
                href={buildWhatsAppUrl(
                  "Bonjour Maison Adham, je souhaite avoir plus d'informations sur vos parfums.",
                )}
                target="_blank"
                rel="noreferrer"
                className="button-secondary w-full"
              >
                Ouvrir WhatsApp
              </a>
            </div>

            <Link to="/cart" className="button-ghost w-full">
              Voir le panier
            </Link>
          </form>
        </div>
      </div>
    </section>
  );
}
