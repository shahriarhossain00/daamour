import Image from "next/image";

const features = [
  { icon: "/icons/about/icon-long-lasting.svg", label: "Long Lasting" },
  { icon: "/icons/about/icon-inspired.svg", label: "Inspired by Nature" },
  { icon: "/icons/about/icon-refined.svg", label: "Refined Scent" },
  { icon: "/icons/about/icon-made-for-you.svg", label: "Made for You" },
];

export default function AboutSection() {
  return (
    <section className="w-full overflow-hidden bg-[#141521] px-[120px] py-20 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-16">
        <div className="flex w-full items-center justify-center gap-[88px]">
          <Image
            src="/images/about/about-left.png"
            alt="d'Aamour fragrance in hand"
            width={282}
            height={400}
            className="h-100 w-70.5 shrink-0 -rotate-[15deg] rounded-3xl object-contain"
          />

          <div className="flex max-w-[420px] flex-col items-center gap-4 text-center">
            <h2
              className="w-full text-[56px] leading-none text-white"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              <span className="block font-normal whitespace-nowrap italic">Know More About</span>

              <span className="block font-medium not-italic tracking-[-0.04em]">d’Aamour</span>
            </h2>

            <p
              className="w-full text-center text-base leading-[1.35] font-normal text-[#B9B9B9]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              It is a long established fact that a reader will be distracted by the readable content
              of a page when looking at its layout. The point of using Lorem Ipsum is that it has a
              more.
            </p>
          </div>

          <Image
            src="/images/about/about-right.png"
            alt="d'Aamour fragrance in nature"
            width={282}
            height={400}
            className="h-100 w-70.5 shrink-0 rotate-[15deg] rounded-3xl object-contain"
          />
        </div>

        <div className="flex items-center justify-center gap-[88px]">
          {features.map((feature) => (
            <div key={feature.label} className="flex flex-col items-center gap-3">
              <Image src={feature.icon} alt="" width={80} height={80} />
              <span className="text-lg">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
