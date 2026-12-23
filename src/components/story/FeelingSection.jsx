import Image from "next/image";
import { isRemote, mediaUrl, titleLines } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

const defaultParagraphs = [
  "d’Aamour was imagined as a fragrance house where scent is experienced beyond labels. Inspired by the connection between fragrance, memory, and emotion, we set out to create compositions that feel distinctive yet deeply personal.",
  "Rather than defining who should wear a fragrance, we focus on how it makes someone feel the confidence it brings, the memory it recalls, or the presence it leaves behind.",
];

function StatPill({ count, className = "", reverse = false, delay = "0ms" }) {
  return (
    <div
      data-reveal="zoom"
      style={{ "--reveal-delay": delay }}
      className={
        "absolute z-10 flex cursor-default items-center gap-2 rounded-full bg-[#f3eded]/90 px-3 py-2 backdrop-blur-sm transition-[scale,box-shadow,background-color] duration-300 hover:scale-105 hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(32,32,32,0.4)] " +
        (reverse ? "flex-row-reverse " : "") +
        className
      }
    >
      <span className="block size-[clamp(1.75rem,3vw,2.75rem)] rounded-full bg-[#202020]" />
      <div className="flex flex-col leading-tight text-[#202020] font-['Manrope',sans-serif]">
        <span className="text-[length:clamp(0.8rem,1.1vw,1.1rem)] font-medium">{count}+</span>
        <span className="text-[length:clamp(0.55rem,0.7vw,0.8rem)]">Fragrances</span>
      </div>
    </div>
  );
}

export default function FeelingSection({ data }) {
  const [titleStart, titleEnd] = titleLines(data?.title, "It started with\na feeling.");
  const paragraphs = data?.description
    ? data.description.split(/\n\s*\n/).filter((text) => text.trim())
    : defaultParagraphs;
  const count = data?.fragrances_count || 24;
  const image = mediaUrl(data?.image);

  return (
    <section className="relative flex w-full flex-col overflow-hidden bg-[#fdf6f6] text-[#202020] md:flex-row md:items-center lg:min-h-[32.5vw]">
      <div className="relative z-10 w-full px-4 pt-10 pb-6 md:w-[55%] md:shrink-0 md:px-6 md:py-12 md:pr-4 lg:w-full lg:max-w-[48vw] lg:py-[3vw] lg:pr-0 lg:pl-[8.33vw]">
        <h2
          data-reveal="up"
          className="mb-4 font-['Cormorant_Garamond',serif] text-[32px] font-medium leading-none md:text-[length:clamp(2rem,3.89vw,4.5rem)] lg:whitespace-nowrap"
        >
          {titleStart} {titleEnd && <i className="font-normal">{titleEnd}</i>}
        </h2>

        <div
          data-reveal="up"
          style={{ "--reveal-delay": "150ms" }}
          className="flex flex-col gap-[1.366em] font-['Manrope',sans-serif] text-sm lg:text-base"
        >
          {paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <blockquote
          data-reveal="up"
          style={{ "--reveal-delay": "300ms" }}
          className="mt-6 rounded-lg bg-white px-4 py-3 text-left md:text-center lg:mt-[clamp(2rem,4vw,4rem)] lg:px-6 font-['Cormorant_Garamond',serif] text-[length:clamp(1.1rem,1.67vw,1.875rem)] font-light italic leading-[105%]"
        >
          “A fragrance becomes personal the moment it becomes yours.”
        </blockquote>
      </div>

      <div
        data-reveal="right"
        style={{ "--reveal-delay": "200ms" }}
        className="relative aspect-[1104/936] w-full md:w-[45%] lg:absolute lg:top-0 lg:right-[4.722vw] lg:aspect-auto lg:h-full lg:w-[38.333vw]"
      >
        {image ? (
          <Image
            src={image}
            alt="Fragrance bottle resting on driftwood with wild flowers"
            unoptimized={isRemote(image)}
            fill
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="object-cover object-right-bottom"
          />
        ) : (
          <ComingSoon className="absolute inset-0" />
        )}
        <StatPill count={count} className="right-[12%] top-[27%]" delay="700ms" />
        <StatPill
          count={count}
          reverse
          className="left-[4%] top-[47%] md:-left-[6%] lg:-left-[9%]"
          delay="900ms"
        />
      </div>
    </section>
  );
}
