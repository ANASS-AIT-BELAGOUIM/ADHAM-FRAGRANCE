import Link from "next/link";
import { MessageCircleMore } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function WhatsAppFloatingButton() {
  return (
    <Link
      href={buildWhatsAppUrl("Bonjour Maison Adham, je souhaite plus d'informations sur vos parfums.")}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-soft hover:scale-[1.02]"
      aria-label="Contacter sur WhatsApp"
    >
      <MessageCircleMore size={18} />
      WhatsApp
    </Link>
  );
}
