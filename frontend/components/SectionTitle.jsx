import { cn } from "@/lib/utils";

export default function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
}) {
  return (
    <div
      className={cn(
        "section-frame max-w-3xl space-y-4",
        align === "center" && "mx-auto text-center",
      )}
    >
      {eyebrow ? <p className="editorial-kicker">{eyebrow}</p> : null}
      <div className="space-y-3">
        <h2 className="font-display text-4xl font-semibold leading-tight text-brand-ink sm:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-2xl text-base leading-8 text-brand-ink/68">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
