import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { isValidPhone } from "@/lib/utils";
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

const initialForm = {
  fullName: "",
  phone: "",
  city: "",
  address: "",
};

export default function CheckoutModal({ open, onClose }) {
  const { items, total, clearCart } = useCart();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  useEffect(() => {
    if (!open) {
      document.body.classList.remove("checkout-open");
      return;
    }

    document.body.classList.add("checkout-open");

    return () => {
      document.body.classList.remove("checkout-open");
    };
  }, [open]);

  if (!open) {
    return null;
  }

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setWhatsAppUrl("");

    if (!form.fullName || !form.phone || !form.city || !form.address) {
      setError("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    if (!isValidPhone(form.phone)) {
      setError("Veuillez saisir un numero de telephone valide.");
      return;
    }

    if (!items.length) {
      setError("Votre panier est vide.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        ...form,
        items: items.map((item) => ({
          perfume: item.name,
          size: item.size,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.totalPrice,
        })),
        totalPrice: total,
      };

      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Une erreur est survenue.");
      }

      setSuccess(
        "Commande enregistree avec succes. Confirmez maintenant sur WhatsApp.",
      );
      setWhatsAppUrl(buildWhatsAppUrl(buildWhatsAppOrderMessage(payload)));
      clearCart();
      setForm(initialForm);
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Impossible d'envoyer la commande.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 py-24 sm:py-28">
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-brand-ink/72 backdrop-blur-md"
        aria-label="Fermer la fenetre"
      />

      <div className="glass-panel bottle-panel relative z-10 w-full max-w-2xl overflow-hidden rounded-[2.2rem]">
        <div className="floating-orb right-[-2rem] top-4 h-32 w-32 opacity-60" />
        <div className="relative border-b border-brand-line/70 px-5 pb-4 pt-5 sm:px-6 sm:pt-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <p className="editorial-kicker w-fit">Finalisation</p>
              <h2 className="font-display text-3xl font-semibold text-brand-ink sm:text-[2rem]">
                Passer la commande
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="button-secondary h-12 w-12 px-0 !text-black hover:!text-black focus:!text-black active:!text-black"
              style={{ color: "#000000" }}
              aria-label="Fermer"
            >
              <X
                size={20}
                className="shrink-0 text-black"
                strokeWidth={2.6}
                style={{ color: "#000000" }}
              />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 p-4 sm:p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 sm:col-span-2">
              <span className="text-sm font-semibold text-brand-ink">
                Nom complet
              </span>
              <input
                type="text"
                value={form.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
                className="input-luxury"
                placeholder="Votre nom"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-brand-ink">
                Telephone
              </span>
              <input
                type="tel"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                className="input-luxury"
                placeholder="+212..."
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-semibold text-brand-ink">Ville</span>
              <input
                type="text"
                value={form.city}
                onChange={(event) => updateField("city", event.target.value)}
                className="input-luxury"
                placeholder="Casablanca"
              />
            </label>

            <label className="space-y-2 sm:col-span-2">
              <span className="text-sm font-semibold text-brand-ink">
                Adresse
              </span>
              <input
                type="text"
                value={form.address}
                onChange={(event) => updateField("address", event.target.value)}
                className="input-luxury"
                placeholder="Quartier, rue, repere..."
              />
            </label>
          </div>

          <div className="glass-panel rounded-[1.7rem] px-4 py-3 text-sm text-brand-ink/65">
            <div className="flex items-center justify-between gap-4">
              <span>Articles</span>
              <span className="font-semibold text-brand-ink">{items.length}</span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 border-t border-brand-line/70 pt-3">
              <span>Total</span>
              <span className="font-display text-3xl font-semibold text-brand-primary">
                {total} MAD
              </span>
            </div>
          </div>

          {error ? (
            <div className="rounded-[1.4rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          ) : null}

          {success ? (
            <div className="space-y-4 rounded-[1.6rem] border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
              <p>{success}</p>
              {whatsAppUrl ? (
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button-primary bg-[#25D366] hover:bg-[#20bd59] hover:text-white"
                >
                  Confirmer sur WhatsApp
                </a>
              ) : null}
            </div>
          ) : null}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting || !items.length}
              className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Envoi en cours..." : "Valider la commande"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
