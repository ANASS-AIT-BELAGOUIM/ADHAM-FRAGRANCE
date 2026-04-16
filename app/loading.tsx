export default function Loading() {
  return (
    <div className="container-shell flex min-h-[60vh] items-center justify-center py-20">
      <div className="card-surface flex items-center gap-4 px-6 py-5">
        <div className="h-4 w-4 animate-pulse rounded-full bg-brand-primary" />
        <p className="text-sm font-semibold text-brand-ink">
          Chargement de l'experience parfum...
        </p>
      </div>
    </div>
  );
}
