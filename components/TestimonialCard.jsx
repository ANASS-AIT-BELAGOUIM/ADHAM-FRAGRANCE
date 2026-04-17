export default function TestimonialCard({ name, quote }) {
  return (
    <article className="card-surface bottle-panel h-full p-6 sm:p-7">
      <div className="flex h-full flex-col justify-between gap-6">
        <p className="font-display text-[1.95rem] leading-[1.28] text-brand-ink/88">
          &ldquo;{quote}&rdquo;
        </p>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-primary">
            {name}
          </p>
          <span className="h-px flex-1 bg-gradient-to-r from-brand-line to-transparent" />
        </div>
      </div>
    </article>
  );
}
