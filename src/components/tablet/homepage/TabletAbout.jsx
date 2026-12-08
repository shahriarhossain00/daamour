import Image from "next/image";

const features = [
  { icon: "/icons/about/icon-long-lasting.svg", label: "Long Lasting" },
  { icon: "/icons/about/icon-inspired.svg", label: "Inspired by Nature" },
  { icon: "/icons/about/icon-refined.svg", label: "Refined Scent" },
  { icon: "/icons/about/icon-made-for-you.svg", label: "Made for You" },
];

export default function TabletAbout() {
  return (
    <section className="relative h-[547px] w-full overflow-hidden bg-[#141521] text-white">
      <Image
        src="/images/homepage/about/about-left.png"
        alt="d'Aamour fragrance in hand"
        width={240}
        height={293}
        className="absolute top-[48.32px] left-0 h-[292.68px] w-[239.52px]"
      />

      <Image
        src="/images/homepage/about/about-right.png"
        alt="d'Aamour fragrance in nature"
        width={240}
        height={293}
        className="absolute top-[48.32px] left-[calc(75%-55px)] h-[292.68px] w-[239.52px]"
      />

      <div className="absolute top-[105px] left-1/2 flex w-[386px] -translate-x-1/2 flex-col items-center gap-6">
        <div className="flex w-full flex-col items-center gap-2 text-center">
          <h2 className="font-(family-name:--font-cormorant) text-[40px] leading-none font-medium">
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
          className="flex cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-base leading-[1.35] font-medium"
        >
          Learn More
        </button>
      </div>

      <div className="absolute top-[389px] left-1/2 flex -translate-x-1/2 items-center gap-14">
        {features.map((feature) => (
          <div key={feature.label} className="flex flex-col items-center gap-2">
            <Image src={feature.icon} alt="" width={80} height={80} />
            <span className="text-base leading-[1.35] whitespace-nowrap">{feature.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
