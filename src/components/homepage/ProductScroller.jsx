"use client";

import { useEffect, useRef, useState } from "react";
import ProductCard from "@/components/ui/ProductCard";

function Arrow({ direction, disabled, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Previous products" : "Next products"}
      className="flex size-10 items-center justify-center rounded-full border border-[#202020]/15 bg-white text-[#202020] transition-colors hover:bg-[#202020] hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-white disabled:hover:text-[#202020] lg:size-12"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={"size-5 " + (direction === "left" ? "rotate-180" : "")}
      >
        <path d="M4 12h16M14 6l6 6-6 6" />
      </svg>
    </button>
  );
}

export default function ProductScroller({ products }) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      setEdges({ start: track.scrollLeft <= 4, end: track.scrollLeft >= max - 4 });
    };

    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <div
        ref={trackRef}
        className="no-scrollbar -my-4 flex w-full snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth py-4 md:gap-4 lg:gap-6"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[calc((100%-0.75rem)/2)] shrink-0 snap-start md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/3)]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-3 md:justify-end">
        <Arrow direction="left" disabled={edges.start} onClick={() => scroll(-1)} />
        <Arrow direction="right" disabled={edges.end} onClick={() => scroll(1)} />
      </div>
    </div>
  );
}
