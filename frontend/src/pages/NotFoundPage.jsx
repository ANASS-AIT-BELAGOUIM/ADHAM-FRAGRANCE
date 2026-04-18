import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="page-section">
      <div className="container-shell">
        <div className="card-surface bottle-panel mx-auto max-w-4xl px-8 py-14 text-center sm:px-12">
          <p className="editorial-kicker mx-auto w-fit">404</p>
          <h1 className="mt-6 font-display text-5xl font-semibold text-brand-ink sm:text-6xl">
            Cette page s&apos;est dissipee comme une note de tete
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-brand-ink/70">
            La page que vous cherchez n&apos;existe pas ou a ete deplacee. Revenez
            vers la collection principale pour poursuivre l&apos;experience.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/" className="button-primary">
              Retour a l&apos;accueil
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
