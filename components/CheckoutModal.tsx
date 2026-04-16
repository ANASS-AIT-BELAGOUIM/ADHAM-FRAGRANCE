"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { isValidPhone } from "@/lib/utils";
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { OrderFormData } from "@/types/order";

type CheckoutModalProps = {
  open: boolean;
  onClose: () => void;
};

type CustomerForm = {
  fullName: string;
  phone: string;
  city: string;
  address: string;
};

const initialForm: CustomerForm = {
  fullName: "",
  phone: "",
  city: "",
  address: "",
};

export default function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { items, total, clearCart } = useCart();
  const [form, setForm] = useState<CustomerForm>(initialForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  if (!open) {
    return null;
  }

  function updateField<K extends keyof CustomerForm>(
    field: K,
    value: CustomerForm[K],
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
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
      const payload: OrderFormData = {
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
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4 py-6">
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-brand-ink/45 backdrop-blur-sm"
        aria-label="Fermer la fenetre"
      />

      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-[2rem] border border-brand-line bg-white shadow-[0_32px_80px_rgba(21,22,27,0.18)]">
        <div className="relative overflow-hidden border-b border-brand-line bg-gradient-to-br from-brand-cream via-white to-brand-cream/70 px-6 py-6 sm:px-8">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-brand-secondary/20 blur-3xl" />
          <div className="relative flex items-start justify-between gap-4">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-primary">
                Finalisation
              </p>
              <h2 className="font-display text-4xl text-brand-ink">
                Passer la commande
              </h2>
              <p className="max-w-lg text-sm leading-7 text-brand-ink/65">
                Renseignez vos coordonnees pour valider rapidement votre panier.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-line bg-white text-brand-ink hover:border-brand-primary hover:text-brand-primary"
              aria-label="Fermer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm font-semibold text-brand-ink">
                  Nom complet
                </span>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(event) => updateField("fullName", event.target.value)}
                  className="w-full rounded-2xl border border-brand-line bg-brand-cream/50 px-4 py-3 outline-none focus:border-brand-primary"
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
                  className="w-full rounded-2xl border border-brand-line bg-brand-cream/50 px-4 py-3 outline-none focus:border-brand-primary"
                  placeholder="+212..."
                />
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold text-brand-ink">Ville</span>
                <input
                  type="text"
                  value={form.city}
                  onChange={(event) => updateField("city", event.target.value)}
                  className="w-full rounded-2xl border border-brand-line bg-brand-cream/50 px-4 py-3 outline-none focus:border-brand-primary"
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
                  className="w-full rounded-2xl border border-brand-line bg-brand-cream/50 px-4 py-3 outline-none focus:border-brand-primary"
                  placeholder="Quartier, rue, repere..."
                />
              </label>
            </div>

            {error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            ) : null}

            {success ? (
              <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
                <p>{success}</p>
                {whatsAppUrl ? (
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full bg-[#25D366] px-5 py-3 font-semibold text-white"
                  >
                    Confirmer sur WhatsApp
                  </a>
                ) : null}
              </div>
            ) : null}

            <div>
              <button
                type="submit"
                disabled={isSubmitting || !items.length}
                className="inline-flex w-full items-center justify-center rounded-full bg-brand-primary px-6 py-4 text-sm font-semibold text-white shadow-soft hover:bg-brand-secondary hover:text-brand-ink disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Envoi en cours..." : "Valider la commande"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
