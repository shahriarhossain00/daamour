import Image from "next/image";
import MobileNavbar from "@/components/mobile/homepage/MobileNavbar";

export default function MobileHero() {
  return (
    <section className="relative aspect-[393/628] w-full overflow-hidden bg-[#07080b] text-white">
      <div className="absolute top-[8.917%] left-[-80.153%] h-[91.242%] w-[255.216%]">
        <Image
          src="/images/homepage/hero/hero-background-original.png"
          alt="d'Aamour fragrance"
          fill
          sizes="256vw"
          className="object-cover"
        />
      </div>

      <div className="absolute top-[-6.688%] left-1/2 h-[22.293%] w-[157%] -translate-x-1/2 bg-[#010101] blur-[25px]" />

      <div className="absolute inset-x-[4.071%] top-[5.096%] z-10">
        <MobileNavbar />
      </div>

      <Image
        src="/images/homepage/mobile/mobile-hero-wordmark.svg"
        alt="d'Aamour"
        width={368}
        height={64}
        loading="eager"
        className="absolute top-[16.561%] left-[3.31%] h-auto w-[93.559%]"
      />

      <div className="absolute top-[79.777%] left-1/2 z-10 flex w-[190px] -translate-x-1/2 flex-col gap-2">
        <button
          type="button"
          className="relative flex h-10 w-full cursor-pointer items-center justify-center overflow-hidden rounded-full border border-white bg-white px-5 text-sm leading-[1.35] font-medium tracking-[-0.02em] text-[#202020]"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[calc(50%-64px)] left-[calc(50%-133px)] size-18 rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12,transparent)] blur-[80px]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[calc(50%+8px)] left-[calc(50%+41px)] size-18 rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12,transparent)] blur-[80px]"
          />
          <span className="relative z-10">Explore Collection</span>
        </button>

        <button
          type="button"
          className="flex h-10 w-full cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 text-sm leading-[1.35] font-medium tracking-[-0.02em] text-white"
        >
          About Us
        </button>
      </div>
    </section>
  );
}
