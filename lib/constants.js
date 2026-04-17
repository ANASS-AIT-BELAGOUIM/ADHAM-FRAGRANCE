export const BRAND_NAME = "Maison Adham";
export const SITE_URL = "https://adham-fragrance.example";
export const SITE_DESCRIPTION =
  "Maison Adham propose des parfums premium avec commande simple et confirmation via WhatsApp.";

export const CONTACT_INFO = {
  phone: "+212 6 00 00 00 00",
  email: "contact@maisonadham.com",
  address: "Casablanca, Maroc",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "212600000000",
};

export const CATEGORIES = ["Tous", "Homme", "Femme", "Mixte"];

export const SORT_OPTIONS = [
  { value: "popularity-desc", label: "Popularite" },
  { value: "price-asc", label: "Prix croissant" },
  { value: "price-desc", label: "Prix decroissant" },
  { value: "name-asc", label: "Nom A-Z" },
];

export const TESTIMONIALS = [
  {
    name: "Ines R.",
    quote:
      "Une experience elegante du debut a la confirmation WhatsApp. Le parfum tient toute la journee.",
  },
  {
    name: "Yassine M.",
    quote:
      "Le service est rapide, clair et les senteurs sont vraiment haut de gamme.",
  },
  {
    name: "Salma A.",
    quote:
      "J'ai adore la simplicite de commande et le packaging premium de Maison Adham.",
  },
];
