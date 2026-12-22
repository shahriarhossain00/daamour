"use client";

import { useState } from "react";
import Image from "next/image";
import { isRemote, mediaUrl, titleLines, toArray } from "@/lib/api";

const leftNotes = [
  {
    name: "Bergamot",
    tags: ["Bright", "Citrus", "Vibrant"],
    description: "A sparkling citrus note that brings freshness and energy to the opening.",
  },
  {
    name: "Rose",
    tags: ["Floral", "Elegant", "Expressive"],
    description: "A timeless floral with a graceful character and a soft, recognizable presence.",
  },
  {
    name: "Jasmin",
    tags: ["Luminous", "Floral", "Soft"],
    description:
      "A delicate white floral that brings brightness, richness, and elegant sensuality.",
  },
];

const rightNotes = [
  {
    name: "Amber",
    tags: ["Warm", "Rich", "Sensual"],
    description: "A glowing accord that creates warmth, depth, and an enveloping character.",
  },
  {
    name: "Cedarwood",
    tags: ["Woody", "Dry", "Grounded"],
    description: "A refined woody note that adds structure, depth, and a sophisticated finish.",
  },
  {
    name: "Vanilla",
    tags: ["Creamy", "Smooth", "Comforting"],
    description: "A soft sweetness that brings warmth and a smooth, comforting finish.",
  },
];
const notePaths = [
  { side: "left", delay: 0, d: "M0 245 H284 C380 245 410 280 486 300" },
  { side: "left", delay: 150, d: "M0 379 H284 C380 379 400 410 459 429" },
  { side: "left", delay: 300, d: "M0 529 H299 C390 529 420 495 478 476" },
  { side: "right", delay: 0, d: "M1200 245 H949 C850 245 810 280 744 300" },
  { side: "right", delay: 150, d: "M1200 379 H949 C850 379 820 410 770 429" },
  { side: "right", delay: 300, d: "M1200 529 H956 C860 529 830 495 755 476" },
];

function toNote(family) {
  return {
    name: family.name,
    tags: toArray(family.keywords),
    description: family.description || "",
  };
}

function NoteCard({ note, index }) {
  return (
    <li
      data-reveal="up"
      style={{ "--reveal-delay": (index % 3) * 120 + "ms" }}
      className="flex flex-col gap-1 rounded-lg bg-white p-3"
    >
      <h3 className="font-(family-name:--font-cormorant) text-xl leading-none font-medium">
        {note.name}
      </h3>
      <p className="text-[10px] leading-[normal] text-[#818181]">{note.tags.join(" • ")}</p>
      <p className="mt-2 text-sm leading-[normal]">{note.description}</p>
    </li>
  );
}

function NoteItem({ note, align, index, onHover }) {
  const isRight = align === "right";

  return (
    <li
      data-reveal={isRight ? "right" : "left"}
      style={{ "--reveal-delay": index * 150 + "ms" }}
      onMouseEnter={onHover}
      onMouseLeave={() => onHover && onHover(null)}
      className={
        "group flex h-[9.583vw] cursor-default flex-col gap-1 " +
        (isRight ? "items-end text-right" : "")
      }
    >
      <h3
        className={
          "font-(family-name:--font-cormorant) text-xl leading-none font-medium transition-[translate] duration-300 " +
          (isRight ? "group-hover:-translate-x-2" : "group-hover:translate-x-2")
        }
      >
        {note.name}
      </h3>
      <p className="text-sm leading-[normal] text-white/80">{note.tags.join(" • ")}</p>
      <p className="mt-4 max-w-[310px] text-sm leading-[normal] lg:text-base">{note.description}</p>
    </li>
  );
}

export default function FragranceNotesSection({ data }) {
  const [titleTop, titleBottom] = titleLines(
    data?.image_title,
    "Meet the notes behind\nthe fragrance.",
  );
  const image = mediaUrl(data?.image) || "/images/fragrances/notes-background.png";
  const fromApi = toArray(data?.fragrance_families).slice(0, 6).map(toNote);
  const left = fromApi.length ? fromApi.slice(0, 3) : leftNotes;
  const right = fromApi.length ? fromApi.slice(3, 6) : rightNotes;
  const allNotes = [...left, ...right];
  const [hovered, setHovered] = useState(null);
  return (
    <section className="section-x relative w-full overflow-hidden bg-[#FDF6F6] py-10 text-[#202020] md:py-12 lg:h-[45.07vw] lg:bg-[#2a1a12] lg:pt-[3.333vw] lg:pb-0 lg:text-white">
      <Image
        src={image}
        unoptimized={isRemote(image)}
        alt=""
        width={2880}
        height={1298}
        className="absolute inset-0 hidden size-full object-cover lg:block"
      />

      <div className="relative h-full w-full">
        <h2
          data-reveal="down"
          className="text-center font-(family-name:--font-cormorant) text-[32px] leading-none font-medium md:text-[40px] lg:text-[56px]"
        >
          {titleTop}
          {titleBottom && (
            <>
              <br />
              <span className="font-normal italic">{titleBottom}</span>
            </>
          )}
        </h2>

        {notePaths.map((path, index) => (
          <svg
            key={path.d}
            aria-hidden="true"
            viewBox="0 0 1200 601"
            preserveAspectRatio="none"
            fill="none"
            data-reveal={path.side}
            style={{ "--reveal-delay": path.delay + "ms" }}
            className="pointer-events-none absolute inset-0 hidden size-full lg:block"
          >
            <path
              d={path.d}
              stroke="white"
              strokeOpacity="0.7"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              className={hovered === index ? "note-path note-path-active" : "note-path"}
            />
          </svg>
        ))}

        <div className="mt-6 flex flex-col gap-4 lg:hidden">
          <Image
            src={image}
            unoptimized={isRemote(image)}
            alt="Perfume bottle on a table"
            width={2880}
            height={1298}
            data-reveal="zoom"
            className="aspect-[361/257] w-full rounded-xl object-cover md:aspect-[2/1]"
          />
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {allNotes.map((note, index) => (
              <NoteCard key={note.name} note={note} index={index} />
            ))}
          </ul>
        </div>

        <div className="hidden lg:block">
          <ul className="absolute top-[9.722vw] left-0 flex flex-col">
            {left.map((note, index) => (
              <NoteItem
                key={note.name}
                note={note}
                align="left"
                index={index}
                onHover={(value) => setHovered(value === null ? null : index)}
              />
            ))}
          </ul>
          <ul className="absolute top-[9.722vw] right-0 flex flex-col">
            {right.map((note, index) => (
              <NoteItem
                key={note.name}
                note={note}
                align="right"
                index={index}
                onHover={(value) => setHovered(value === null ? null : index + 3)}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
