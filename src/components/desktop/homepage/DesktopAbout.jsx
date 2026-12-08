import Image from "next/image";

const features = [
  { icon: "/icons/about/icon-long-lasting.svg", label: "Long Lasting" },
  { icon: "/icons/about/icon-inspired.svg", label: "Inspired by Nature" },
  { icon: "/icons/about/icon-refined.svg", label: "Refined Scent" },
  { icon: "/icons/about/icon-made-for-you.svg", label: "Made for You" },
];

export default function DesktopAbout() {
  return (
    <section className="w-full overflow-hidden bg-[#141521] text-white">
      <div className="relative mx-auto h-[650px] w-full max-w-[1440px]">
        <Image
          src="/images/homepage/about/about-left.png"
          alt="d'Aamour fragrance in hand"
          width={376}
          height={459}
          className="absolute top-[48.32px] left-[6.736%] h-[459.36px] w-[375.92px]"
        />

        <Image
          src="/images/homepage/about/about-right.png"
          alt="d'Aamour fragrance in nature"
          width={376}
          height={459}
          className="absolute top-[48.32px] right-[6.736%] h-[459.36px] w-[375.92px]"
        />

        <div className="absolute top-[130px] left-1/2 flex w-[386px] -translate-x-1/2 flex-col items-center gap-6 text-center">
          <div className="flex w-full flex-col gap-4">
            <h2 className="font-(family-name:--font-cormorant) text-[56px] leading-none font-medium">
              <span className="block font-normal italic">Know More About</span>

              <span className="block tracking-[-0.01em]">d’Aamour</span>
            </h2>

            <p className="text-base leading-[1.35] text-[#B9B9B9]">
              It is a long established fact that a reader will be distracted by the readable content
              of a page when looking at its layout. The point of using Lorem Ipsum is that it has a
              more.
            </p>
          </div>

          <button
            type="button"
            className="flex h-14 w-[153px] cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 text-base leading-[1.35] font-medium text-white"
          >
            Learn More
          </button>
        </div>

        <div className="absolute top-[490px] left-1/2 flex -translate-x-1/2 items-center gap-[88px]">
          {features.map((feature) => (
            <div key={feature.label} className="flex flex-col items-center gap-2">
              <Image src={feature.icon} alt="" width={80} height={80} />

              <span className="text-lg leading-[1.35] whitespace-nowrap">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
