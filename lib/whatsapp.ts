import { CONTACT_INFO } from "@/lib/constants";
import { OrderFormData } from "@/types/order";

export function buildWhatsAppOrderMessage(order: OrderFormData) {
  const items = order.items
    .map(
      (item, index) =>
        `${index + 1}. ${item.perfume} | ${item.size} | Qté: ${item.quantity} | ${item.totalPrice} MAD`,
    )
    .join("\n");

  return [
    "Bonjour Maison Adham,",
    "",
    "Je confirme ma commande :",
    `Nom : ${order.fullName}`,
    `Telephone : ${order.phone}`,
    `Ville : ${order.city}`,
    "",
    "Parfums :",
    items,
    "",
    `Total : ${order.totalPrice} MAD`,
  ].join("\n");
}

export function buildWhatsAppUrl(message?: string, customNumber?: string) {
  const number = customNumber || CONTACT_INFO.whatsappNumber;
  const base = `https://wa.me/${number}`;

  if (!message) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(message)}`;
}
