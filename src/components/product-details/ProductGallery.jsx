"use client";

import Image from "next/image";
import { useState } from "react";
import { isRemote } from "@/lib/api";
import ComingSoon from "@/components/ui/ComingSoon";

function GalleryArrow({ direction, onClick }) {
  const isPrevious = direction === "previous";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isPrevious ? "Previous image" : "Next image"}
      className={
        "absolute top-1/2 z-10 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-[0.5px] border-[#202020]/50 bg-[#202020]/30 backdrop-blur-[8px] " +
        (isPrevious ? "left-0" : "right-0")
      }
    >
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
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

export default function ProductGallery({ images, name, className = "" }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const count = images.length;

  const changeImage = (step) => setActiveIndex((current) => (current + step + count) % count);

  return (
    <div className={"flex flex-col gap-4 " + className}>
      <div className="relative aspect-square w-full">
        {images[activeIndex] ? (
          <Image
            key={activeIndex}
            src={images[activeIndex]}
            alt={name + " perfume bottle"}
            width={620}
            height={620}
            priority
            unoptimized={isRemote(images[activeIndex])}
            className="animate-slide-fade absolute inset-0 size-full object-contain"
          />
        ) : (
          <ComingSoon className="absolute inset-0 size-full rounded-2xl" />
        )}
        {count > 1 && (
          <>
            <GalleryArrow direction="previous" onClick={() => changeImage(-1)} />
            <GalleryArrow direction="next" onClick={() => changeImage(1)} />
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="grid grid-cols-4 gap-[15px] md:gap-2">
          {images.slice(1).map((image, index) => {
            const imageIndex = index + 1;
            const isActive = imageIndex === activeIndex;
            return (
              <li key={imageIndex}>
                <button
                  type="button"
                  aria-label={"Show image " + (imageIndex + 1)}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(imageIndex)}
                  className={
                    "flex aspect-square w-full cursor-pointer items-center justify-center rounded-lg border bg-white transition-colors " +
                    (isActive ? "border-[#202020]" : "border-black/10")
                  }
                >
                  <Image
                    src={image}
                    alt=""
                    width={160}
                    height={160}
                    unoptimized={isRemote(image)}
                    className="size-[80%] object-contain"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
