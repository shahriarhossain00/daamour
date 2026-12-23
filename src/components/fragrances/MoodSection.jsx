"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import ComingSoon from "@/components/ui/ComingSoon";
import {
  api,
  formatPrice,
  getFeelingProducts,
  isRemote,
  mediaUrl,
  productPictures,
  titleLines,
  toArray,
} from "@/lib/api";

const moodTabs = [
  { id: "light", label: "Light" },
  { id: "soft", label: "Soft" },
  { id: "deep", label: "Deep" },
];

const fallback = {
  title: "Mood",
  tagline: "Fresh & Luminous",
  description:
    "Bright citrus and airy notes create a clean, effortless character with an uplifting presence.",
  notes: ["Bergamot", "Mandarin", "Neroli"],
  href: null,
};

function toCard(product) {
  return {
    title: product.name,
    tagline: product.price ? formatPrice(product.price) : "",
    description: product.description || "",
    notes: toArray(product.signature_notes),
    href: "/products/" + product.id,
  };
}

function MoodArrow({ direction, disabled, onClick }) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={isPrevious ? "Previous product" : "Next product"}
      className="flex size-10 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[#202020]/50 bg-[#202020]/30 backdrop-blur-[8px] transition-colors duration-300 hover:bg-[#202020] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#202020]/30"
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

export default function MoodSection({ data }) {
  const initial = toArray(data?.products_details);
  const [mood, setMood] = useState("light");
  const [lists, setLists] = useState(() => ({
    light: initial.filter((product) => product.mood === "light"),
  }));
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [pictures, setPictures] = useState({});
  const requested = useRef(new Set());
  const [titleTop, titleBottom] = titleLines(data?.title, "Every scent begins\nwith a feeling.");

  const products = lists[mood] ?? [];
  const cards = data ? products.map(toCard) : [fallback];
  const card = cards[Math.min(index, cards.length - 1)];
  const product = data ? products[Math.min(index, products.length - 1)] : null;
  const productIds = data
    ? Object.values(lists)
        .flat()
        .map((item) => item.id)
        .filter((id) => id != null)
        .join(",")
    : "";
  useEffect(() => {
    if (!data) return;
    moodTabs.forEach(({ id }) => {
      if (id === "light" || requested.current.has("mood-" + id)) return;
      requested.current.add("mood-" + id);
      getFeelingProducts(id)
        .then((found) =>
          setLists((current) => (current[id] ? current : { ...current, [id]: found })),
        )
        .catch(() => {});
    });
  }, [data]);

  useEffect(() => {
    if (!productIds) return;
    productIds.split(",").forEach((id) => {
      if (requested.current.has(id)) return;
      requested.current.add(id);
      api.products
        .pictures(id)
        .then((list) => toArray(list).map((picture) => mediaUrl(picture.image)))
        .catch(() => [])
        .then((images) => setPictures((current) => ({ ...current, [id]: images.filter(Boolean) })));
    });
  }, [productIds]);

  const ownImages = (product && pictures[String(product.id)]) || [];
  const listImages = productPictures({ pictures: product?.pictures ?? product?.picture }).map(
    (picture) => picture.image,
  );
  const images = ownImages.length ? ownImages : listImages;
  const waiting = Boolean(data) && (loading || !product);
  const pending =
    waiting ||
    (Boolean(product) && pictures[String(product.id)] === undefined && listImages.length === 0);
  const mainImage = images[0];
  const detailImage = images[1] || images[0];

  const chooseMood = async (next) => {
    setMood(next);
    setIndex(0);
    if (!data || lists[next]) return;

    setLoading(true);
    try {
      const found = await getFeelingProducts(next);
      setLists((current) => ({ ...current, [next]: found }));
    } catch {
      setLists((current) => ({
        ...current,
        [next]: initial.filter((product) => product.mood === next),
      }));
    } finally {
      setLoading(false);
    }
  };

  const step = (direction) =>
    setIndex((current) => (current + direction + cards.length) % cards.length);

  return (
    <section className="section-x w-full bg-[#FDF6F6] py-10 text-[#202020] md:py-12 lg:py-14">
      <div className="grid w-full gap-6 md:grid-cols-[345px_1fr] lg:grid-cols-[524px_1fr_auto] lg:grid-rows-[auto_auto_1fr] lg:gap-0">
        <h2
          data-reveal="down"
          className="font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:col-span-2 md:text-[40px] lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:pl-[120px] lg:text-[56px]"
        >
          {titleTop}
          {titleBottom && (
            <>
              <br />
              <span className="font-normal italic">{titleBottom}</span>
            </>
          )}
        </h2>

        <div
          data-reveal="left"
          className="relative h-[360px] md:row-span-3 md:row-start-2 md:h-[408px] lg:col-start-1 lg:row-span-3 lg:row-start-1 lg:h-[496px] lg:w-[524px]"
        >
          {pending ? (
            <>
              <span className="block h-full w-[77%] rounded-xl bg-[#F3E8E8] md:w-[83%] lg:w-[366px]" />
              <span className="absolute top-[19%] right-0 h-[57%] w-[39%] rounded-xl bg-[#EFE0E0] md:top-[18%] md:h-[52%] md:w-[42%] lg:top-[114px] lg:right-auto lg:left-[280px] lg:h-[269px] lg:w-[182px]" />
            </>
          ) : (
            <>
              {mainImage ? (
                <Image
                  key={"main-" + mainImage}
                  src={mainImage}
                  unoptimized={isRemote(mainImage)}
                  alt={card?.title ? card.title + " perfume" : "Perfume bottle"}
                  width={732}
                  height={992}
                  className="animate-slide-fade h-full w-[77%] cursor-pointer rounded-xl object-cover transition-[scale,box-shadow] duration-500 hover:scale-[1.03] hover:shadow-[0_22px_40px_-16px_rgba(32,32,32,0.45)] md:w-[83%] lg:w-[366px]"
                />
              ) : (
                <ComingSoon className="h-full w-[77%] rounded-xl md:w-[83%] lg:w-[366px]" />
              )}
              {detailImage ? (
                <Image
                  key={"detail-" + detailImage}
                  src={detailImage}
                  unoptimized={isRemote(detailImage)}
                  alt={card?.title ? card.title + " detail" : "Perfume detail"}
                  width={364}
                  height={538}
                  className="animate-slide-fade absolute top-[19%] right-0 h-[57%] w-[39%] cursor-pointer rounded-xl object-cover shadow-lg transition-[scale,box-shadow] duration-500 hover:z-10 hover:scale-105 hover:shadow-[0_24px_44px_-14px_rgba(32,32,32,0.55)] md:top-[18%] md:h-[52%] md:w-[42%] lg:top-[114px] lg:right-auto lg:left-[280px] lg:h-[269px] lg:w-[182px]"
                />
              ) : (
                <ComingSoon className="absolute top-[19%] right-0 h-[57%] w-[39%] rounded-xl shadow-lg md:top-[18%] md:h-[52%] md:w-[42%] lg:top-[114px] lg:right-auto lg:left-[280px] lg:h-[269px] lg:w-[182px]" />
              )}
            </>
          )}
        </div>

        <ul
          aria-label="Choose a mood"
          data-reveal="right"
          className="flex gap-2 md:col-start-2 md:row-start-2 lg:col-start-3 lg:row-span-3 lg:row-start-1 lg:mt-[176px] lg:flex-col lg:gap-4 lg:self-start"
        >
          {moodTabs.map((item) => {
            const isActive = item.id === mood;
            return (
              <li key={item.id} className="flex-1 lg:flex-none">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => chooseMood(item.id)}
                  className={
                    "w-full cursor-pointer rounded-full border px-4 py-1.5 text-sm leading-[normal] transition-[color,background-color,border-color,translate] duration-300 hover:-translate-y-0.5 lg:w-[120px] " +
                    (isActive
                      ? "border-black/10 bg-white text-[#202020] shadow-sm"
                      : "border-transparent text-[#818181] hover:border-black/10 hover:bg-white/60 hover:text-[#202020]")
                  }
                >
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div
          key={mood + index}
          aria-live="polite"
          className="animate-slide-fade flex min-h-[220px] flex-col gap-4 md:col-start-2 md:row-start-3 lg:col-start-2 lg:row-start-2 lg:mt-14 lg:max-w-[472px] lg:gap-6 lg:pl-[120px]"
        >
          {loading && <p className="text-sm text-[#818181]">Loading...</p>}

          {!loading && !card && (
            <p className="text-sm text-[#818181]">No fragrance for this mood yet.</p>
          )}

          {!loading && card && (
            <>
              <div className="flex flex-col gap-2">
                <h3 className="font-(family-name:--font-cormorant) text-2xl leading-none font-medium lg:text-[32px]">
                  {card.href ? (
                    <Link href={card.href} className="hover:underline">
                      {card.title}
                    </Link>
                  ) : (
                    card.title
                  )}
                </h3>
                {card.tagline && (
                  <p className="text-xs leading-[normal] text-[#818181]">{card.tagline}</p>
                )}
              </div>
              <p className="text-sm leading-[normal] text-[#818181] lg:text-base">
                {card.description}
              </p>
              {card.notes.length > 0 && (
                <div className="flex flex-col gap-1">
                  <h4 className="font-(family-name:--font-cormorant) text-lg leading-none font-medium">
                    Signature Notes
                  </h4>
                  <p className="text-xs leading-[normal] text-[#818181]">
                    {card.notes.join(" • ")}
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex items-center gap-6 md:col-start-2 md:row-start-4 md:self-end lg:col-start-2 lg:row-start-3 lg:pl-[120px]">
          <MoodArrow direction="previous" disabled={cards.length < 2} onClick={() => step(-1)} />
          <MoodArrow direction="next" disabled={cards.length < 2} onClick={() => step(1)} />
          {cards.length > 1 && (
            <span className="text-xs text-[#818181]">
              {Math.min(index, cards.length - 1) + 1} / {cards.length}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
