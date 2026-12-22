"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import SearchModal from "@/components/ui/SearchModal";

export default function SearchButton({ className = "", iconClassName = "", boxClassName = "" }) {
  const wrapperRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClickOutside = (event) => {
      if (wrapperRef.current?.contains(event.target)) return;
      if (event.target.closest?.("form[role='search']")) return;
      setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        className={className}
      >
        <Image
          src="/icons/search-icon.png"
          alt=""
          width={20}
          height={20}
          className={"size-5 " + iconClassName}
        />
        Search
      </button>
      <SearchModal isOpen={isOpen} onClose={close} className={boxClassName} />
    </div>
  );
}
