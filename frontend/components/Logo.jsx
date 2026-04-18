import { Link } from "react-router-dom";
import logoImage from "@/src/assets/AF.png";

export default function Logo({ withLink = true }) {
  const content = (
    <div className="flex items-center gap-3">
      <img
        src={logoImage}
        alt="Maison Adham"
        className="h-14 w-auto object-contain sm:h-16"
      />
      <span className="flex flex-col leading-none text-brand-primary">
        <span className="font-display text-sm font-bold uppercase tracking-[0.32em] drop-shadow-[0_1px_1px_rgba(28,22,8,0.16)] sm:text-base">
          ADHAM
        </span>
        <span className="mt-1 font-display text-xs font-bold uppercase tracking-[0.36em] drop-shadow-[0_1px_1px_rgba(28,22,8,0.16)] sm:text-sm">
          FRAGRANCE
        </span>
      </span>
    </div>
  );

  if (!withLink) {
    return content;
  }

  return <Link to="/">{content}</Link>;
}
