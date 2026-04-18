import SectionTitle from "@/components/SectionTitle";

export default function AboutPage() {
  return (
    <section className="page-section">
      <div className="container-shell space-y-10">
        <SectionTitle
          eyebrow="Maison"
          title="Une vision du parfum inspiree par l'elegance"
          description="Maison Adham selectionne des accords nobles, des matieres premium et une experience de commande simple, sans friction."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <article className="card-surface bottle-panel p-6">
            <p className="editorial-kicker w-fit">Notre histoire</p>
            <p className="mt-5 text-sm leading-7 text-brand-ink/70">
              Nee d'une passion pour les sillages memorables, Maison Adham
              construit une collection ou raffinement, intensite et identite se
              rejoignent.
            </p>
          </article>

          <article className="card-surface bottle-panel p-6">
            <p className="editorial-kicker w-fit">Notre exigence</p>
            <p className="mt-5 text-sm leading-7 text-brand-ink/70">
              Chaque parfum est choisi pour sa tenue, son equilibre et sa
              capacite a laisser une impression distincte, chic et durable.
            </p>
          </article>

          <article className="card-surface bottle-panel p-6">
            <p className="editorial-kicker w-fit">Notre promesse</p>
            <p className="mt-5 text-sm leading-7 text-brand-ink/70">
              Vous offrir une commande claire, une prise en charge rapide et un
              accompagnement humain jusqu'a la confirmation finale.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
