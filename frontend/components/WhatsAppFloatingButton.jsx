import { MessageCircleMore } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function WhatsAppFloatingButton() {
  return (
    <a
      href={buildWhatsAppUrl(
        "Bonjour Maison Adham, je souhaite plus d'informations sur vos parfums.",
      )}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full border border-white/45 bg-[rgba(37,211,102,0.86)] px-5 py-3 text-sm font-semibold text-white shadow-[0_20px_45px_rgba(37,211,102,0.28)] backdrop-blur-xl hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(37,211,102,0.34)]"
      aria-label="Contacter sur WhatsApp"
    >
      <MessageCircleMore size={18} />
      WhatsApp
    </a>
  );
}
