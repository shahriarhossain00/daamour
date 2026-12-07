import Image from "next/image";

export default function MobileHeroSection() {
  return (
    <section className="relative h-[628px] w-full overflow-hidden bg-white">
      <div className="absolute top-[56px] left-[calc(50%-511.5px)] h-[573px] w-[1003px]">
        <Image
          src="/images/hero-background-original.png"
          alt="d'Aamour fragrance"
          fill
          sizes="1003px"
          className="object-cover"
        />
      </div>

      <div className="pointer-events-none absolute -top-[42px] left-[calc(50%-308.5px)] h-[140px] w-[617px] bg-[#010101] blur-[50px]" />

      <Image
        src="/logos/mobile-hero-wordmark.svg"
        alt="d'Aamour"
        width={368}
        height={64}
        className="absolute top-[104px] left-1/2 h-auto w-[calc(100%-25.3px)] max-w-[367.7px] -translate-x-1/2"
      />
    </section>
  );
}
