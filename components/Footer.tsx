import Link from "next/link";
import Logo from "@/components/Logo";
import { CONTACT_INFO } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-brand-line bg-brand-cream/50">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="space-y-4">
          <Logo withLink={false} />
          <p className="max-w-md text-sm leading-7 text-brand-ink/70">
            Une maison dediee aux parfums premium, avec une experience de
            commande simple, humaine et elegante.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-brand-primary">
            Navigation
          </h3>
          <div className="flex flex-col gap-3 text-sm text-brand-ink/70">
            <Link href="/">Accueil</Link>
            <Link href="/catalog">Parfums</Link>
            <Link href="/cart">Panier</Link>
            <Link href="/about">A propos</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-[0.25em] text-brand-primary">
            Contact
          </h3>
          <div className="space-y-2 text-sm text-brand-ink/70">
            <p>{CONTACT_INFO.phone}</p>
            <p>{CONTACT_INFO.email}</p>
            <p>{CONTACT_INFO.address}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
