"use client";

import Image from "next/image";
import { useState } from "react";

const images = [
  "/images/products/perfume-01.png",
  "/images/products/perfume-02.png",
  "/images/products/perfume-03.png",
];

function SliderArrow({ direction, onClick }) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrevious ? "Previous image" : "Next image"}
      className="absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border-[0.5px] border-[#202020]/50 bg-[#202020]/30 backdrop-blur-[8px]"
      style={isPrevious ? { left: 0 } : { right: 0 }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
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

export default function ProductSlider() {
  const [activeIndex, setActiveIndex] = useState(2);

  const getImageIndex = (offset) => (activeIndex + offset + images.length) % images.length;

  const changeSlide = (direction) => {
    setActiveIndex((current) => (current + direction + images.length) % images.length);
  };

  const renderThumbnail = (offset) => (
    <div
      key={offset}
      className="relative flex size-[219px] shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white"
    >
      <Image
        src={images[getImageIndex(offset)]}
        alt="Perfume preview"
        width={186}
        height={186}
        className="h-[186px] w-[186px] object-contain"
      />
    </div>
  );

  return (
    <div className="flex w-full items-center justify-center gap-[34px] overflow-hidden">
      <div className="flex shrink-0 gap-6">{[-2, -1].map(renderThumbnail)}</div>

      <div className="relative h-[610px] w-[544px] shrink-0">
        <Image
          key={activeIndex}
          src={images[activeIndex]}
          alt="Selected perfume"
          width={518}
          height={620}
          className="animate-slide-fade absolute top-[5px] left-1/2 h-[620px] w-[518px] -translate-x-1/2 object-contain"
        />

        <SliderArrow direction="previous" onClick={() => changeSlide(-1)} />

        <SliderArrow direction="next" onClick={() => changeSlide(1)} />
      </div>

      <div className="flex shrink-0 gap-6">{[1, 2].map(renderThumbnail)}</div>
    </div>
  );
}
