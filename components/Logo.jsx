import { Link } from "react-router-dom";
import { BRAND_NAME } from "@/lib/constants";

export default function Logo({ withLink = true }) {
  const content = (
    <div className="flex items-center gap-3">
      <div className="glass-panel relative flex h-12 w-12 items-center justify-center rounded-[1.35rem]">
        <div className="absolute inset-1 rounded-[1rem] bg-gradient-to-br from-white/80 via-brand-cream/50 to-brand-secondary/20" />
        <span className="relative font-display text-2xl text-brand-primary">A</span>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-3xl text-brand-primary sm:text-4xl">
          {BRAND_NAME}
        </span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.42em] text-brand-ink/55">
          Parfums d'exception
        </span>
      </div>
    </div>
  );

  if (!withLink) {
    return content;
  }

  return <Link to="/">{content}</Link>;
}
