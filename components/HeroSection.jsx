import heroImage from "@/src/assets/hero.png";

export default function HeroSection() {
  return (
    <section className="relative px-2 pb-8 pt-4 sm:px-4 sm:pb-12">
      <div className="relative overflow-hidden rounded-[2.75rem] sm:rounded-[3.25rem]">
        <img
          src={heroImage}
          alt="Univers luxe Maison Adham"
          className="h-[52vw] min-h-[220px] max-h-[320px] w-full object-cover sm:h-[62svh] sm:min-h-[520px] sm:max-h-none"
        />
        <div className="hero-overlay absolute inset-0" />
      </div>
    </section>
  );
}
