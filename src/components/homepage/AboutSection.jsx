import Image from "next/image";
import Link from "next/link";
import ComingSoon from "@/components/ui/ComingSoon";
import { isRemote, mediaUrl } from "@/lib/api";

const features = [
  { icon: "/icons/icon-long-lasting.svg", label: "Long Lasting" },
  { icon: "/icons/icon-inspired.svg", label: "Inspired by Nature" },
  { icon: "/icons/icon-refined.svg", label: "Refined Scent" },
  { icon: "/icons/icon-made-for-you.svg", label: "Made for You" },
];

export default function AboutSection({ data }) {
  const leftImage = mediaUrl(data?.left_image);
  const rightImage = mediaUrl(data?.right_image);
  const items = features.map((feature, index) => ({
    ...feature,
    label: data?.["feature_" + (index + 1)] || feature.label,
  }));

  return (
    <section className="w-full overflow-hidden bg-[#141521] text-white">
      <div className="relative mx-auto h-[683px] w-full max-w-[1440px] md:h-[547px] lg:h-[650px] lg:max-w-none">
        {leftImage ? (
          <Image
            data-reveal="left"
            src={leftImage}
            unoptimized={isRemote(leftImage)}
            alt="d'Aamour fragrance in hand"
            width={376}
            height={459}
            className="absolute top-[244px] left-[calc(50%-162.5px)] cursor-pointer transition-[scale,filter] duration-500 hover:scale-105 hover:brightness-110 h-[190px] w-[155.49px] md:top-[48.32px] md:left-0 md:h-[292.68px] md:w-[239.52px] lg:left-[6.736%] lg:h-auto lg:w-[26.106%] lg:max-w-[376px]"
          />
        ) : (
          <ComingSoon
            data-reveal="left"
            className="absolute top-[244px] left-[calc(50%-162.5px)] h-[190px] w-[155.49px] md:top-[48.32px] md:left-0 md:h-[292.68px] md:w-[239.52px] lg:left-[6.736%] lg:aspect-[376/459] lg:h-auto lg:w-[26.106%] lg:max-w-[376px]"
          />
        )}

        {rightImage ? (
          <Image
            data-reveal="right"
            src={rightImage}
            unoptimized={isRemote(rightImage)}
            alt="d'Aamour fragrance in nature"
            width={376}
            height={459}
            className="absolute top-[244px] left-[calc(50%+6.94px)] cursor-pointer transition-[scale,filter] duration-500 hover:scale-105 hover:brightness-110 h-[190px] w-[155.49px] md:top-[48.32px] md:right-[7.5px] md:left-auto md:h-[292.68px] md:w-[239.52px] lg:right-[6.736%] lg:h-auto lg:w-[26.106%] lg:max-w-[376px]"
          />
        ) : (
          <ComingSoon
            data-reveal="right"
            className="absolute top-[244px] left-[calc(50%+6.94px)] h-[190px] w-[155.49px] md:top-[48.32px] md:right-[7.5px] md:left-auto md:h-[292.68px] md:w-[239.52px] lg:right-[6.736%] lg:aspect-[376/459] lg:h-auto lg:w-[26.106%] lg:max-w-[376px]"
          />
        )}

        <div
          data-reveal="up"
          style={{ "--reveal-delay": "150ms" }}
          className="absolute top-8 left-1/2 flex w-[324px] -translate-x-1/2 flex-col items-center gap-6 text-center md:top-[105px] md:w-[386px] lg:top-[130px]"
        >
          <div className="flex w-full flex-col items-center gap-2 lg:gap-4">
            <h2 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]">
              {data?.title ?? (
                <>
                  <span className="font-normal italic lg:block">Know More About</span>{" "}
                  <span className="tracking-[-0.04em] lg:block lg:tracking-[-0.01em]">
                    d’Aamour
                  </span>
                </>
              )}
            </h2>

            <p className="w-[304px] text-sm leading-[1.35] text-[#B9B9B9] lg:w-full lg:text-base">
              {data?.description ??
                "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more."}
            </p>
          </div>

          <Link
            href="/story"
            className="hover-lift flex cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 hover:border-white/60 hover:bg-white/20 px-5 py-2 text-base leading-[1.35] font-medium text-white md:px-6 md:py-3 lg:h-14 lg:w-[153px] lg:p-0"
          >
            Learn More
          </Link>
        </div>

        <div className="absolute top-[471px] left-1/2 h-[150px] w-0 border-l border-white/10 md:hidden" />
        <div className="absolute top-[546px] left-1/2 w-[361px] -translate-x-1/2 border-t border-white/10 md:hidden" />

        <div className="absolute top-[441px] left-1/2 grid w-[361px] -translate-x-1/2 grid-cols-2 gap-y-6 md:top-[389px] md:flex md:w-auto md:items-center md:gap-14 lg:top-[490px] lg:gap-[88px]">
          {items.map((feature, index) => (
            <div
              key={index}
              data-reveal="up"
              style={{ "--reveal-delay": index * 120 + "ms" }}
              className="group flex cursor-default flex-col items-center gap-0.5 md:gap-2"
            >
              <Image
                src={feature.icon}
                alt=""
                width={80}
                height={80}
                className="size-[72px] rounded-full transition-[translate,scale,background-color] duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:bg-white/10 md:size-20"
              />
              <span className="text-sm leading-[1.35] whitespace-nowrap text-white/85 transition-colors duration-300 group-hover:text-white md:text-base lg:text-lg">
                {feature.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
