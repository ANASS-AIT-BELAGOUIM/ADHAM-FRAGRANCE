import Link from "next/link";
import { BRAND_NAME } from "@/lib/constants";

type LogoProps = {
  withLink?: boolean;
};

export default function Logo({ withLink = true }: LogoProps) {
  const content = (
    <div className="flex flex-col leading-none">
      <span className="font-display text-3xl text-brand-primary sm:text-4xl">
        {BRAND_NAME}
      </span>
      <span className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-ink/60">
        Parfums d'exception
      </span>
    </div>
  );

  if (!withLink) {
    return content;
  }

  return <Link href="/">{content}</Link>;
}
