"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { isRemote, mediaUrl, titleLines } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

const steps = [
  {
    title: "Emotion,",
    subtitle: "It begins with a feeling.",
    text: "Every fragrance starts with a mood, memory, or character we want to express.",
  },
  {
    title: "Notes,",
    subtitle: "Finding its language.",
    text: "Notes are selected to translate that emotion into freshness, softness, warmth, or depth.",
  },
  {
    title: "Composition,",
    subtitle: "Creating the balance.",
    text: "Different notes are brought together to create a composition with its own evolving character.",
  },
  {
    title: "Expression,",
    subtitle: "Made to become yours.",
    text: "The finished fragrance leaves our story behind and becomes part of the person wearing it.",
  },
];

function ImageBox({ src, alt, sizes, className = "", delay = "0ms", animation = "up" }) {
  return (
    <div
      data-reveal={animation}
      style={{ "--reveal-delay": delay }}
      className={"group relative w-full overflow-hidden rounded-2xl " + className}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          unoptimized={isRemote(src)}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <ComingSoon className="absolute inset-0" />
      )}
    </div>
  );
}

function getSteps(data) {
  if (!data) return steps;
  return steps.map((step, index) => ({
    title: data["title_" + (index + 1)] || step.title + " " + step.subtitle,
    subtitle: "",
    text: data["description_" + (index + 1)] || step.text,
  }));
}

export default function IdeaToExpressionSection({ data }) {
  const [titleTop, titleBottom] = titleLines(data?.page_title, "From an idea\nto an expression.");
  const items = getSteps(data);
  const listRef = useRef(null);
  const [activeCount, setActiveCount] = useState(1);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.65;
      const rows = Array.from(list.children);
      const passed = rows.filter((row) => row.getBoundingClientRect().top < line).length;
      setActiveCount(Math.max(1, passed));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="section-x grid w-full grid-cols-1 overflow-hidden bg-[#fdf6f6] py-10 text-[#202020] md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:grid-rows-[auto_auto_1fr] md:gap-x-6 md:py-12 lg:grid-cols-[1fr_47.92vw] lg:gap-x-0 lg:py-[3.89vw]">
      <h2
        data-reveal="up"
        className="font-['Cormorant_Garamond',serif] text-[32px] leading-none md:col-start-1 md:row-start-1 md:text-[40px] lg:text-[length:clamp(2.25rem,3.89vw,4.5rem)] lg:whitespace-nowrap"
      >
        <span className="font-medium">
          {titleTop}
          {titleBottom && <br />}
        </span>
        {titleBottom && <i className="font-normal">{titleBottom}</i>}
      </h2>

      <div
        data-reveal="up"
        style={{ "--reveal-delay": "150ms" }}
        className="order-last mt-6 w-fit justify-self-start md:order-none md:col-start-1 md:row-start-2 md:mt-6 lg:mt-8"
      >
        <Link
          href="/products"
          className="hover-lift group flex items-center justify-center gap-2 rounded-full bg-[#202020] px-6 py-2 font-['Manrope',sans-serif] text-base leading-[135%] font-medium text-white md:py-3 lg:px-8 lg:py-4 shadow-[0px_8px_20px_rgba(107,24,50,0.2),7px_5px_12px_rgba(255,255,255,0.2)inset,-7px-5px_12px_#000_inset]"
        >
          All Products
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5 transition-transform duration-300 group-hover:translate-x-1"
          >
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </Link>
      </div>

      <ol
        ref={listRef}
        className="mt-6 flex flex-col gap-4 md:col-start-1 md:row-start-3 md:mt-8 md:gap-5 lg:mt-[4vw] lg:max-w-[25.5vw] lg:gap-6"
      >
        {items.map((step, index) => (
          <li
            key={index}
            data-reveal="up"
            style={{ "--reveal-delay": 300 + index * 150 + "ms" }}
            className={
              "flex flex-col gap-2 transition-colors duration-700 " +
              (index < activeCount ? "text-[#202020]" : "text-[#B9B9B9]")
            }
          >
            <div className="flex items-center gap-1 font-['Cormorant_Garamond',serif] text-lg leading-[105%] md:text-xl lg:text-[length:clamp(1.25rem,1.67vw,2rem)]">
              <span
                aria-hidden="true"
                className={
                  "hidden h-0.5 shrink-0 rounded-full bg-current transition-[width] duration-700 lg:block " +
                  (index < activeCount ? "w-5" : "w-0")
                }
              />
              <span>
                {step.title} {step.subtitle}
              </span>
            </div>
            <p className="font-['Manrope',sans-serif] text-sm lg:text-base">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-col gap-3 md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0 md:gap-4 lg:gap-[1.67vw]">
        <ImageBox
          src={mediaUrl(data?.main_pic)}
          alt="Fragrance bottle among wild flowers in a meadow"
          sizes="(min-width: 1024px) 48vw, (min-width: 768px) 56vw, 100vw"
          className="aspect-[690/370]"
          delay="200ms"
          animation="right"
        />

        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:gap-[1.67vw]">
          <ImageBox
            src={mediaUrl(data?.small_pic_1)}
            alt="Golden perfume bottle surrounded by soft flowers"
            sizes="(min-width: 1024px) 23vw, (min-width: 768px) 28vw, 50vw"
            className="aspect-[333/218]"
            delay="400ms"
          />
          <ImageBox
            src={mediaUrl(data?.small_pic_2)}
            alt="Hand holding a perfume bottle"
            sizes="(min-width: 1024px) 23vw, (min-width: 768px) 28vw, 50vw"
            className="aspect-[333/218]"
            delay="550ms"
          />
        </div>
      </div>
    </section>
  );
}
