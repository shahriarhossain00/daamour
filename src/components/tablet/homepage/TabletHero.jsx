import Image from "next/image";
import TabletNavbar from "@/components/tablet/homepage/TabletNavbar";

export default function TabletHero() {
  return (
    <section className="relative h-[519px] w-full overflow-hidden bg-white">
      <div className="absolute top-0 left-[calc(50%-491.83px)] h-[598px] w-[1046.8px]">
        <Image
          src="/images/homepage/hero/hero-background-original.png"
          alt="d'Aamour fragrance"
          fill
          sizes="1047px"
          className="object-cover"
        />

        <Image
          src="/logos/hero-wordmark.svg"
          alt="d'Aamour"
          width={1328}
          height={231}
          className="absolute top-[106px] left-[152px] h-auto w-[694.8px]"
        />
      </div>
      <div className="absolute inset-x-6 top-8 z-10">
        <TabletNavbar />
      </div>

      <div className="absolute top-[267px] left-[43px] z-10 flex flex-col items-start gap-5">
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
      <div className="absolute top-[252px] right-[23.5px] h-[156px] w-[168.5px]">
        <Image
          src="/images/homepage/hero/hero-product-preview.png"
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
