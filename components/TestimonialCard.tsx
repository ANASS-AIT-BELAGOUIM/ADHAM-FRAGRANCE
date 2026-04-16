type TestimonialCardProps = {
  name: string;
  quote: string;
};

export default function TestimonialCard({
  name,
  quote,
}: TestimonialCardProps) {
  return (
    <article className="card-surface h-full p-6">
      <p className="text-base leading-8 text-brand-ink/75">&ldquo;{quote}&rdquo;</p>
      <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-brand-primary">
        {name}
      </p>
    </article>
  );
}
