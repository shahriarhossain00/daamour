"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const characters = [
  {
    id: "fresh",
    name: "Fresh",
    tagline: "Bright & Effortless",
    description:
      "Crisp citrus and aromatic notes create an uplifting character that feels clean, vibrant, and effortless.",
    notes: ["Bergamot", "Mandarin", "Neroli"],
    image: "/images/fragrances/character-fresh.png",
  },
  {
    id: "floral",
    name: "Floral",
    tagline: "Bright & Effortless",
    description:
      "Rose, jasmine, and delicate petals bring an elegant softness with luminous and expressive presence.",
    notes: ["Rose", "Jasmine", "Peony"],
    image: "/images/fragrances/character-floral.png",
  },
];

function CarouselArrow({ direction, disabled, onClick }) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrevious ? "Previous character" : "Next character"}
      className="flex size-10 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[#202020]/50 bg-[#202020]/30 backdrop-blur-[8px] transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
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

export default function CharacterCarousel() {
  const trackRef = useRef(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoNext, setCanGoNext] = useState(true);

  const updateArrows = () => {
    const track = trackRef.current;
    if (!track) return;
    setCanGoBack(track.scrollLeft > 2);
    setCanGoNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 2);
  };

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, []);

  const slide = (direction) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#FDF6F6] px-4 py-10 text-[#202020] md:px-6 md:py-12 lg:px-[120px] lg:py-14">
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 lg:grid-cols-[442px_1fr] lg:gap-0">
        <div className="flex flex-col gap-6 lg:justify-between lg:pr-10">
          <div data-reveal="left" className="flex flex-col gap-4 lg:gap-6">
            <h2 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]">
              Find the character <br className="hidden lg:block" />
              that speaks to you.
            </h2>
            <p className="text-sm leading-[normal] text-[#818181] lg:max-w-[393px]">
              Not sure where to begin? Start with how you want your fragrance to feel and explore
              the characters that shape the d&apos;Aamour collection.
            </p>
          </div>

          <div
            data-reveal="left"
            style={{ "--reveal-delay": "200ms" }}
            className="hidden gap-6 lg:flex"
          >
            <CarouselArrow direction="previous" disabled={!canGoBack} onClick={() => slide(-1)} />
            <CarouselArrow direction="next" disabled={!canGoNext} onClick={() => slide(1)} />
          </div>
        </div>

        <ul
          ref={trackRef}
          onScroll={updateArrows}
          data-reveal="up"
          className="flex flex-col gap-8 lg:snap-x lg:snap-mandatory lg:flex-row lg:gap-6 lg:overflow-x-auto lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden"
        >
          {characters.map((character) => (
            <li
              key={character.id}
              className="flex w-full gap-3 md:gap-4 lg:w-[502px] lg:shrink-0 lg:snap-start"
            >
              <Image
                src={character.image}
                alt={`${character.name} fragrance bottle`}
                width={504}
                height={670}
                className="h-[183px] w-[137px] shrink-0 rounded-xl object-cover md:h-[311px] md:w-[234px] lg:h-[335px] lg:w-[252px]"
              />

              <div className="flex flex-col gap-3 md:gap-6 lg:justify-between lg:py-1">
                <div className="flex flex-col gap-2">
                  <h3 className="font-(family-name:--font-cormorant) text-xl leading-none font-medium md:text-[28px]">
                    {character.name}{" "}
                    <span className="text-base font-normal italic md:text-lg">(Character)</span>
                  </h3>
                  <p className="text-xs leading-[normal] text-[#818181]">{character.tagline}</p>
                </div>

                <p className="text-[10px] leading-[normal] text-[#818181] md:text-xs">
                  {character.description}
                </p>

                <div className="flex flex-col gap-1">
                  <h4 className="font-(family-name:--font-cormorant) text-lg leading-none font-medium">
                    Signature Notes
                  </h4>
                  <p className="text-xs leading-[normal] text-[#818181]">
                    {character.notes.join(" • ")}
                  </p>
                </div>

                <button
                  type="button"
                  className="group flex w-fit cursor-pointer items-center gap-2 font-(family-name:--font-cormorant) text-xl leading-none font-medium"
                >
                  Explore {character.name}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
