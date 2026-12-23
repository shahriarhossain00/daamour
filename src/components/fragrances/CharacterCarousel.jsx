"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { api, isRemote, mediaUrl, toArray, toProductCard } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

const characters = [
  {
    id: "fresh",
    name: "Fresh",
    tagline: "Bright & Effortless",
    description:
      "Crisp citrus and aromatic notes create an uplifting character that feels clean, vibrant, and effortless.",
    notes: ["Bergamot", "Mandarin", "Neroli"],
  },
  {
    id: "floral",
    name: "Floral",
    tagline: "Bright & Effortless",
    description:
      "Rose, jasmine, and delicate petals bring an elegant softness with luminous and expressive presence.",
    notes: ["Rose", "Jasmine", "Peony"],
  },
];

function toCharacter(product) {
  const card = toProductCard(product);
  const families = toArray(product.all_fragrance_families ?? product.fragrance_families)
    .map((family) => family?.name)
    .filter(Boolean);

  return {
    id: card.id,
    name: card.name,
    tagline: families.join(" & "),
    description: product.description ?? "",
    notes: card.notes,
    image: card.image,
    href: "/products/" + card.id,
  };
}

function CarouselArrow({ direction, disabled, onClick }) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrevious ? "Previous character" : "Next character"}
      className="flex size-10 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[#202020]/50 bg-[#202020]/30 backdrop-blur-[8px] transition-[opacity,background-color] duration-300 hover:bg-[#202020] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-[#202020]/30"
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

export default function CharacterCarousel({ data }) {
  const products = [data?.product_1_details, data?.product_2_details, data?.product_3_details]
    .filter((product) => product?.id)
    .map(toCharacter);
  const productIds = products.map((product) => product.id).join(",");
  const [pictures, setPictures] = useState({});
  const requested = useRef(new Set());
  const items = (products.length ? products : characters).map((character) => ({
    ...character,
    image: character.image || pictures[String(character.id)] || null,
  }));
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
    if (!productIds) return;
    productIds.split(",").forEach((id) => {
      if (requested.current.has(id)) return;
      requested.current.add(id);
      api.products
        .pictures(id)
        .then((list) => mediaUrl(toArray(list)[0]?.image) || null)
        .catch(() => null)
        .then((image) => setPictures((current) => ({ ...current, [id]: image })));
    });
  }, [productIds]);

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
    <section className="section-x w-full bg-[#FDF6F6] py-10 text-[#202020] md:py-12 lg:py-14">
      <div className="grid w-full gap-6 lg:grid-cols-[442px_1fr] lg:gap-0">
        <div className="flex flex-col gap-6 lg:justify-between lg:pr-10">
          <div data-reveal="left" className="flex flex-col gap-4 lg:gap-6">
            <h2 className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]">
              {data?.title || "Find the character that speaks to you."}
            </h2>
            <p className="text-sm leading-[normal] text-[#818181] lg:max-w-[393px] lg:text-base">
              {data?.description ||
                "Not sure where to begin? Start with how you want your fragrance to feel and explore the characters that shape the d’Aamour collection."}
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
          className="flex flex-col gap-8 lg:-my-4 lg:snap-x lg:snap-mandatory lg:flex-row lg:gap-6 lg:overflow-x-auto lg:py-4 lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden"
        >
          {items.map((character, index) => (
            <li
              key={index}
              className="group/card flex w-full cursor-pointer gap-3 md:gap-4 lg:w-[502px] lg:shrink-0 lg:snap-start"
            >
              <div className="h-[183px] w-[137px] shrink-0 overflow-hidden rounded-xl transition-[translate,box-shadow] duration-300 group-hover/card:-translate-y-1.5 group-hover/card:shadow-[0_22px_40px_-16px_rgba(32,32,32,0.45)] md:h-[311px] md:w-[234px] lg:h-[335px] lg:w-[252px]">
                {character.image ? (
                  <Image
                    src={character.image}
                    alt={character.name + " fragrance bottle"}
                    width={504}
                    height={670}
                    unoptimized={isRemote(character.image)}
                    className="size-full object-cover transition-[scale] duration-500 group-hover/card:scale-105"
                  />
                ) : (
                  <ComingSoon className="size-full" />
                )}
              </div>

              <div className="flex flex-col gap-3 md:gap-6 lg:justify-between lg:py-1">
                <div className="flex flex-col gap-2">
                  <h3 className="font-(family-name:--font-cormorant) text-xl leading-none font-medium md:text-[28px]">
                    {character.name}{" "}
                    <span className="text-base font-normal italic md:text-lg">(Character)</span>
                  </h3>
                  <p className="text-xs leading-[normal] text-[#818181]">{character.tagline}</p>
                </div>

                <p className="text-xs leading-[normal] text-[#818181] md:text-sm">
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

                <Link
                  href={character.href ?? "/products"}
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
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
