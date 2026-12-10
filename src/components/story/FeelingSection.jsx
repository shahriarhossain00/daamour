import Image from "next/image";

function StatPill({ className = "", reverse = false, delay = "0ms" }) {
  return (
    <div
      data-reveal="zoom"
      style={{ "--reveal-delay": delay }}
      className={`absolute z-10 flex items-center gap-2 rounded-full bg-[#f3eded]/90 px-3 py-2 backdrop-blur-sm ${
        reverse ? "flex-row-reverse" : ""
      } ${className}`}
    >
      <span className="block size-[clamp(1.75rem,3vw,2.75rem)] rounded-full bg-[#202020]" />
      <div className="flex flex-col leading-tight text-[#202020] font-['Manrope',sans-serif]">
        <span className="text-[length:clamp(0.8rem,1.1vw,1.1rem)] font-medium">24+</span>
        <span className="text-[length:clamp(0.55rem,0.7vw,0.8rem)]">Fragrances</span>
      </div>
    </div>
  );
}

export default function FeelingSection() {
  return (
    <section className="relative flex w-full flex-col overflow-hidden bg-[#fdf6f6] text-[#202020] lg:min-h-[32.5vw] lg:flex-row lg:items-center">
      {/* Text side */}
      <div className="relative z-10 w-full px-6 py-12 md:px-12 lg:max-w-[49.5vw] lg:py-[3vw] lg:pr-0 lg:pl-[8.33vw]">
        <h2
          data-reveal="up"
          className="mb-4 font-['Cormorant_Garamond',serif] text-[length:clamp(2.25rem,3.89vw,4.5rem)] font-medium leading-none lg:whitespace-nowrap"
        >
          It started with <i className="font-normal">a feeling.</i>
        </h2>

        <div
          data-reveal="up"
          style={{ "--reveal-delay": "150ms" }}
          className="flex flex-col gap-[1.366em] font-['Manrope',sans-serif] text-[length:clamp(0.9rem,1.11vw,1.25rem)]"
        >
          <p>
            d’Aamour was imagined as a fragrance house where scent is experienced beyond labels.
            Inspired by the connection between fragrance, memory, and emotion, we set out to create
            compositions that feel distinctive yet deeply personal.
          </p>
          <p>
            Rather than defining who should wear a fragrance, we focus on how it makes someone feel
            the confidence it brings, the memory it recalls, or the presence it leaves behind.
          </p>
        </div>

        <blockquote
          data-reveal="up"
          style={{ "--reveal-delay": "300ms" }}
          className="mt-[clamp(2rem,4vw,4rem)] rounded-lg bg-white px-6 py-3 text-center font-['Cormorant_Garamond',serif] text-[length:clamp(1.1rem,1.67vw,1.875rem)] font-light italic leading-[105%]"
        >
          “A fragrance becomes personal the moment it becomes yours.”
        </blockquote>
      </div>

      {/* Image side */}
      <div
        data-reveal="right"
        style={{ "--reveal-delay": "200ms" }}
        className="relative h-[85vw] w-full sm:h-[70vw] lg:absolute lg:right-0 lg:top-0 lg:h-full lg:w-[38.3vw]"
      >
        <Image
          src="/images/story/feeling.png"
          alt="Fragrance bottle resting on driftwood with wild flowers"
          fill
          sizes="(min-width: 1024px) 38vw, 100vw"
          className="object-cover object-right-bottom"
        />
        <StatPill className="right-[12%] top-[27%]" delay="700ms" />
        <StatPill reverse className="left-[4%] top-[47%] lg:-left-[18%]" delay="900ms" />
      </div>
    </section>
  );
}
