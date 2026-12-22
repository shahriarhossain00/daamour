"use client";

import { useState } from "react";
import Image from "next/image";
import { characterCards } from "@/data/productDetails";
import { isRemote, mediaUrl, toArray } from "@/lib/api";

const countWords = [
  "",
  "One side",
  "Two sides",
  "Three sides",
  "Four sides",
  "Five sides",
  "Six sides",
  "Seven sides",
  "Eight sides",
  "Nine sides",
  "Ten sides",
];

function Arrow({ direction, onClick }) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrevious ? "Previous character" : "Next character"}
      className="flex size-10 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[#202020]/50 bg-[#202020]/30 backdrop-blur-[8px] transition-[background-color,scale] duration-300 hover:scale-110 hover:bg-[#202020]"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path
          d={isPrevious ? "M12.5 5L7.5 10L12.5 15" : "M7.5 5L12.5 10L7.5 15"}
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

const fallbackImages = Object.fromEntries(
  characterCards.map((card) => [card.name.toLowerCase(), card.image]),
);

export default function CharacterSection({ product }) {
  const families = product.families;
  const [active, setActive] = useState(1);
  const [direction, setDirection] = useState(1);

  const cards = families.map((family, index) => ({
    id: family.id ?? index,
    name: family.name || "",
    mood: toArray(family.keywords).slice(0, 2).join(" & ") || family.title || "",
    description: family.description || "",
    image:
      mediaUrl(family.picture) || fallbackImages[String(family.name || "").toLowerCase()] || "",
  }));

  if (cards.length === 0) return null;

  const move = (step) => {
    setDirection(step);
    setActive((value) => value + step);
  };

  const total = cards.length;
  const slider = total > 3;
  const center = slider ? ((active % total) + total) % total : 1;
  const visible = slider
    ? [center - 1, center, center + 1].map((position) => cards[(position + total) % total])
    : cards;
  const featuredId = total >= 3 ? visible[1].id : null;

  return (
    <section className="section-x w-full bg-white py-10 text-[#202020] md:py-12 lg:pt-[52px] lg:pb-[56px]">
      <div data-reveal="down" className="flex flex-col items-center gap-2 text-center lg:gap-1">
        <h2 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]">
          {countWords[total] || total + " sides"} of{" "}
          <span className="font-normal italic">{product.name}.</span>
        </h2>
        <p className="text-sm leading-[normal] lg:text-base">
          A balance of depth, warmth and intrigue defines its distinctive character.
        </p>
      </div>

      <ul className="mt-6 flex w-full flex-col gap-4 md:flex-row md:items-end md:justify-center lg:mt-10 lg:gap-6">
        {visible.map((card, index) => (
          <li
            key={slider ? card.id + "-" + center : card.id}
            data-reveal={slider ? undefined : "up"}
            style={slider ? undefined : { "--reveal-delay": index * 150 + "ms" }}
            className={
              "hover-card group relative flex w-full cursor-pointer items-center gap-4 overflow-hidden rounded-xl bg-[#FDF6F6] p-4 md:max-w-[420px] md:flex-1 md:flex-col md:items-stretch md:gap-6 md:px-5 md:pt-6 md:pb-5 lg:px-6 lg:pb-6 " +
              (slider
                ? direction > 0
                  ? "animate-slide-from-right "
                  : "animate-slide-from-left "
                : "") +
              (card.id === featuredId ? "lg:min-h-[500px]" : "lg:min-h-[412px]")
            }
          >
            <span
              aria-hidden="true"
              className="absolute top-[40px] left-1/2 hidden size-[220px] -translate-x-1/2 rounded-full bg-white/80 blur-2xl lg:block"
            />

            <div
              className={
                "relative size-24 shrink-0 md:h-[160px] md:w-full " +
                (card.id === featuredId ? "lg:h-[320px]" : "lg:h-[240px]")
              }
            >
              {card.image ? (
                <Image
                  src={card.image}
                  alt={card.name + " ingredient"}
                  fill
                  sizes="(min-width: 768px) 420px, 96px"
                  unoptimized={isRemote(card.image)}
                  className="object-contain transition-[scale] duration-500 group-hover:scale-105"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 m-auto size-20 rounded-full bg-[radial-gradient(circle,#F3DCDC_0%,#FDF6F6_70%)] md:size-32"
                />
              )}
            </div>

            <div className="relative flex flex-col gap-2 md:mt-auto">
              <h3 className="font-(family-name:--font-cormorant) text-lg leading-none font-medium md:text-xl md:leading-[1.4] lg:text-2xl lg:leading-none">
                {card.name}
                {card.mood && (
                  <>
                    {" - "}
                    <span className="font-normal italic">{card.mood}</span>
                  </>
                )}
              </h3>
              <p className="text-sm leading-[normal] lg:text-base">{card.description}</p>
            </div>
          </li>
        ))}
      </ul>

      {slider && (
        <div className="mt-6 flex items-center justify-center gap-6 lg:mt-8">
          <Arrow direction="previous" onClick={() => move(-1)} />
          <span className="text-xs text-[#818181]">
            {center + 1} / {total}
          </span>
          <Arrow direction="next" onClick={() => move(1)} />
        </div>
      )}
    </section>
  );
}
