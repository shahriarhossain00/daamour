import Image from "next/image";
import ResponsiveNavbar from "@/components/responsive/layout/ResponsiveNavbar";

export default function ResponsiveHeroSection() {
  return (
    <section className="relative aspect-[768/519] w-full overflow-hidden bg-[#07080b]">
      <div className="absolute top-0 left-[-14.04%] h-[115.222%] w-[136.298%]">
        <Image
          src="/images/hero-background-original.png"
          alt="d'Aamour fragrance"
          fill
          sizes="137vw"
          className="object-cover"
        />
      </div>

      <Image
        src="/logos/hero-wordmark.svg"
        alt="d'Aamour"
        width={1328}
        height={231}
        loading="eager"
        className="absolute top-[20.362%] left-[5.741%] h-auto w-[90.467%]"
      />

      <div className="absolute inset-x-[3.125%] top-[6.166%] z-10">
        <ResponsiveNavbar />
      </div>

      <div className="absolute top-[51.445%] left-[5.599%] z-10 flex flex-col items-start gap-5">
        <p className="w-[277px] text-sm leading-[normal] font-normal text-white">
          The production process identifies and controls biological, chemical, and physical
          <br />
          food-safety hazards.
        </p>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="relative isolate flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-[50px] border border-white bg-white px-6 py-3 text-base leading-[1.35] font-medium tracking-[-0.02em] whitespace-nowrap text-[#202020]"
          >
            <span className="relative z-10">Explore Collection</span>

            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[calc(50%-64px)] left-[calc(50%-133px)] size-18 rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12,transparent)] blur-[80px]"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[calc(50%+8px)] left-[calc(50%+41px)] size-18 rounded-full bg-[radial-gradient(80%_80%_at_50%_50%,#0B0D12,transparent)] blur-[80px]"
            />
          </button>

          <button
            type="button"
            className="flex cursor-pointer items-center justify-center rounded-[50px] border border-white/30 bg-white/10 px-6 py-3 text-base leading-[1.35] font-medium tracking-[-0.02em] whitespace-nowrap text-white"
          >
            About Us
          </button>
        </div>
      </div>

      <div className="absolute top-[48.555%] right-[3.063%] z-10 h-[156px] w-[168.5px]">
        <Image
          src="/images/hero-product-preview.png"
          alt="Perfume product preview"
          width={94}
          height={156}
          className="absolute top-0 left-0 h-[156px] w-[93.6px] rounded-[93.6px] object-cover"
        />

        <div className="absolute top-[26px] left-[64.9px] isolate flex items-center">
          <button
            type="button"
            aria-label="View product details"
            className="relative z-10 flex size-[25px] shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/30 p-[2.5px]"
          >
            <Image src="/icons/play-icon.svg" alt="" width={20} height={20} />
          </button>

          <div className="-ml-[6.2px] flex shrink-0 items-center justify-center rounded-[62.4px] bg-white px-[10px] py-[30.6px]">
            <p className="w-[64.9px] text-center text-[10px] leading-[normal] font-normal text-[#202020]">
              Product Details Wil Go there...
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
