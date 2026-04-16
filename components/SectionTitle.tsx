type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionTitleProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl space-y-3 ${alignment}`}>
      {eyebrow ? (
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand-primary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-4xl text-brand-ink sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-8 text-brand-ink/70">{description}</p>
      ) : null}
    </div>
  );
}
