"use client";

import Image from "next/image";

export default function BackToTopButton({ className = "" }) {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <button type="button" aria-label="Back to top" onClick={scrollToTop} className={className}>
      <Image
        src="/icons/arrow-up.svg"
        alt=""
        width={24}
        height={24}
        className="size-6 lg:size-[1.667vw]"
      />
    </button>
  );
}
