import Image from "next/image";

const features = [
  { icon: "/icons/about/icon-long-lasting.svg", label: "Long Lasting" },
  { icon: "/icons/about/icon-inspired.svg", label: "Inspired by Nature" },
  { icon: "/icons/about/icon-refined.svg", label: "Refined Scent" },
  { icon: "/icons/about/icon-made-for-you.svg", label: "Made for You" },
];

export default function AboutSection() {
  return (
    <section className="w-full bg-[#141521] px-[120px] py-20 text-white">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-16">
        <div className="flex w-full items-center justify-center gap-[88px]">
          <Image
            src="/images/about/about-left.png"
            alt="d'Aamour fragrance in hand"
            width={282}
            height={400}
            className="h-100 w-70.5 shrink-0 -rotate-[15deg] rounded-3xl object-cover"
          />

          <div className="flex max-w-[420px] flex-col items-center gap-4 text-center">
            <h2 className="font-[var(--font-cormorant)] text-[56px] leading-none tracking-tight">
              Know More About
              <br />
              <span className="italic font-normal">d'Aamour</span>
            </h2>

            <p className="text-base leading-[1.35] text-[#B9B9B9]">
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
            className="h-100 w-70.5 shrink-0 rotate-[15deg] rounded-3xl object-cover"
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
