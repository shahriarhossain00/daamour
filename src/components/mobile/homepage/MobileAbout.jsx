import Image from "next/image";

const features = [
  { icon: "/icons/about/icon-long-lasting.svg", label: "Long Lasting" },
  { icon: "/icons/about/icon-inspired.svg", label: "Inspired by Nature" },
  { icon: "/icons/about/icon-refined.svg", label: "Refined Scent" },
  { icon: "/icons/about/icon-made-for-you.svg", label: "Made for You" },
];

export default function MobileAbout() {
  return (
    <section className="relative h-[683px] w-full overflow-hidden bg-[#141521] text-white">
      <div className="absolute top-8 left-1/2 flex w-[324px] -translate-x-1/2 flex-col items-center gap-6">
        <div className="flex w-full flex-col items-center gap-2 text-center">
          <h2 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium">
            <span className="font-normal italic">Know More About</span>{" "}
            <span className="tracking-[-0.04em]">d’Aamour</span>
          </h2>

          <p className="w-[304px] text-sm leading-[1.35] text-[#B9B9B9]">
            It is a long established fact that a reader will be distracted by the readable content
            of a page when looking at its layout. The point of using Lorem Ipsum is that it has a
            more.
          </p>
        </div>

        <button
          type="button"
          className="flex cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 px-5 py-2 text-base leading-[1.35] font-medium"
        >
          Learn More
        </button>
      </div>

      <Image
        src="/images/homepage/about/about-left.png"
        alt="d'Aamour fragrance in hand"
        width={156}
        height={190}
        className="absolute top-[244px] left-[calc(50%-162.5px)] h-[190px] w-[155.49px]"
      />

      <Image
        src="/images/homepage/about/about-right.png"
        alt="d'Aamour fragrance in nature"
        width={156}
        height={190}
        className="absolute top-[244px] left-[calc(50%+6.94px)] h-[190px] w-[155.49px]"
      />

      <div className="absolute top-[471px] left-1/2 h-[150px] w-0 border-l border-white/10" />
      <div className="absolute top-[546px] left-1/2 w-[361px] -translate-x-1/2 border-t border-white/10" />

      <div className="absolute top-[441px] left-1/2 grid w-[361px] -translate-x-1/2 grid-cols-2 gap-y-6">
        {features.map((feature) => (
          <div key={feature.label} className="flex flex-col items-center gap-0.5">
            <Image src={feature.icon} alt="" width={72} height={72} className="size-[72px]" />
            <span className="text-sm leading-[1.35] whitespace-nowrap">{feature.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
