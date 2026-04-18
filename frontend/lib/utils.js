import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value) {
  return new Intl.NumberFormat("fr-MA", {
    style: "currency",
    currency: "MAD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPhoneNumber(phone) {
  return phone.replace(/[^\d+]/g, "");
}

export function isValidPhone(phone) {
  return /^(\+?\d{9,15})$/.test(formatPhoneNumber(phone));
}
