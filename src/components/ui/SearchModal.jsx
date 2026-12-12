"use client";

import { useEffect, useRef } from "react";

export default function SearchModal({ isOpen, onClose, className = "" }) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    const timer = setTimeout(() => inputRef.current?.focus(), 50);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  return (
    <form
      role="search"
      inert={!isOpen}
      onSubmit={(event) => event.preventDefault()}
      className={`absolute z-[60] flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-[#202020] shadow-xl transition-[opacity,translate] duration-200 ease-out ${
        isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
      } ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="size-5 shrink-0 text-[#595959]"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        ref={inputRef}
        type="search"
        placeholder="Search..."
        aria-label="Search"
        className="min-w-0 flex-1 bg-transparent text-base leading-[normal] outline-none placeholder:text-[#958487]"
      />
    </form>
  );
}
