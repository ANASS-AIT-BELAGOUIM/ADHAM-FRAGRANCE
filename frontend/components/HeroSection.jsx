import heroImageAsset from "@/src/assets/AF.png";

export default function HeroSection() {
  return (
    <section className="relative px-0 pb-3 pt-24 sm:pt-28 lg:px-96 lg:pb-5 xl:px-[34rem] 2xl:px-[42rem]">
      <div className="relative overflow-hidden">
        <img
          src={heroImageAsset}
          alt="Univers luxe Maison Adham"
          className="h-[78vw] min-h-[420px] max-h-[640px] w-full object-cover sm:h-[78svh] sm:min-h-[680px] sm:max-h-none"
        />
      </div>
    </section>
  );
}
