import SectionTitle from "@/components/SectionTitle";

export const metadata = {
  title: "A propos",
  description: "L'histoire et la promesse qualite de Maison Adham.",
};

export default function AboutPage() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-shell space-y-10">
        <SectionTitle
          eyebrow="Maison"
          title="Une vision du parfum inspiree par l'elegance"
          description="Maison Adham selectionne des accords nobles, des matieres premium et une experience de commande simple, sans friction."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <article className="card-surface p-6">
            <h3 className="text-xl font-bold text-brand-ink">Notre histoire</h3>
            <p className="mt-4 text-sm leading-7 text-brand-ink/70">
              Nee d'une passion pour les sillages memorables, Maison Adham
              construit une collection ou raffinement, intensite et identite se
              rejoignent.
            </p>
          </article>

          <article className="card-surface p-6">
            <h3 className="text-xl font-bold text-brand-ink">
              Notre exigence
            </h3>
            <p className="mt-4 text-sm leading-7 text-brand-ink/70">
              Chaque parfum est choisi pour sa tenue, son equilibre et sa
              capacite a laisser une impression distincte, chic et durable.
            </p>
          </article>

          <article className="card-surface p-6">
            <h3 className="text-xl font-bold text-brand-ink">
              Notre promesse
            </h3>
            <p className="mt-4 text-sm leading-7 text-brand-ink/70">
              Vous offrir une commande claire, une prise en charge rapide et un
              accompagnement humain jusqu'a la confirmation finale.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
